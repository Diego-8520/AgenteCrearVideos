"""Chequeos de color y contraste del storyboard (sin IA). Reglas: knowledge/color.md.

Tres niveles:
  - Elemento: personaje vs pared (luminancia y tono), acento vs pared, texto (ink) vs fondo.
  - Cuadro: el acento no se confunde con la pared (la luz cálida la corrige el motor: styles.ts conAmbiente).
  - Video: ambientes que alternan, contraste de temperatura entre tramos, color script (grade) que cambia.

Lee los ambientes de engine/src/styles.ts y las recetas de engine/src/sets/presets.ts (misma fuente que el motor).
Uso suelto: python scripts/lint_color.py projects/X [--brand slug]
"""
from __future__ import annotations

import argparse
import colorsys
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "engine" / "src"

# grade: temperatura de cada tinte (neutros: muted, highlight, ink…)
GRADE_CALIDO = {"warm", "danger", "warn"}
GRADE_FRIO = {"cold"}
CONCEPTUALES = {"vacio", "plano-tecnico"}


def _ambientes() -> tuple[dict[str, dict[str, str]], float]:
    txt = (SRC / "styles.ts").read_text(encoding="utf-8")
    amb = {}
    for m in re.finditer(r'^\s*([a-z]+): \{ (pared: .*) \},?$', txt, re.M):
        amb[m.group(1)] = dict(re.findall(r'([a-zA-Z]+): "(#[0-9A-Fa-f]{6})"', m.group(2)))
    f = re.search(r"conAmbiente = \(s: VisualStyle, nombre\?: string, fuerza = ([0-9.]+)\)", txt)
    sem = dict(re.findall(r'([a-z]+): "(#[0-9A-Fa-f]{6})"', re.search(r"const SEMANTIC[^{]*\{([^}]*)\}", txt).group(1)))
    amb["_semantic"] = sem
    return amb, float(f.group(1)) if f else 0.6


def _ambiente_de() -> dict[str, str]:
    txt = (SRC / "sets" / "presets.ts").read_text(encoding="utf-8")
    blk = re.search(r"AMBIENTE_DE[^{]*\{(.*?)\};", txt, re.S)
    return dict(re.findall(r'"?([a-z-]+)"?: "([a-z]+)"', blk.group(1))) if blk else {}


AMB, FUERZA = _ambientes()
SEM = AMB.pop("_semantic")
AMB_DE = _ambiente_de()


def _temperatura(a: dict[str, str]) -> str:
    """La temperatura del lugar la pone su luz (directiva 2026-12: paredes de color local, no pintadas)."""
    h = colorsys.rgb_to_hls(*(int(a["luz"][i:i + 2], 16) / 255 for i in (1, 3, 5)))[0] * 360
    return "calido" if h < 90 or h > 330 else "frio"


TEMP = {k: _temperatura(v) for k, v in AMB.items()}
CALIDOS = {k for k, v in TEMP.items() if v == "calido"}
FRIOS = {k for k, v in TEMP.items() if v == "frio"}
# color del protagonista: del lado opuesto a la luz del lugar
PERSONAJE_SUGERIDO = {k: ("cold" if v == "calido" else "warm") for k, v in TEMP.items()}


def rgb(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")[:6]
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))  # type: ignore[return-value]


def mix(a: str, b: str, t: float) -> str:
    A, B = rgb(a), rgb(b)
    return "#" + "".join(f"{round((x + (y - x) * t) * 255):02x}" for x, y in zip(A, B))


def lum(h: str) -> float:
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4  # noqa: E731
    r, g, b = (f(c) for c in rgb(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contraste(a: str, b: str) -> float:
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def tono(h: str) -> tuple[float, float]:
    hh, _, s = colorsys.rgb_to_hls(*rgb(h))
    return hh * 360, s


def dist_tono(a: str, b: str) -> float:
    d = abs(tono(a)[0] - tono(b)[0]) % 360
    return min(d, 360 - d)


def ambiente_escena(s: dict) -> str | None:
    st = s.get("set") or {}
    p = st.get("preset")
    if not p:
        return None
    return st.get("ambiente") or AMB_DE.get(p) or ("atardecer" if p.startswith("fachada") else None)


def color_token(c: str | None, brand: dict) -> str | None:
    if not c:
        return None
    if c.startswith("#"):
        return c
    return brand.get(c) or SEM.get(c)


def revisar_color(sb: dict, brand: dict, err: list, warn: list, ok: list) -> None:
    sc = sb.get("scenes", [])
    paper, ink, signal = brand.get("paper", "#111111"), brand.get("ink", "#EEEEEE"), brand.get("signal", "#FF6B4A")
    con_set = [(s, ambiente_escena(s)) for s in sc if (s.get("set") or {}).get("preset")]
    if not con_set:
        return
    ambs = [a for _, a in con_set]

    # ---- elemento y cuadro ----
    peores: list[str] = []
    for s, a in con_set:
        sid = s.get("id", "?")
        if a and a != "marca" and a not in AMB:
            err.append(f"{sid}: ambiente desconocido '{a}' (ver engine/src/styles.ts AMBIENTES)")
            continue
        if a in (None, "marca"):
            if s.get("template") in ("character", "objects") and (s.get("set") or {}).get("preset") not in CONCEPTUALES:
                warn.append(f"{sid}: escena narrativa sin ambiente (solo grises de la marca): usa set.ambiente")
            continue
        A = AMB[a]
        pared = mix(paper, A["pared"], FUERZA)
        # el texto (subtítulos, placas sin caja) se lee sobre la pared
        c_txt = contraste(ink, pared)
        if c_txt < 3:
            warn.append(f"{sid}: texto claro sobre pared {a} con contraste {c_txt:.1f}:1 (mín. 3:1; usa placas con caja o baja la fuerza)")
        # el acento debe distinguirse de la pared y de la luz cálida del ambiente
        if dist_tono(signal, A["pared"]) < 25 and contraste(signal, pared) < 3:
            warn.append(f"{sid}: el acento de marca se funde con la pared {a} (tono a {dist_tono(signal, A['pared']):.0f}°)")
        for ch in s.get("characters", []):
            col = color_token(ch.get("color"), brand) or ink
            dt, cr = dist_tono(col, A["pared"]), contraste(col, pared)
            # pared neutra (color local, directiva 2026-12): el tono no cuenta; basta un personaje saturado o luminancia
            neutra = tono(A["pared"])[1] < 0.25
            se_funde = (tono(col)[1] < 0.35 and cr < 3) if neutra else (dt < 35 and cr < 3)
            if se_funde:
                sug = PERSONAJE_SUGERIDO.get(a, "cold")
                peores.append(f"{sid}:{ch.get('id', '?')}")
                warn.append(f"{sid}: personaje '{ch.get('id')}' ({ch.get('color', 'ink')}) se funde con la pared {a} (tono {dt:.0f}°, contraste {cr:.1f}:1); prueba color '{sug}'")
    g_ord = sorted(sb.get("grade") or [], key=lambda k: k.get("at", 0))
    for s, a in con_set:
        if a not in TEMP or not isinstance(s.get("start"), (int, float)):
            continue
        mid = (s["start"] + s.get("end", s["start"])) / 2
        act = [k for k in g_ord if k.get("at", 0) <= mid]
        if not act:
            continue
        gc, gs = act[-1].get("color"), act[-1].get("strength", 0.3)
        mismo = (gc in GRADE_CALIDO and TEMP[a] == "calido") or (gc in GRADE_FRIO and TEMP[a] == "frio")
        if mismo and gs > 0.1:
            warn.append(f"{s.get('id')}: grade '{gc}' del mismo lado que la luz del lugar ({a}, {TEMP[a]}): baña la escena en un tono (color_monochrome_check); usa muted/highlight o el lado opuesto")
    if not peores:
        ok.append("personajes contrastan con su ambiente (tono ≥ 35° o luminancia ≥ 3:1)")

    # ---- video ----
    narr = [a for a in ambs if a not in (None, "marca")]
    if len(narr) >= 4:
        top, n = Counter(narr).most_common(1)[0]
        if n / len(narr) > 0.6:
            warn.append(f"ambiente '{top}' en {n}/{len(narr)} escenas con locación (tope 60 %): alterna para que los tramos se distingan")
    racha, prev = 1, None
    for a in ambs:
        racha = racha + 1 if a == prev and a else 1
        if racha == 3:
            warn.append(f"ambiente '{a}' 3 escenas seguidas: cambia ambiente o plantilla para dar contraste entre tramos")
        prev = a
    temps = {("calido" if a in CALIDOS else "frio") for a in narr if a in CALIDOS | FRIOS}
    if len(narr) >= 3 and len(temps) == 1:
        warn.append(f"todas las locaciones son {next(iter(temps))}s: falta contraste de temperatura en el video (un tramo del otro lado)")
    elif len(temps) == 2:
        ok.append("contraste de temperatura entre tramos (cálido y frío)")
    g = sorted(sb.get("grade") or [], key=lambda k: k.get("at", 0))
    for x, y in zip(g, g[1:]):
        if x.get("color") == y.get("color"):
            warn.append(f"grade: dos actos seguidos con el mismo color '{x.get('color')}' (en {x.get('at')} y {y.get('at')} s): el color script no marca el cambio")
    # color_monochrome_check: un grade fuerte o en modo "color" baña todos los materiales en un solo tono
    if g and max(k.get("strength", 0.25) for k in g) > 0.4:
        err.append("color_monochrome_check: grade con fuerza > 0,4 tiñe todo el cuadro de un solo color (máx. 0,4; ideal ≤ 0,25)")
    if any(k.get("blend") == "color" for k in g):
        err.append("color_monochrome_check: grade con blend 'color' reemplaza el tono de todos los materiales (usa soft-light)")


def marca_de(proj: Path | None, slug: str | None) -> dict:
    if not slug and proj and (proj / "out" / "props.json").exists():
        try:
            return json.loads((proj / "out" / "props.json").read_text(encoding="utf-8"))["brand"]["color"]
        except (KeyError, json.JSONDecodeError):
            pass
    p = ROOT / "brands" / (slug or "_plantilla") / "brand.json"
    return json.loads(p.read_text(encoding="utf-8"))["color"]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--brand")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    sb = json.loads((proj / "storyboard.json").read_text(encoding="utf-8"))
    err, warn, ok = [], [], []
    revisar_color(sb, marca_de(proj, a.brand), err, warn, ok)
    for lvl, ms in (("ERROR", err), ("AVISO", warn), ("ok", ok)):
        for m in ms:
            print(f"{lvl:<6} {m}")
    sys.exit(1 if err else 0)


if __name__ == "__main__":
    main()
