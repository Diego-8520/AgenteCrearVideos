"""Registra las métricas de un video publicado y resume qué formatos y ganchos funcionan.

Cierra el ciclo de aprendizaje: el estratega anota los números (Diego se los dicta o los copia de la
app), quedan en projects/X/metricas.json y en la columna Resultado de knowledge/registro-creativo.md,
y el investigador usa el resumen por formato para el próximo brief creativo.

Uso:
  python scripts/registrar_metricas.py projects/X --plataforma tiktok --vistas 12400 --retencion 41 \\
      [--retencion3s 70] [--completado 18] [--likes 900] [--comentarios 45] [--compartidos 30] [--guardados 60] \\
      [--seguidores 25] [--dias 7]
  python scripts/registrar_metricas.py --resumen   # por formato + diagnóstico de curva + regla 80/20

Diagnóstico (knowledge/plataformas-y-monetizacion.md, paquete de viralidad): acantilado en 0-3 s = gancho;
cae a mitad = ritmo; retiene pero no se comparte = idea tibia. Umbrales iniciales (UMBRAL), sin
calibrar: ajústalos con los datos propios cuando haya 10-20 videos medidos.
"""
from __future__ import annotations

import argparse
import json
import re
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REG = ROOT / "knowledge" / "registro-creativo.md"
CAMPOS = ["vistas", "retencion", "retencion3s", "completado", "likes", "comentarios", "compartidos", "guardados", "seguidores"]


UMBRAL = {"retencion3s": 65.0, "retencion": 35.0, "comparte_pct": 1.0}


def diagnostico(m: dict) -> str:
    """Lee la forma de la curva con lo que haya y devuelve causa → acción."""
    r3, ret = m.get("retencion3s"), m.get("retencion")
    comparte = 100 * (m.get("compartidos", 0) + m.get("guardados", 0)) / m["vistas"] if m.get("vistas") else None
    if r3 is not None and r3 < UMBRAL["retencion3s"]:
        return "acantilado 0-3 s: falló el gancho → otra categoría de hooks-library.json y primer fotograma en acción"
    if ret is not None and ret < UMBRAL["retencion"]:
        if r3 is None:
            return "retención baja: gancho o ritmo (registra --retencion3s para distinguirlos)"
        return "cae a mitad: falló el ritmo → acorta el contexto, bucles abiertos, cambio visual cada 2-3 s"
    if comparte is not None and comparte < UMBRAL["comparte_pct"]:
        return f"retiene pero no se comparte ({comparte:.1f} % envíos+guardados): idea tibia → más polaridad, emoción de alta activación, CTA con palabra clave o pregunta"
    return "sano"


def filas() -> tuple[list[str], list[str], list[list[str]]]:
    lines = REG.read_text(encoding="utf-8").splitlines()
    head = next(ln for ln in lines if ln.startswith("| Fecha"))
    cols = [c.strip() for c in head.strip("|").split("|")]
    rows = [[c.strip() for c in ln.strip().strip("|").split("|")] for ln in lines if re.match(r"^\| \d{4}-", ln)]
    return lines, cols, rows


def registrar(a: argparse.Namespace) -> None:
    proj = Path(a.project).resolve()
    m = {"fecha": date.today().isoformat(), "plataforma": a.plataforma, "dias": a.dias, **{c: getattr(a, c) for c in CAMPOS if getattr(a, c) is not None}}
    if m.get("vistas"):
        inter = sum(m.get(k, 0) for k in ("likes", "comentarios", "compartidos", "guardados"))
        m["engagement_pct"] = round(100 * inter / m["vistas"], 2)
    out = proj / "metricas.json"
    hist = json.loads(out.read_text(encoding="utf-8")) if out.exists() else []
    hist.append(m)
    out.write_text(json.dumps(hist, ensure_ascii=False, indent=1), encoding="utf-8")

    slug = proj.name[11:] if re.match(r"\d{4}-\d\d-\d\d-", proj.name) else proj.name
    lines, cols, _ = filas()
    i_res = cols.index("Resultado")
    txt = f"{a.plataforma} {m.get('vistas', '?')} v · ret {m.get('retencion', '?')} % · eng {m.get('engagement_pct', '?')} %"
    nuevas, hecho = [], False
    for ln in lines:
        if re.match(rf"^\| \d{{4}}-\d\d-\d\d \| {re.escape(slug)} \|", ln):
            celdas = ln.strip().strip("|").split("|")
            prev = celdas[i_res].strip()
            celdas[i_res] = f" {(prev + '; ') if prev not in ('—', '-', '') else ''}{txt} "
            ln, hecho = "|" + "|".join(celdas) + "|", True
        nuevas.append(ln)
    REG.write_text("\n".join(nuevas) + "\n", encoding="utf-8")
    print(f"métricas → {out.relative_to(ROOT).as_posix()} · {txt}" + ("" if hecho else f"\nAVISO: no hay fila '{slug}' en el registro creativo"))


def resumen() -> None:
    _, cols, rows = filas()
    i_slug, i_fmt, i_gancho = cols.index("Slug"), cols.index("Formato"), cols.index("Gancho")
    por = defaultdict(list)
    for r in rows:
        p = next((d for d in (ROOT / "projects").glob(f"*-{r[i_slug]}") if (d / "metricas.json").exists()), None)
        if not p:
            continue
        for m in json.loads((p / "metricas.json").read_text(encoding="utf-8")):
            por[r[i_fmt]].append((r[i_slug], r[i_gancho], m))
    if not por:
        print("Aún no hay métricas registradas.")
        return
    print("Formato | videos | vistas media | retención media | engagement medio")
    for fmt, items in sorted(por.items(), key=lambda kv: -sum(m.get("vistas", 0) for *_, m in kv[1]) / len(kv[1])):
        med = lambda k: round(sum(m.get(k, 0) for *_, m in items) / len(items), 1)  # noqa: E731
        print(f"{fmt} | {len(items)} | {med('vistas')} | {med('retencion')} % | {med('engagement_pct')} %")
    # diagnóstico y 80/20 sobre la última medición de cada video y red
    ult = {}
    for items in por.values():
        for slug, gancho, m in items:
            ult[(slug, m.get("plataforma"))] = (slug, gancho, m)
    print("\nDiagnóstico por video (última medición):")
    orden = sorted(ult.values(), key=lambda it: -it[2].get("vistas", 0))
    for slug, _, m in orden:
        print(f"  {slug} · {m.get('plataforma')} · {m.get('vistas', '?')} v → {diagnostico(m)}")
    if len(orden) >= 5:
        k = max(1, round(len(orden) * 0.2))
        print("Regla 80/20 → duplica (variantes con otro gancho, formato visual o ejemplo): " + ", ".join(f"{s} [{g}]" for s, g, _ in orden[:k]))
        print("            → descarta tema y tipo de gancho de: " + ", ".join(s for s, _, _ in orden[k:]))
    else:
        print(f"Regla 80/20: hacen falta ≥ 5 videos medidos (hay {len(orden)}); con 10-20 es fiable.")
    mejor = max((it for v in por.values() for it in v), key=lambda it: it[2].get("retencion", 0))
    print(f"Mejor retención: {mejor[0]} ({mejor[2].get('retencion')} %) · gancho: {mejor[1]}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project", nargs="?")
    ap.add_argument("--resumen", action="store_true")
    ap.add_argument("--plataforma", choices=["tiktok", "instagram", "youtube-shorts", "youtube"])
    ap.add_argument("--dias", type=int, default=7, help="días desde la publicación al medir")
    for c in CAMPOS:
        ap.add_argument(f"--{c}", type=float)
    a = ap.parse_args()
    if a.resumen:
        resumen()
    elif a.project and a.plataforma:
        registrar(a)
    else:
        ap.error("indica projects/X --plataforma ... o --resumen")


if __name__ == "__main__":
    main()
