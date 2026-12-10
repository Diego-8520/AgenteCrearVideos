"""Revisión automática del storyboard antes de renderizar (sin IA, sin tokens de imagen).

Atrapa lo que vuelve plano un video y lo que rompe reglas del equipo, comparando con el video anterior:
  ERROR  escenas con huecos/solapes, duración que no cuadra, colores hex sueltos (marca independiente)
  AVISO  plantilla dominante > 40 %, tomas largas sin cambios, misma variante/mundo/personaje que el
         video anterior, sin color script (grade), poca cámara, transiciones monótonas, ritmo de voz
  Planos y locaciones (engine/src/framing.ts, sets/presets.ts):
  ERROR  pieza o receta desconocida, sujeto de plano inexistente
  AVISO  plano repetido > 2 seguidos, < 4 tipos de plano, locación nueva sin plano general,
         misma receta que el video anterior sin cambiar pared/piso/piezas

Uso:  python scripts/lint_storyboard.py projects/X [--src]   (--src revisa storyboard.src.json)
Sale con código 1 si hay errores.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HEX = re.compile(r"#[0-9a-fA-F]{3,8}\b")
SETS = ROOT / "engine" / "src" / "sets"


def _items() -> set[str]:
    txt = (SETS / "items" / "names.ts").read_text(encoding="utf-8").split("export const ITEM_NAMES")[0]
    return set(re.findall(r'"([a-z0-9-]+)"', txt))


def _presets() -> set[str]:
    txt = (SETS / "presets.ts").read_text(encoding="utf-8")
    return set(re.findall(r'^\s*"([a-z0-9-]+)":\s*(?:\{|fachada\()', txt, re.M))


def _preset_items() -> dict[str, set[str]]:
    """{receta: nombres de piezas de la receta} leído de presets.ts (una receta por línea)."""
    out: dict[str, set[str]] = {}
    for m in re.finditer(r'^\s*"([a-z0-9-]+)":\s*((?:\{|fachada\().*)$', (SETS / "presets.ts").read_text(encoding="utf-8"), re.M):
        out[m.group(1)] = set(re.findall(r'i\("([a-z0-9-]+)"', m.group(2)))
        if m.group(2).startswith("fachada("):
            out[m.group(1)] |= {"letrero", "ventana", "puerta"}
    return out


ITEMS, PRESETS, PRESET_ITEMS = _items(), _presets(), _preset_items()


def shots_de(s: dict) -> list[dict]:
    if s.get("shots"):
        return sorted(s["shots"], key=lambda k: k.get("at", 0))
    return [dict(s["shot"], at=0)] if s.get("shot") else []


def receta(s: dict) -> str | None:
    st = s.get("set") or {}
    return st.get("preset") or ("panaderia" if st.get("kind") == "shop" else None)


def revisar_planos(sc: list[dict], prev: dict | None, err: list, warn: list, ok: list) -> None:
    secuencia: list[str] = []
    loc_previa = None
    for s in sc:
        st = s.get("set") or {}
        if st.get("preset") and st["preset"] not in PRESETS:
            err.append(f"{s['id']}: preset desconocido '{st['preset']}' (ver engine/src/sets/presets.ts)")
        piezas = list(st.get("items") or []) + list((s.get("props") or {}).get("items") or []) + [n for n in (s.get("props") or {}).get("nodes") or [] if n.get("item")]
        for it in piezas:
            if it.get("item") and it["item"] not in ITEMS:
                err.append(f"{s['id']}: pieza desconocida '{it['item']}'")
        quitar = set(st.get("remove") or [])
        de_receta = PRESET_ITEMS.get(receta(s) or "", set()) - quitar
        validos = {c["id"] for c in s.get("characters") or []} | {it["id"] for it in piezas if it.get("id")} | {it["item"] for it in piezas if it.get("item")} | de_receta
        ks = shots_de(s)
        for k in ks:
            if k.get("subject") and k["subject"] not in validos:
                err.append(f"{s['id']}: sujeto inexistente '{k['subject']}' en plano {k.get('type')}")
        secuencia += [k.get("type", "?") for k in ks]
        loc = receta(s)
        if loc and loc != loc_previa and s["template"] in ("character", "objects"):
            if not ks or ks[0].get("type") != "general":
                warn.append(f"{s['id']}: locación nueva ({loc}) sin plano general de ubicación al entrar")
        if loc:
            loc_previa = loc
    racha = 1
    for a, b in zip(secuencia, secuencia[1:]):
        racha = racha + 1 if a == b else 1
        if racha == 3:
            warn.append(f"plano repetido: '{b}' más de 2 veces seguidas (alterna escala de plano)")
    tipos = set(secuencia)
    usa_escenario = any(s["template"] in ("character", "objects") for s in sc)
    if usa_escenario:
        if not secuencia:
            warn.append("ninguna escena define shot/shots: todo queda en plano entero frontal")
        elif len(tipos) < 4:
            warn.append(f"solo {len(tipos)} tipos de plano {sorted(tipos)} (mínimo 4 por video)")
        else:
            ok.append(f"{len(tipos)} tipos de plano: {sorted(tipos)}")
    if prev:
        def firmas(sb: dict) -> set:
            return {(receta(x), (x.get("set") or {}).get("wall"), (x.get("set") or {}).get("floor"), json.dumps((x.get("set") or {}).get("items") or [], sort_keys=True))
                    for x in sb.get("scenes", []) if receta(x)}
        prev_f = firmas(prev)
        for f in firmas({"scenes": sc}):
            if f in prev_f:
                warn.append(f"misma receta que el video anterior sin cambiar pared/piso/piezas ({f[0]})")


def anterior(proj: Path) -> dict | None:
    prev = sorted(p for p in (ROOT / "projects").glob("2*/storyboard.json") if p.parent.name < proj.name)
    return json.loads(prev[-1].read_text(encoding="utf-8")) if prev else None


def protagonista(sb: dict) -> tuple | None:
    c = Counter()
    for sc in sb.get("scenes", []):
        for ch in sc.get("characters") or []:
            c[(ch.get("color"), ch.get("accessory", "none"), ch.get("outfit", "none"))] += 1
    return c.most_common(1)[0][0] if c else None


def revisar(sb: dict, prev: dict | None = None, proj: Path | None = None) -> list[tuple[str, str]]:
    """Devuelve [(nivel, mensaje)] con nivel ERROR | AVISO | ok."""
    sc = sb.get("scenes", [])
    meta = sb.get("meta", {})
    err, warn, ok = [], [], []

    # continuidad y duración
    for x, y in zip(sc, sc[1:]):
        if isinstance(x.get("end"), (int, float)) and isinstance(y.get("start"), (int, float)) and abs(x["end"] - y["start"]) > 0.05:
            err.append(f"{x['id']}→{y['id']}: hueco/solape de {y['start'] - x['end']:+.2f} s")
    if sc and isinstance(sc[-1].get("end"), (int, float)) and abs(sc[-1]["end"] - meta.get("durationSeconds", sc[-1]["end"])) > 0.5:
        err.append(f"la última escena termina en {sc[-1]['end']} s y meta.durationSeconds es {meta.get('durationSeconds')}")

    # colores sueltos
    hexes = sorted(set(HEX.findall(json.dumps(sc))))
    if hexes:
        err.append(f"colores hex en escenas {hexes}: usa tokens (signal, ink, muted, danger, ok, warn…) para no atar el video a una marca")

    # variedad de plantillas
    n = len(sc) or 1
    tpl = Counter(s["template"] for s in sc)
    top, cnt = tpl.most_common(1)[0] if tpl else ("-", 0)
    (warn if cnt / n > 0.4 else ok).append(f"plantilla dominante {top} {cnt}/{n} ({cnt / n:.0%}; tope 40 %)")
    if len(tpl) < 4:
        warn.append(f"solo {len(tpl)} plantillas distintas: {dict(tpl)}")

    # ritmo: tomas largas sin popups ni cambios
    durs = [(s["id"], s["end"] - s["start"], len(s.get("popups") or []) + max(0, len(shots_de(s)) - 1) + sum(len(c.get("poses") or []) - 1 for c in s.get("characters") or []))
            for s in sc if isinstance(s.get("start"), (int, float)) and isinstance(s.get("end"), (int, float))]
    if durs:
        media = sum(d for _, d, _ in durs) / len(durs)
        ok.append(f"{len(durs)} tomas, media {media:.1f} s")
        for i, d, cambios in durs:
            if d / (cambios + 1) > 3.2:
                warn.append(f"{i}: {d:.1f} s con {cambios} cambios internos (algo debe cambiar cada ≤ 3 s)")

    # cámara y transiciones
    cam = sum(1 for s in sc if (s.get("camera") or {}).get("move", "static") != "static" or s.get("camera") is None and s["template"] not in ("code", "cta", "title-card"))
    ok.append(f"cámara en movimiento en {cam}/{n} escenas")
    tr = Counter(s.get("transitionIn", "cut") for s in sc)
    if len(tr) == 1:
        warn.append(f"todas las transiciones son '{next(iter(tr))}'")

    # foco cerca del texto (Diego 2026-12-10): nada que capte la atención junto a los bordes; usa la cámara
    for i, x in enumerate(sc):
        for q in x.get("popups", []) or []:
            if q.get("y", 0.5) > 0.8 or not 0.12 <= q.get("x", 0.5) <= 0.88:
                warn.append(f"s{i}: rótulo '{q.get('text', '')}' pegado al borde (x={q.get('x', 0.5)}, y={q.get('y', 0.5)}): acércalo al texto o mueve la cámara")
        for it in ((x.get("props") or {}).get("items") or []):
            if it.get("y", 0.6) > 0.82:
                warn.append(f"s{i}: pieza '{it.get('item')}' muy abajo (y={it.get('y')}): el foco se aleja del texto")

    # look
    if not sb.get("grade"):
        warn.append("sin color script (grade): el look.md debe definir el tinte por acto")
    if proj and not (proj / "look.md").exists():
        warn.append("falta look.md del director de arte")

    revisar_planos(sc, prev, err, warn, ok)

    # frente al video anterior
    if prev:
        pm = prev.get("meta", {})
        cine = str(meta.get("style", "")).startswith("marca-cine")  # look base de todos los videos (Diego 2026-12-10): la variedad va en grade/personajes/mundo
        if pm.get("style", "marca") == meta.get("style", "marca") and not cine:
            warn.append(f"misma variante visual que el video anterior ({meta.get('style', 'marca')})")
        sets = lambda s: Counter((x.get("set") or {}).get("kind") for x in s.get("scenes", []) if x.get("set"))  # noqa: E731
        a_set, p_set = sets(sb).most_common(1), sets(prev).most_common(1)
        if cine and json.dumps(sb.get("grade")) == json.dumps(prev.get("grade")):
            warn.append("mismo color script (grade) que el video anterior: con el look cine, la variedad va en la luz por acto")
        if a_set and p_set and a_set[0][0] == p_set[0][0]:
            warn.append(f"mismo mundo principal que el video anterior (set {a_set[0][0]})")
        pa, pp = protagonista(sb), protagonista(prev)
        if pa and pp and pa == pp:
            warn.append(f"protagonista con el mismo color/accesorio/vestuario que el video anterior {pa}")
    pa = protagonista(sb)
    if pa and pa[2] == "none":
        warn.append("el protagonista no tiene outfit (y quizá tampoco hold): el oficio no se lee de un vistazo")

    # ritmo de voz
    cap = proj / "captions.json" if proj else None
    if cap and cap.exists():
        words = json.loads(cap.read_text(encoding="utf-8"))
        if words:
            dur = (words[-1].get("endMs", 0) - words[0].get("startMs", 0)) / 1000
            wps = len(words) / dur if dur else 0
            (warn if not 2.8 <= wps <= 3.8 else ok).append(f"voz {wps:.2f} palabras/s (objetivo 3-3,4)")

    return [("ERROR", m) for m in err] + [("AVISO", m) for m in warn] + [("ok", m) for m in ok]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--src", action="store_true")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    path = proj / ("storyboard.src.json" if a.src else "storyboard.json")
    res = revisar(json.loads(path.read_text(encoding="utf-8")), anterior(proj), proj)
    for lvl, m in res:
        print(f"{lvl:<6} {m}")
    n_err = sum(1 for lvl, _ in res if lvl == "ERROR")
    print(f"→ {n_err} errores, {sum(1 for lvl, _ in res if lvl == 'AVISO')} avisos")
    sys.exit(1 if n_err else 0)


if __name__ == "__main__":
    main()
