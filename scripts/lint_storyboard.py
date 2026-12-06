"""Revisión automática del storyboard antes de renderizar (sin IA, sin tokens de imagen).

Atrapa lo que vuelve plano un video y lo que rompe reglas del equipo, comparando con el video anterior:
  ERROR  escenas con huecos/solapes, duración que no cuadra, colores hex sueltos (marca independiente)
  AVISO  plantilla dominante > 40 %, tomas largas sin cambios, misma variante/mundo/personaje que el
         video anterior, sin color script (grade), poca cámara, transiciones monótonas, ritmo de voz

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


def anterior(proj: Path) -> dict | None:
    prev = sorted(p for p in (ROOT / "projects").glob("2*/storyboard.json") if p.parent.name < proj.name)
    return json.loads(prev[-1].read_text(encoding="utf-8")) if prev else None


def protagonista(sb: dict) -> tuple | None:
    c = Counter()
    for sc in sb.get("scenes", []):
        for ch in sc.get("characters") or []:
            c[(ch.get("color"), ch.get("accessory", "none"), ch.get("outfit", "none"))] += 1
    return c.most_common(1)[0][0] if c else None


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--src", action="store_true")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    path = proj / ("storyboard.src.json" if a.src else "storyboard.json")
    sb = json.loads(path.read_text(encoding="utf-8"))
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
    durs = [(s["id"], s["end"] - s["start"], len(s.get("popups") or []) + sum(len(c.get("poses") or []) - 1 for c in s.get("characters") or []))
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

    # look
    if not sb.get("grade"):
        warn.append("sin color script (grade): el look.md debe definir el tinte por acto")
    if not (proj / "look.md").exists():
        warn.append("falta look.md del director de arte")

    # frente al video anterior
    prev = anterior(proj)
    if prev:
        pm = prev.get("meta", {})
        if pm.get("style", "marca") == meta.get("style", "marca"):
            warn.append(f"misma variante visual que el video anterior ({meta.get('style', 'marca')})")
        sets = lambda s: Counter((x.get("set") or {}).get("kind") for x in s.get("scenes", []) if x.get("set"))  # noqa: E731
        a_set, p_set = sets(sb).most_common(1), sets(prev).most_common(1)
        if a_set and p_set and a_set[0][0] == p_set[0][0]:
            warn.append(f"mismo mundo principal que el video anterior (set {a_set[0][0]})")
        pa, pp = protagonista(sb), protagonista(prev)
        if pa and pp and pa == pp:
            warn.append(f"protagonista con el mismo color/accesorio/vestuario que el video anterior {pa}")
    pa = protagonista(sb)
    if pa and pa[2] == "none":
        warn.append("el protagonista no tiene outfit (y quizá tampoco hold): el oficio no se lee de un vistazo")

    # ritmo de voz
    cap = proj / "captions.json"
    if cap.exists():
        words = json.loads(cap.read_text(encoding="utf-8"))
        if words:
            dur = (words[-1].get("endMs", 0) - words[0].get("startMs", 0)) / 1000
            wps = len(words) / dur if dur else 0
            (warn if not 2.8 <= wps <= 3.8 else ok).append(f"voz {wps:.2f} palabras/s (objetivo 3-3,4)")

    for m in err:
        print(f"ERROR  {m}")
    for m in warn:
        print(f"AVISO  {m}")
    for m in ok:
        print(f"ok     {m}")
    print(f"→ {len(err)} errores, {len(warn)} avisos")
    sys.exit(1 if err else 0)


if __name__ == "__main__":
    main()
