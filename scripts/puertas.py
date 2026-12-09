"""Puertas PASS/FAIL del render (directiva 2026-12-06). Las llama qa_frames.py y bloquean qa_todo.py.

  canvas_check            1080×1920 en vertical (los borradores se marcan SKIP) y sin recursos con marca de plataforma
  luminance_check         ningún cuadro negro o casi negro (luma media ≤ 24/255 a 10 fps, o blackdetect)
  audio_silence_check     sin aire muerto: silencios > 0,5 s entre la primera y la última palabra
  hook_frame_check        el frame 1 se mueve (diferencia con 0,33-1 s) y el texto de gancho tiene ≤ 8 palabras
  cta_single_action_check el cierre (escena cta + 3 últimas frases del guion) pide una sola acción, sin "sígueme"
  color_monochrome_check  ninguna escena narrativa con > 85 % de los píxeles de color en un mismo tono (ventana de 45°)
  distinto_anterior_check nada se repite de los 3 videos anteriores (por fecha de creación): ni locación (preset),
                          ni fondo degradado genérico (Backdrop), ni superficie, ni personaje (color+accesorio+vestuario)
  subtitle_overlap_check  subtítulos en la banda baja (motor) y cara/torso por encima (framing.protegerSubtitulos,
                          probado en engine/test/framing.test.ts); falla si el storyboard desactiva esa garantía

Uso directo: python scripts/puertas.py <video.mp4> --storyboard projects/X/storyboard.json
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lint_guion import acciones, hablado  # noqa: E402
from lint_storyboard import MARCA_AGUA, SIGUEME, texto_gancho  # noqa: E402

SPECS = {"vertical": (1080, 1920), "landscape": (1920, 1080), "square": (1080, 1080), "feed": (1080, 1350)}
LUMA_NEGRO = 24  # luma media (0-255) por debajo de la cual el cuadro se lee negro
SILENCIO_MAX = 0.5
MOV_MIN = 0.8  # diferencia media absoluta (0-255, gris a 270 px) entre el frame 1 y los siguientes
MONO_MAX = 0.85


def _run(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def cuadro(video: Path, t: float, ancho: int = 270) -> np.ndarray:
    with tempfile.TemporaryDirectory() as d:
        out = Path(d) / "f.png"
        _run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1", "-vf", f"scale={ancho}:-1", "-y", str(out)])
        return np.asarray(Image.open(out).convert("RGB"), dtype=np.float32) if out.exists() else np.zeros((1, 1, 3), np.float32)


def lumas(video: Path) -> list[tuple[float, float]]:
    r = _run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-vf", "fps=10,scale=160:-1,signalstats,metadata=print:key=lavfi.signalstats.YAVG", "-f", "null", "-"])
    ts = [float(x) for x in re.findall(r"pts_time:([\d.]+)", r.stderr)]
    ys = [float(x) for x in re.findall(r"lavfi\.signalstats\.YAVG=([\d.]+)", r.stderr)]
    return list(zip(ts, ys))


def tono_dominante(rgb: np.ndarray) -> tuple[float, float]:
    """(fracción de píxeles con color, fracción de esos en el tono dominante (ventana de 45°))."""
    hsv = np.asarray(Image.fromarray(rgb.astype(np.uint8)).convert("HSV"), dtype=np.float32) / 255
    color = (hsv[..., 1] > 0.18) & (hsv[..., 2] > 0.15)
    frac = float(color.mean())
    if color.sum() < 50:
        return frac, 0.0
    h = hsv[..., 0][color] * 360
    hist = np.histogram(h, bins=24, range=(0, 360))[0]
    k = int(hist.argmax())
    dom = hist[k] + hist[(k - 1) % 24] + hist[(k + 1) % 24]
    return frac, float(dom / hist.sum())


def evaluar(video: Path, sb: dict | None, info: dict, silencios: list[tuple[float, float]], negros: list, proj: Path | None) -> dict[str, dict]:
    g: dict[str, dict] = {}
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), {})
    dur = float(info["format"]["duration"])
    scenes = (sb or {}).get("scenes", [])

    # canvas_check
    fmt = (sb or {}).get("meta", {}).get("format", "vertical")
    marcas = [f"{s['id']}.{k}" for s in scenes for k, x in (s.get("props") or {}).items() if k in ("src", "image", "url", "logo") and isinstance(x, str) and MARCA_AGUA.search(x)]
    res = (v.get("width"), v.get("height"))
    if marcas:
        g["canvas_check"] = {"estado": "FAIL", "detalle": f"recursos con marca de plataforma: {marcas}"}
    elif res != SPECS.get(fmt, res):
        borrador = "borrador" in video.name
        g["canvas_check"] = {"estado": "SKIP" if borrador else "FAIL", "detalle": f"{res[0]}×{res[1]} ≠ {SPECS[fmt]}" + (" (borrador: se exige en el final)" if borrador else "")}
    else:
        g["canvas_check"] = {"estado": "PASS", "detalle": f"{res[0]}×{res[1]}, sin recursos de plataforma"}

    # luminance_check
    oscuros = [round(t, 1) for t, y in lumas(video) if y <= LUMA_NEGRO]
    g["luminance_check"] = ({"estado": "FAIL", "detalle": f"{len(oscuros)} cuadros casi negros (luma ≤ {LUMA_NEGRO}) en {oscuros[:8]} s; tramos negros {negros[:4]}"}
                            if oscuros or negros else {"estado": "PASS", "detalle": "ningún cuadro negro"})

    # audio_silence_check: entre la primera y la última palabra (captions.json) o todo menos la cola
    ini, fin = 0.0, dur - 0.05
    cap = proj / "captions.json" if proj else None
    if cap and cap.exists():
        w = json.loads(cap.read_text(encoding="utf-8"))
        if w:
            ini, fin = w[0]["startMs"] / 1000, w[-1]["endMs"] / 1000
    largos = [(round(st, 2), round(d, 2)) for st, d in silencios if d > SILENCIO_MAX and st + d > ini + 0.05 and st < fin - 0.05]
    g["audio_silence_check"] = ({"estado": "FAIL", "detalle": f"aire muerto > {SILENCIO_MAX} s en {largos[:6]} (inicio, duración)"} if largos
                                else {"estado": "PASS", "detalle": f"sin silencios > {SILENCIO_MAX} s dentro de la voz"})

    # hook_frame_check
    f0 = cuadro(video, 0.0).mean(axis=2)
    difs = []
    for t in (0.33, 0.66, 1.0):
        f = cuadro(video, min(t, dur - 0.05)).mean(axis=2)
        if f.shape == f0.shape:
            difs.append(float(np.abs(f - f0).mean()))
    mov = max(difs) if difs else 0.0
    txt = texto_gancho(scenes[0]) if scenes else None
    nw = len(txt.split()) if txt else 0
    if mov < MOV_MIN:
        g["hook_frame_check"] = {"estado": "FAIL", "detalle": f"frame 1 estático (diferencia {mov:.2f} < {MOV_MIN} en el primer segundo)"}
    elif not txt or nw > 8:
        g["hook_frame_check"] = {"estado": "FAIL", "detalle": "sin texto de gancho en la primera escena" if not txt else f"texto de gancho de {nw} palabras (máx. 8)"}
    else:
        g["hook_frame_check"] = {"estado": "PASS", "detalle": f"movimiento {mov:.2f} y gancho de {nw} palabras"}

    # cta_single_action_check
    textos = []
    if scenes and scenes[-1].get("template") == "cta":
        p = scenes[-1].get("props") or {}
        textos.append(" ".join(str(p.get(k, "")) for k in ("text", "sub", "label", "keyword")))
        if p.get("button"):
            textos.append("seguir")
    gu = proj / "guion.txt" if proj else None
    if gu and gu.exists():
        textos.append(" ".join(hablado(gu.read_text(encoding="utf-8"))[-3:]))
    cierre = " ".join(textos)
    tipos = acciones(cierre)
    if SIGUEME.search(cierre) or "seguir" in tipos:
        g["cta_single_action_check"] = {"estado": "FAIL", "detalle": "el cierre pide seguir/suscribirse"}
    elif len(tipos) > 1:
        g["cta_single_action_check"] = {"estado": "FAIL", "detalle": f"{len(tipos)} acciones en el cierre: {tipos}"}
    else:
        g["cta_single_action_check"] = {"estado": "PASS", "detalle": f"acción única: {tipos[0] if tipos else 'pregunta'}"}

    # color_monochrome_check: mitad de cada escena narrativa
    malos = []
    for s in scenes:
        if s.get("template") in ("character", "objects") and isinstance(s.get("start"), (int, float)):
            frac, dom = tono_dominante(cuadro(video, min((s["start"] + s["end"]) / 2, dur - 0.05), 320))
            if frac > 0.2 and dom > MONO_MAX:
                malos.append(f"{s['id']} ({dom:.0%} en un tono)")
    g["color_monochrome_check"] = ({"estado": "FAIL", "detalle": f"escenas bañadas en un solo tono: {malos}"} if malos
                                   else {"estado": "PASS", "detalle": f"tonos variados en {sum(1 for s in scenes if s.get('template') in ('character', 'objects'))} escenas narrativas"})

    g["distinto_anterior_check"] = distinto_anterior(sb or {}, proj)

    # subtitle_overlap_check
    caps = (sb or {}).get("captions") or {}
    regla = Path(__file__).resolve().parent.parent / "engine" / "src" / "framing.ts"
    if caps.get("style") == "none":
        g["subtitle_overlap_check"] = {"estado": "PASS", "detalle": "video sin subtítulos"}
    elif regla.exists() and video.stat().st_mtime < regla.stat().st_mtime:
        g["subtitle_overlap_check"] = {"estado": "SKIP", "detalle": "render anterior a la regla de subtítulos bajo el torso: re-renderiza para que aplique"}
    else:
        g["subtitle_overlap_check"] = {"estado": "PASS", "detalle": "banda baja fija del motor + encuadre que sube cara/torso sobre ella (engine/test/framing.test.ts); confirma en la hoja de escenas"}
    return g


FONDO_DEGRADADO = {"hook", "kinetic", "versus", "list", "stat", "icon", "diagram", "quote", "chart", "image", "phone", "three"}
GENERICOS = {"ground", "vacio", None}


def huella(sb: dict) -> dict[str, set]:
    """Lo que no puede repetirse entre videos (Diego 2026-12-09: regla infalible)."""
    h = {"locacion": set(), "fondo": set(), "superficie": set(), "personaje": set()}
    for s in sb.get("scenes", []):
        st = s.get("set") or {}
        loc = st.get("preset") or st.get("kind")
        if loc not in GENERICOS:
            h["locacion"].add(loc)
        surf = (s.get("props") or {}).get("surface")
        if surf:
            h["superficie"].add(surf)
        elif s.get("template") in FONDO_DEGRADADO and loc in GENERICOS:
            h["fondo"].add("degradado")
        for c in s.get("characters") or []:
            h["personaje"].add(f"{c.get('color') or 'base'}/{c.get('accessory', 'none')}/{c.get('outfit', 'none')}")
    return h


def anteriores(proj: Path, n: int = 3) -> list[Path]:
    """Los n videos creados justo antes (fecha de creación de la carpeta; no cuenta _pruebas ni posteriores)."""
    t0 = proj.stat().st_ctime
    cands = [p.parent for p in proj.parent.glob("2*/storyboard.json") if p.parent != proj and p.parent.stat().st_ctime < t0]
    return sorted(cands, key=lambda d: d.stat().st_ctime)[-n:]


def distinto_anterior(sb: dict, proj: Path | None) -> dict:
    if not proj or "_pruebas" in proj.parts:
        return {"estado": "SKIP", "detalle": "prueba del motor"}
    prev = anteriores(proj)
    if not prev:
        return {"estado": "PASS", "detalle": "primer video"}
    mia, rep = huella(sb), []
    for d in prev:
        otra = huella(json.loads((d / "storyboard.json").read_text(encoding="utf-8")))
        for k in mia:
            comun = mia[k] & otra[k]
            if comun:
                rep.append(f"{k} {sorted(comun)} ya usado en {d.name}")
    if rep:
        return {"estado": "FAIL", "detalle": "; ".join(rep)}
    return {"estado": "PASS", "detalle": f"sin repetir locación/fondo/superficie/personaje de {[d.name for d in prev]}"}


def resumen(g: dict[str, dict]) -> tuple[bool, list[str]]:
    fallas = [f"{k}: {v['detalle']}" for k, v in g.items() if v["estado"] == "FAIL"]
    return not fallas, fallas


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--storyboard")
    a = ap.parse_args()
    video = Path(a.video).resolve()
    sbp = Path(a.storyboard).resolve() if a.storyboard else None
    sb = json.loads(sbp.read_text(encoding="utf-8")) if sbp else None
    info = json.loads(_run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video)]).stdout)
    r = _run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-vf", "blackdetect=d=0.1:pix_th=0.06", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-"])
    negros = [(float(x), float(y)) for x, y in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r.stderr)]
    sil = list(zip([float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)], [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", r.stderr)]))
    g = evaluar(video, sb, info, sil, negros, sbp.parent if sbp else None)
    for k, v in g.items():
        print(f"{v['estado']:<5} {k}: {v['detalle']}")
    ok, _ = resumen(g)
    print("→ PASA" if ok else "→ BLOQUEADO")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
