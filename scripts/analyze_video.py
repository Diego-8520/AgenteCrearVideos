"""Mide un video de referencia con números (no opiniones).

Uso:
    python scripts/analyze_video.py <video.mp4> <carpeta_salida> [--no-transcribe] [--sheet-fps 2] [--model small]

Salida en <carpeta_salida>/<slug>/:
    metrics.json      métricas globales y por toma
    transcript.txt    transcripción con tiempos (si no se omite)
    words.json        palabras con tiempos
    shots.jpg         un cuadro por toma (contact sheet)
    sheet_XX.jpg      muestreo cada 1/sheet-fps s en hojas de 5x4

Métricas (calculadas a 30 fps reales sobre cuadros reducidos):
    - cortes (PySceneDetect ContentDetector), duración de tomas, cortes/min
    - movimiento de cámara por flujo óptico: traslación (px/cuadro normalizado),
      zoom (divergencia), % de cuadros con cámara en movimiento, duración de movimientos
    - brillo, contraste, saturación, temperatura (R-B) medias y por toma
    - paleta dominante (k-means)
    - audio: palabras/segundo, % silencio, primera frase (gancho)
"""
import argparse
import json
import os
import re
import subprocess
import sys
import unicodedata

import cv2
import numpy as np

AW = 192  # ancho de análisis
ZOOM_T = 0.00025  # escala/cuadro ≈ 0,75 %/s a 30 fps (Ken Burns lento)
PAN_T = 0.00025   # fracción del ancho por cuadro ≈ 0,05 px a 192 px
SMOOTH = 9        # cuadros de suavizado


def slugify(name: str) -> str:
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s[:60] or "video"


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height,r_frame_rate:format=duration", "-of", "json", path],
        capture_output=True, text=True, check=True).stdout
    j = json.loads(out)
    st = j["streams"][0]
    num, den = st["r_frame_rate"].split("/")
    return int(st["width"]), int(st["height"]), float(num) / float(den), float(j["format"]["duration"])


def read_frames(path, w, h):
    ah = int(round(h * AW / w / 2) * 2)
    proc = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={AW}:{ah}", "-pix_fmt", "bgr24", "-f", "rawvideo", "-"],
        stdout=subprocess.PIPE)
    size = AW * ah * 3
    while True:
        buf = proc.stdout.read(size)
        if len(buf) < size:
            break
        yield np.frombuffer(buf, np.uint8).reshape(ah, AW, 3)
    proc.wait()


def detect_cuts(path):
    from scenedetect import detect, ContentDetector
    scenes = detect(path, ContentDetector(threshold=27.0), show_progress=False)
    return [(s.seconds, e.seconds) for s, e in scenes]


def frame_stats(frames, fps):
    rows = []
    prev = None
    for i, f in enumerate(frames):
        hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
        gray = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
        b, g, r = [float(c.mean()) for c in cv2.split(f)]
        row = {"t": i / fps, "bright": float(gray.mean()) / 255, "contrast": float(gray.std()) / 255,
               "sat": float(hsv[..., 1].mean()) / 255, "warm": (r - b) / 255,
               "tx": 0.0, "ty": 0.0, "zoom": 0.0, "diff": 0.0}
        if prev is not None:
            flow = cv2.calcOpticalFlowFarneback(prev, gray, None, 0.5, 3, 15, 3, 5, 1.2, 0)
            hh, ww = gray.shape
            ys, xs = np.mgrid[4:hh - 4:6, 4:ww - 4:6]
            src = np.stack([xs.ravel(), ys.ravel()], 1).astype(np.float32)
            dst = src + flow[ys.ravel(), xs.ravel()]
            # ajuste afín parcial robusto: escala + rotación + traslación de la cámara
            m, _ = cv2.estimateAffinePartial2D(src - [ww / 2, hh / 2], dst - [ww / 2, hh / 2],
                                               method=cv2.RANSAC, ransacReprojThreshold=0.5)
            if m is not None:
                row["zoom"] = float(np.hypot(m[0, 0], m[1, 0]) - 1.0)  # escala por cuadro
                row["tx"] = float(m[0, 2]) / AW
                row["ty"] = float(m[1, 2]) / AW
            row["diff"] = float(np.abs(gray.astype(np.int16) - prev.astype(np.int16)).mean()) / 255
        rows.append(row)
        prev = gray
    return rows


def palette(frames_sample, k=6):
    px = np.concatenate([f.reshape(-1, 3) for f in frames_sample]).astype(np.float32)
    if len(px) > 60000:
        px = px[np.random.default_rng(0).choice(len(px), 60000, replace=False)]
    _, labels, centers = cv2.kmeans(px, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3,
                                    cv2.KMEANS_PP_CENTERS)
    counts = np.bincount(labels.flatten(), minlength=k)
    order = np.argsort(-counts)
    return [{"hex": "#%02x%02x%02x" % tuple(int(c) for c in centers[i][::-1]), "pct": round(float(counts[i] / counts.sum()), 3)}
            for i in order]


def contact_sheet(path, times, out, cols=5, width=216, label=True):
    if not times:
        return
    tiles = []
    cap = cv2.VideoCapture(path)
    for t in times:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
        ok, f = cap.read()
        if not ok:
            continue
        h = int(f.shape[0] * width / f.shape[1])
        f = cv2.resize(f, (width, h))
        if label:
            cv2.putText(f, f"{t:5.1f}s", (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 3)
            cv2.putText(f, f"{t:5.1f}s", (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
        tiles.append(f)
    cap.release()
    if not tiles:
        return
    h, w = tiles[0].shape[:2]
    while len(tiles) % cols:
        tiles.append(np.zeros((h, w, 3), np.uint8))
    rows = [np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]
    cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 82])


def transcribe(path, model_name):
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, dtype=np.float32)
    model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=4)
    segs, info = model.transcribe(audio, beam_size=1, vad_filter=False, word_timestamps=True)
    words, lines = [], []
    for s in segs:
        m, sec = divmod(s.start, 60)
        lines.append(f"[{int(m):02d}:{sec:05.2f}] {s.text.strip()}")
        for w in s.words or []:
            words.append({"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)})
    return info.language, lines, words, len(audio) / 16000


def summarize_motion(rows, fps, cut_frames):
    tx = np.array([r["tx"] for r in rows])
    ty = np.array([r["ty"] for r in rows])
    zm = np.array([r["zoom"] for r in rows])
    k = np.ones(SMOOTH) / SMOOTH  # movimiento real de cámara es continuo: suavizar 0,3 s
    tx, ty, zm = (np.convolve(v, k, mode="same") for v in (tx, ty, zm))
    pan = np.sqrt(tx ** 2 + ty ** 2) > PAN_T
    zin, zout = zm > ZOOM_T, zm < -ZOOM_T
    moving = pan | zin | zout
    for c in cut_frames:  # ignorar cuadro de corte
        if 0 <= c < len(moving):
            moving[c] = False
    runs, cur = [], 0
    for m in moving:
        if m:
            cur += 1
        elif cur:
            runs.append(cur)
            cur = 0
    if cur:
        runs.append(cur)
    runs_s = [r / fps for r in runs]
    return {
        "camera_moving_pct": round(float(moving.mean()) * 100, 1),
        "move_runs": len(runs),
        "move_run_mean_s": round(float(np.mean(runs_s)), 2) if runs_s else 0,
        "move_runs_over_2s_pct": round(100 * float(np.mean([r > 2 for r in runs_s])), 1) if runs_s else 0,
        "zoom_in_pct": round(float(zin.mean()) * 100, 1),
        "zoom_out_pct": round(float(zout.mean()) * 100, 1),
        "pan_pct": round(float(pan.mean()) * 100, 1),
        "zoom_rate_median_pct_per_s": round(float(np.median(np.abs(zm[zin | zout]))) * fps * 100, 2) if (zin | zout).any() else 0,
        "pan_speed_median_frac_per_s": round(float(np.median(np.sqrt(tx ** 2 + ty ** 2)[pan])) * fps, 3) if pan.any() else 0,
        "mean_frame_diff": round(float(np.mean([r["diff"] for r in rows])), 4),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--no-transcribe", action="store_true")
    ap.add_argument("--sheet-fps", type=float, default=2.0)
    ap.add_argument("--model", default="small")
    a = ap.parse_args()

    name = os.path.splitext(os.path.basename(a.video))[0]
    od = os.path.join(a.out, slugify(name))
    os.makedirs(od, exist_ok=True)
    w, h, fps, dur = probe(a.video)

    cuts = detect_cuts(a.video)
    rows = frame_stats(read_frames(a.video, w, h), fps)
    cut_times = [s for s, _ in cuts[1:]]
    cut_frames = [int(round(t * fps)) for t in cut_times]
    shot_lens = [e - s for s, e in cuts] or [dur]

    shots = []
    for s, e in (cuts or [(0, dur)]):
        seg = [r for r in rows if s <= r["t"] < e]
        if not seg:
            continue
        shots.append({"start": round(s, 2), "end": round(e, 2), "len": round(e - s, 2),
                      "bright": round(float(np.mean([r["bright"] for r in seg])), 3),
                      "sat": round(float(np.mean([r["sat"] for r in seg])), 3),
                      "warm": round(float(np.mean([r["warm"] for r in seg])), 3)})

    sample = [f for i, f in enumerate(read_frames(a.video, w, h)) if i % max(1, int(fps)) == 0]
    metrics = {
        "file": os.path.basename(a.video), "width": w, "height": h, "fps": round(fps, 3), "duration_s": round(dur, 2),
        "aspect": "vertical" if h > w else "horizontal",
        "cuts": len(cut_times), "cuts_per_min": round(len(cut_times) / dur * 60, 2),
        "shot_len_mean_s": round(float(np.mean(shot_lens)), 2), "shot_len_median_s": round(float(np.median(shot_lens)), 2),
        "shot_len_min_s": round(float(np.min(shot_lens)), 2), "shot_len_max_s": round(float(np.max(shot_lens)), 2),
        "brightness": round(float(np.mean([r["bright"] for r in rows])), 3),
        "contrast": round(float(np.mean([r["contrast"] for r in rows])), 3),
        "saturation": round(float(np.mean([r["sat"] for r in rows])), 3),
        "warmth_r_minus_b": round(float(np.mean([r["warm"] for r in rows])), 3),
        "palette": palette(sample),
        "motion": summarize_motion(rows, fps, cut_frames),
        "shots": shots,
    }

    if not a.no_transcribe:
        lang, lines, words, adur = transcribe(a.video, a.model)
        with open(os.path.join(od, "transcript.txt"), "w", encoding="utf-8") as fh:
            fh.write("\n".join(lines))
        with open(os.path.join(od, "words.json"), "w", encoding="utf-8") as fh:
            json.dump(words, fh, ensure_ascii=False)
        speech = sum(x["e"] - x["s"] for x in words)
        gaps = [words[i + 1]["s"] - words[i]["e"] for i in range(len(words) - 1)]
        first = lines[0].split("] ", 1)[-1] if lines else ""
        metrics["audio"] = {
            "language": lang, "words": len(words),
            "words_per_s": round(len(words) / max(1e-6, (words[-1]["e"] - words[0]["s"])) if words else 0, 2),
            "speech_pct": round(100 * speech / adur, 1),
            "pauses_over_0_5s": int(sum(g > 0.5 for g in gaps)),
            "first_speech_s": words[0]["s"] if words else None,
            "hook": first,
        }

    with open(os.path.join(od, "metrics.json"), "w", encoding="utf-8") as fh:
        json.dump(metrics, fh, ensure_ascii=False, indent=1)

    shot_times = [min(e - 0.05, s + min(0.6, (e - s) / 2)) for s, e in (cuts or [(0, dur)])]
    contact_sheet(a.video, shot_times[:60], os.path.join(od, "shots.jpg"), cols=6, width=180)
    step = 1.0 / a.sheet_fps
    times = list(np.arange(0, dur, step))
    per = 20
    for i in range(0, len(times), per):
        contact_sheet(a.video, times[i:i + per], os.path.join(od, f"sheet_{i // per:02d}.jpg"))
    print(json.dumps({k: metrics[k] for k in ("file", "cuts", "shot_len_mean_s", "brightness", "saturation")}
                     | {"moving%": metrics["motion"]["camera_moving_pct"]}, ensure_ascii=False))


if __name__ == "__main__":
    sys.exit(main())
