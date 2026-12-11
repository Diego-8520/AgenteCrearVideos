"""Revisión automática del storyboard antes de renderizar (sin IA, sin tokens de imagen).

Atrapa lo que vuelve plano un video y lo que rompe reglas del equipo, comparando con el video anterior:
  ERROR  escenas con huecos/solapes, duración que no cuadra, colores hex sueltos (marca independiente)
  AVISO  plantilla dominante > 40 %, tomas largas sin cambios, misma variante/mundo/personaje que el
         video anterior, sin color script (grade), poca cámara, transiciones monótonas, ritmo de voz
  Planos y locaciones (engine/src/framing.ts, sets/presets.ts):
  ERROR  pieza o receta desconocida, sujeto de plano inexistente
  AVISO  plano repetido > 2 seguidos, < 4 tipos de plano, locación nueva sin plano general,
         misma receta que el video anterior sin cambiar pared/piso/piezas
  Marca como firma y variedad (knowledge/marca-firma.md):
  AVISO  poses frontales > 50 %, misma pose+orientación 3 escenas seguidas, sin picado/contrapicado,
         mismo molde de placa > 50 %, sellos inclinados repetidos, textos sin jerarquía (role),
         acento en > 70 % de placas o en todo el color script, exterior sin plano abierto,
         palabra centrada (kinetic/hook/title-card) en escenas seguidas, mismo molde que el video anterior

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

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lint_color import marca_de, revisar_color  # noqa: E402  (contraste y color: knowledge/color.md)
from lint_guion import acciones, revisar_guion  # noqa: E402  (pre-render del guion: knowledge/hooks.md)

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


EXTERIOR_KINDS = {"street", "storefront", "city"}
ACENTO = {None, "", "signal", "accent"}


def molde(p: dict) -> tuple:
    """Forma visual de una placa: tipo, función, tamaño, inclinación y zona vertical."""
    rot = p.get("rotate", -8 if p.get("kind") == "stamp" and not p.get("role") else 0)
    return (p.get("kind", "chip"), p.get("role", "-"), round(float(p.get("size", 1)), 1), round(float(rot)), round(float(p.get("y", 0.5)) * 5) / 5)


def moldes(sb: dict) -> Counter:
    return Counter(molde(p) for s in sb.get("scenes", []) for p in s.get("popups") or [] if p.get("text"))


def revisar_firma(sb: dict, prev: dict | None, warn: list, ok: list) -> None:
    """Marca como firma (no cobertura total) + variedad de poses, ángulos, placas y espacios."""
    sc = sb.get("scenes", [])
    # poses y orientación
    poses = [(ps.get("pose", "idle"), ps.get("facing", "front")) for s in sc for c in s.get("characters") or [] for ps in c.get("poses") or [{}]]
    if poses:
        fr = sum(1 for _, f in poses if f == "front") / len(poses)
        (warn if fr > 0.5 else ok).append(f"poses de frente {fr:.0%} (tope 50 %: gira a 3/4 o perfil con facing left/right)")
    primeras = []
    for s in sc:
        cs = s.get("characters") or []
        primeras.append(((cs[0].get("poses") or [{}])[0].get("pose", "idle"), (cs[0].get("poses") or [{}])[0].get("facing", "front")) if cs else None)
    for i in range(len(primeras) - 2):
        a = primeras[i]
        if a and a == primeras[i + 1] == primeras[i + 2]:
            warn.append(f"{sc[i]['id']}–{sc[i + 2]['id']}: misma pose y orientación {a} 3 escenas seguidas")
            break
    # ángulos de cámara
    ks = [k for s in sc for k in shots_de(s)]
    if len(ks) >= 4 and not any(k.get("angle") in ("picado", "contrapicado") for k in ks):
        warn.append("ningún plano en picado/contrapicado: toda la pieza a la altura de los ojos (usa angle en 1-2 momentos de poder o vulnerabilidad)")
    # placas
    ps = [p for s in sc for p in s.get("popups") or [] if p.get("text")]
    m = moldes(sb)
    if len(ps) >= 4:
        top, cnt = m.most_common(1)[0]
        (warn if cnt / len(ps) > 0.5 else ok).append(f"molde de placa más usado {cnt}/{len(ps)} {top} (tope 50 %)")
        if not any(p.get("role") for p in ps):
            warn.append(f"{len(ps)} placas de texto sin role: todas con la misma jerarquía (usa enfasis/dato/contexto/llamada/transicion)")
        acento = sum(1 for p in ps if p.get("color") in ACENTO and p.get("role") in (None, "enfasis", "llamada") and p.get("kind") != "icon")
        if acento / len(ps) > 0.7:
            warn.append(f"acento de marca en {acento}/{len(ps)} placas: el acento pierde fuerza; resérvalo para énfasis y llamadas")
    sellos = [p for p in ps if p.get("kind") == "stamp" and not p.get("role") and "rotate" not in p]
    if len(sellos) > 2:
        warn.append(f"{len(sellos)} sellos con la misma inclinación −8°: la etiqueta inclinada se vuelve muletilla (máx. 2 o varía rotate/role)")
    # palabra centrada repetida
    centr = ("kinetic", "hook", "title-card", "quote")
    for x, y in zip(sc, sc[1:]):
        if x["template"] in centr and y["template"] in centr:
            warn.append(f"{x['id']}→{y['id']}: dos escenas seguidas de palabra centrada ({x['template']}, {y['template']})")
            break
    # color de marca en el entorno
    grade = sb.get("grade") or []
    if len(grade) >= 2 and all(str(g.get("color", "")) in ("signal", "accent") for g in grade):
        warn.append("todo el color script es el acento de marca: monocromía; usa luces del contexto (warm, cold, muted) y deja el acento a la firma")
    tintes = [s for s in sc if str((s.get("set") or {}).get("tint", "")) in ("signal", "accent")]
    if sc and len(tintes) / len(sc) > 0.4:
        warn.append(f"{len(tintes)}/{len(sc)} escenas con el set teñido del acento: la marca satura el entorno")
    estilos = Counter(s.get("style") or sb.get("meta", {}).get("style", "marca") for s in sc)
    if estilos.get("marca-neon", 0) / (len(sc) or 1) > 0.6:
        warn.append("marca-neon en > 60 % de escenas: halo de acento permanente; alterna con escenas de luz de contexto")
    # exteriores que se lean abiertos
    for s in sc:
        st = s.get("set") or {}
        if st.get("kind") in EXTERIOR_KINDS or str(st.get("preset", "")).startswith("fachada"):
            tipos = {k.get("type") for k in shots_de(s)}
            if tipos and not tipos & {"general", "conjunto", "entero"}:
                warn.append(f"{s['id']}: exterior solo en planos cerrados {sorted(tipos)}: abre a general/conjunto para que se lea calle y cielo")
            if (st.get("dim") or 0) > 0.35:
                warn.append(f"{s['id']}: exterior con dim {st['dim']}: se lee como interior cerrado (dale luz y aire)")
    # frente al video anterior
    if prev and m:
        mp = moldes(prev)
        if mp and m.most_common(1)[0][0] == mp.most_common(1)[0][0]:
            warn.append(f"mismo molde de placa dominante que el video anterior {m.most_common(1)[0][0]}")


def anterior(proj: Path) -> dict | None:
    prev = sorted(p for p in (ROOT / "projects").glob("2*/storyboard.json") if p.parent.name < proj.name)
    return json.loads(prev[-1].read_text(encoding="utf-8")) if prev else None


def protagonista(sb: dict) -> tuple | None:
    c = Counter()
    for sc in sb.get("scenes", []):
        for ch in sc.get("characters") or []:
            c[(ch.get("color"), ch.get("accessory", "none"), ch.get("outfit", "none"))] += 1
    return c.most_common(1)[0][0] if c else None


TEXTO_ESTATICO = {"hook", "kinetic", "title-card", "quote", "stat", "icon"}
ANIMADAS = {"character", "objects", "phone", "diagram", "versus", "chart", "list", "code", "image", "three"}
SIGUEME = re.compile(r"s[ií]gue(me|nos)|suscr[ií]be|seguir\b|follow", re.I)
MARCA_AGUA = re.compile(r"tiktok|capcut|instagram|youtube|reels", re.I)


def texto_gancho(s: dict) -> str | None:
    p = s.get("props") or {}
    t = (s.get("overlay") or {}).get("text") or p.get("text") or p.get("title")
    return t.replace("*", "") if isinstance(t, str) else None


def revisar_directiva(sb: dict, err: list, warn: list, ok: list) -> None:
    """Reglas PASS/FAIL pre-render de la directiva 2026-12-06 (apertura, cierre, negros, color, marcas de agua)."""
    sc = sb.get("scenes", [])
    if not sc:
        return
    # hook_frame_check (pre): el frame 1 es el gancho textual sobre una escena animada, nunca texto sobre fondo plano
    s0 = sc[0]
    txt = texto_gancho(s0)
    if s0.get("template") in TEXTO_ESTATICO and not s0.get("set"):
        err.append(f"hook_frame_check: {s0['id']} abre con '{s0['template']}' (texto sobre fondo plano); usa una escena animada (character/objects/phone…) con overlay del gancho")
    if not txt:
        err.append(f"hook_frame_check: {s0['id']} sin texto de gancho en el frame 1 (overlay.text de 3-7 palabras)")
    else:
        nw = len(txt.split())
        if nw > 8:
            err.append(f"hook_frame_check: texto de gancho de {nw} palabras (máximo 8; ideal 3-7)")
        elif nw < 3:
            warn.append(f"{s0['id']}: texto de gancho de {nw} palabras (ideal 3-7)")
        else:
            ok.append(f"hook_frame_check: gancho de {nw} palabras en el frame 1")
    # el texto del gancho (overlay arriba, ~0,18-0,26 H) no comparte franja con chips o sellos
    for s in sc:
        if (s.get("overlay") or {}).get("position", "top") == "top" and s.get("overlay"):
            for pu in s.get("popups") or []:
                if isinstance(pu.get("y"), (int, float)) and pu["y"] < 0.3:
                    warn.append(f"{s['id']}: popup en y={pu['y']} choca con el texto del gancho arriba; bájalo (y ≥ 0,3)")
    # luminance_check (pre): sin escenas oscurecidas hasta casi negro
    for s in sc:
        dim = (s.get("set") or {}).get("dim") or 0
        if dim >= 0.6:
            err.append(f"luminance_check: {s['id']} con set.dim {dim} (casi negro); máximo 0,5")
    # cta_single_action_check (pre): el bloque final pide una sola acción, sin "sígueme" ni botón de seguir
    last = sc[-1]
    if last.get("template") == "cta":
        p = last.get("props") or {}
        texto = " ".join(str(p.get(k, "")) for k in ("text", "sub", "label", "keyword"))
        if p.get("button") or SIGUEME.search(texto):
            err.append(f"cta_single_action_check: {last['id']} pide seguir o trae botón de seguir; deja una sola acción concreta")
        n = len(acciones(texto)) + (1 if p.get("keyword") and not acciones(texto) else 0)
        if n > 1:
            err.append(f"cta_single_action_check: {last['id']} con {n} acciones; deja una")
        else:
            ok.append("cta_single_action_check: una sola acción en el cierre")
    # color_monochrome_check (pre): ningún tinte uniforme sobre la escena narrativa
    for s in sc:
        if s.get("template") in ("character", "objects") and (s.get("set") or {}).get("tint"):
            err.append(f"color_monochrome_check: {s['id']} usa set.tint (baño de un solo color); cada material lleva su color local")
    # subtítulos: la posición la fija el motor (bajo el torso); avisar si el storyboard pide otra
    pos = (sb.get("captions") or {}).get("position")
    if pos and pos != "lower":
        warn.append(f"captions.position '{pos}' se ignora: el motor pone los subtítulos debajo del torso (lower)")
    # canvas_check (pre): sin logos ni marcas de agua de plataformas en los recursos
    for s in sc:
        for k, v in (s.get("props") or {}).items():
            if k in ("src", "image", "url", "logo") and isinstance(v, str) and MARCA_AGUA.search(v):
                err.append(f"canvas_check: {s['id']}.{k} parece un recurso con marca de plataforma ({v})")


def revisar(sb: dict, prev: dict | None = None, proj: Path | None = None, brand: str | None = None) -> list[tuple[str, str]]:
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
    def cambios_props(s: dict) -> int:
        """Cambios que anima la plantilla misma: caras/volteos/contador del celular narrador, mensajes, líneas de kinetic."""
        pr = s.get("props") or {}
        n = sum(max(0, len(pr.get(k) or []) - 1) for k in ("faces", "down", "counts"))
        n += len(pr.get("messages") or []) + len(pr.get("glow") or [])
        if s.get("template") == "kinetic":
            n += max(0, len(pr.get("lines") or []) - 1)
        return n
    durs = [(s["id"], s["end"] - s["start"], len(s.get("popups") or []) + max(0, len(shots_de(s)) - 1) + sum(len(c.get("poses") or []) - 1 for c in s.get("characters") or []) + cambios_props(s))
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
    revisar_firma(sb, prev, warn, ok)
    marca = marca_de(proj, brand)
    revisar_color(sb, marca, err, warn, ok)

    revisar_directiva(sb, err, warn, ok)
    g = proj / "guion.txt" if proj else None
    if g and g.exists():
        ge, gw, go = revisar_guion(g.read_text(encoding="utf-8"), (marca.get("voice") or {}).get("address", "tuteo"))
        err += [f"guion: {m}" for m in ge]
        warn += [f"guion: {m}" for m in gw]
        ok += [f"guion: {m}" for m in go]

    # frente al video anterior
    if prev:
        pm = prev.get("meta", {})
        cine = str(meta.get("style", "")).startswith("marca-cine")  # look base de todos los videos (Diego 2026-12-10): la variedad va en grade/personajes/mundo
        if pm.get("style", "marca") == meta.get("style", "marca") and not cine:
            warn.append(f"misma variante visual que el video anterior ({meta.get('style', 'marca')})")
        sets = lambda s: Counter((x.get("set") or {}).get("kind") for x in s.get("scenes", []) if (x.get("set") or {}).get("kind"))  # noqa: E731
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
            (warn if not 3.4 <= wps <= 4.4 else ok).append(f"voz {wps:.2f} palabras/s (objetivo ~4; sube voice.tts.rate si va lenta)")

    return [("ERROR", m) for m in err] + [("AVISO", m) for m in warn] + [("ok", m) for m in ok]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--src", action="store_true")
    ap.add_argument("--brand", help="slug de la marca para el contraste (si no, la del último render o _plantilla)")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    path = proj / ("storyboard.src.json" if a.src else "storyboard.json")
    sb = json.loads(path.read_text(encoding="utf-8"))
    res = revisar(sb, anterior(proj), proj, a.brand)
    # regla infalible (Diego 2026-12-09): nada repetido de los videos anteriores; misma prueba que la puerta
    from puertas import distinto_anterior  # import tardío: puertas importa este módulo
    d = distinto_anterior(sb, proj)
    if d["estado"] == "FAIL":
        res.insert(0, ("ERROR", f"repite del video anterior: {d['detalle']}"))
    for lvl, m in res:
        print(f"{lvl:<6} {m}")
    n_err = sum(1 for lvl, _ in res if lvl == "ERROR")
    print(f"→ {n_err} errores, {sum(1 for lvl, _ in res if lvl == 'AVISO')} avisos")
    sys.exit(1 if n_err else 0)


if __name__ == "__main__":
    main()
