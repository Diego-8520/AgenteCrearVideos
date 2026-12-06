"""Registra las métricas de un video publicado y resume qué formatos y ganchos funcionan.

Cierra el ciclo de aprendizaje: el estratega anota los números (Diego se los dicta o los copia de la
app), quedan en projects/X/metricas.json y en la columna Resultado de knowledge/registro-creativo.md,
y el investigador usa el resumen por formato para el próximo brief creativo.

Uso:
  python scripts/registrar_metricas.py projects/X --plataforma tiktok --vistas 12400 --retencion 41 \\
      [--completado 18] [--likes 900] [--comentarios 45] [--compartidos 30] [--guardados 60] [--seguidores 25] [--dias 7]
  python scripts/registrar_metricas.py --resumen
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
CAMPOS = ["vistas", "retencion", "completado", "likes", "comentarios", "compartidos", "guardados", "seguidores"]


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
