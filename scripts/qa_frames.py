"""QA técnico y visual de un render.

Uso:
  python scripts/qa_frames.py <video.mp4> [--storyboard storyboard.json] [--every 2] [--out carpeta]

Genera en <out> (por defecto, junto al video, carpeta qa/):
  qa.json          especificaciones y problemas detectados
  escenas.jpg      un cuadro por escena (mitad de cada escena) para revisión visual
  hoja_XX.jpg      hojas de contacto cada --every segundos
Comprobaciones automáticas:
  - resolución/fps/códec/píxel (h264, yuv420p, AAC) según formato del storyboard
  - sonoridad integrada (objetivo redes: -14 LUFS ±2) y picos (true peak < -1 dBTP)
  - cuadros negros (blackdetect) y silencios largos (silencedetect > 0,7 s)
  - puertas PASS/FAIL de la directiva (scripts/puertas.py): canvas, luminancia, silencio, gancho,
    CTA único, color no monocromo y subtítulos; quedan en qa.json["gates"]
Revisión visual (la hace el agente leyendo las imágenes): subtítulos dentro de zona
segura y sin tapar personajes, sin cajas tipo diapositiva, legibilidad, sincronía.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path

from puertas import evaluar, resumen

SPECS = {"vertical": (1080, 1920), "landscape": (1920, 1080), "square": (1080, 1080), "feed": (1080, 1350)}


def run(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def probe(video: Path) -> dict:
    r = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video)])
    return json.loads(r.stdout)


def tile(video: Path, times: list[float], out: Path, cols: int, width: int = 270) -> None:
    if not times:
        return
    expr = "+".join(f"lt(prev_pts*TB\\,{t:.3f})*gte(pts*TB\\,{t:.3f})" for t in times)
    rows = (len(times) + cols - 1) // cols
    vf = f"select='{expr}',scale={width}:-1,drawtext=text='%{{pts\\:hms}}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile={cols}x{rows}"
    run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf", vf, "-frames:v", "1", "-fps_mode", "passthrough", str(out)])


def duplicated_frames(video: Path) -> list[float]:
    """Cuadros con la imagen duplicada a media altura (fallo de captura del navegador; Diego 2026-12-10:
    "los frames se duplican en una milésima"). Firma: la franja superior (barra de progreso/borde) reaparece
    a media altura. Devuelve los segundos afectados."""
    try:
        import numpy as np
    except ImportError:
        return []
    w, h = 108, 192
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vf", f"scale={w}:{h}", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], capture_output=True)
    fr = np.frombuffer(r.stdout, np.uint8)
    if fr.size == 0:
        return []
    fr = fr.reshape(-1, h, w, 3).astype(int)
    fps = 30.0
    bad = []
    for i, f in enumerate(fr):
        top = f[0:3]
        best = min(np.abs(f[y:y + 3] - top).mean() for y in range(h // 2 - 20, h // 2 + 20))
        base = np.abs(f[h // 2 - 20:h // 2 + 20] - top.mean(axis=(0, 1))).mean()
        if best < 12 and base > 25:
            bad.append(round(i / fps, 2))
    return bad


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--storyboard")
    ap.add_argument("--every", type=float, default=2.0)
    ap.add_argument("--out")
    a = ap.parse_args()

    video = Path(a.video).resolve()
    out = Path(a.out) if a.out else video.parent / "qa"
    out.mkdir(parents=True, exist_ok=True)
    sb = json.loads(Path(a.storyboard).read_text(encoding="utf-8")) if a.storyboard else None

    info = probe(video)
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), {})
    au = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    dur = float(info["format"]["duration"])
    num, den = (v.get("r_frame_rate") or "0/1").split("/")
    fps = float(num) / float(den or 1)
    issues: list[str] = []

    fmt = (sb or {}).get("meta", {}).get("format")
    if fmt in SPECS and (v.get("width"), v.get("height")) != SPECS[fmt]:
        issues.append(f"resolución {v.get('width')}x{v.get('height')} ≠ {SPECS[fmt]} (¿render borrador?)")
    if v.get("codec_name") != "h264":
        issues.append(f"códec de video {v.get('codec_name')} (se espera h264)")
    if v.get("pix_fmt") != "yuv420p":
        issues.append(f"pix_fmt {v.get('pix_fmt')} (se espera yuv420p)")
    if not au:
        issues.append("sin pista de audio")
    elif au.get("codec_name") != "aac":
        issues.append(f"códec de audio {au.get('codec_name')} (se espera aac)")

    # sonoridad
    loud = {}
    if au:
        r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-af", "ebur128=peak=true", "-f", "null", "-"])
        m = re.search(r"Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS.*?True peak:\s+Peak:\s+(-?[\d.]+) dBFS", r.stderr, re.S)
        if m:
            loud = {"lufs": float(m.group(1)), "true_peak_dbfs": float(m.group(2))}
            if not -16 <= loud["lufs"] <= -12:
                issues.append(f"sonoridad {loud['lufs']} LUFS (objetivo -14 ±2): normalizar con loudnorm")
            if loud["true_peak_dbfs"] > -1:
                issues.append(f"pico {loud['true_peak_dbfs']} dBFS (> -1): riesgo de saturación")

    # negros y silencios
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-vf", "blackdetect=d=0.1:pix_th=0.06", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-"])
    blacks = [(float(a), float(b)) for a, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r.stderr)]
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)]
    durs = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", r.stderr)]
    # la cola final (tras la última palabra) no cuenta como silencio de ritmo
    silences = [d for st, d in zip(starts, durs) if st + d < dur - 0.05 and d > 0.7]
    pares = list(zip(starts, durs))
    dups = duplicated_frames(video)
    if dups:
        issues.append(f"{len(dups)} cuadro(s) con imagen duplicada (render con Chromium completo; usa chrome-headless-shell): {dups[:10]}")
    if blacks:
        issues.append(f"{len(blacks)} tramo(s) negro(s): {blacks[:5]}")
    if silences:
        issues.append(f"{len(silences)} silencio(s) > 0,7 s (máx {max(silences):.2f} s): revisar ritmo")

    # puertas PASS/FAIL de la directiva (scripts/puertas.py): bloquean la entrega
    gates = evaluar(video, sb, info, pares, blacks, Path(a.storyboard).resolve().parent if a.storyboard else None)
    pasa, fallas = resumen(gates)
    issues += [f"FAIL {x}" for x in fallas]

    # hojas visuales
    scene_times = []
    if sb:
        for sc in sb.get("scenes", []):
            scene_times.append(min(dur - 0.05, (sc["start"] + sc["end"]) / 2))
        tile(video, scene_times, out / "escenas.jpg", cols=min(6, max(1, len(scene_times))))
    times = [round(t * a.every, 3) for t in range(int(dur / a.every) + 1)]
    per = 24
    for i in range(0, len(times), per):
        tile(video, times[i : i + per], out / f"hoja_{i // per:02d}.jpg", cols=8 if v.get("width", 0) < v.get("height", 1) else 6)

    rep = {
        "video": str(video),
        "duration_s": round(dur, 2),
        "width": v.get("width"),
        "height": v.get("height"),
        "fps": round(fps, 3),
        "video_codec": v.get("codec_name"),
        "pix_fmt": v.get("pix_fmt"),
        "audio_codec": au.get("codec_name") if au else None,
        "size_mb": round(int(info["format"]["size"]) / 1e6, 2),
        **loud,
        "black_segments": blacks,
        "silences_s": silences,
        "gates": gates,
        "gates_ok": pasa,
        "issues": issues,
        "ok": not issues,
    }
    (out / "qa.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(rep, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
