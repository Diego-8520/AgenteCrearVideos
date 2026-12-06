"""Música de fondo procedural (sin IA, sin descargas, sin licencias): numpy + ffmpeg.

Genera una cama musical suave para ir debajo de la narración: progresión de acordes con
pads (síntesis aditiva con envolventes lentas), piano eléctrico tipo Rhodes, bajo
senoidal y, en los ánimos con pulso, un kick/hat discreto. Todo se pasa por un pasa-bajos
y se normaliza a ≈ −20 LUFS. El motor la baja a `duckTo` (0,2) bajo la voz.

Uso:
  python scripts/musica.py projects/X --mood calido|tension|esperanza|energico [--bpm N] [--seed N]

Lee projects/X/voz.json (durationSeconds) y escribe projects/X/musica.mp3 (≥ voz + 1 s).
Si existe storyboard.json, la música sigue la tensión del video (`arco`): cada acto del color
script (`grade[].at`) sube un escalón de intensidad y, justo antes de cada cambio de acto, la cama
se retira ~0,6 s (respiro) para que el giro pegue. Sin storyboard: rampa suave del primer tercio.
Flags: --sin-arco (cama plana como antes), --respiros 12.3,30.1 (silencios extra en segundos).
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np

SR = 44100

# Cada ánimo: tónica (MIDI), progresión en grados (acordes diatónicos), BPM, compases por acorde,
# capas activas. Grados: 1..7 en mayor; en menor se usa la escala menor natural.
MOODS = {
    "calido": dict(root=60, scale="mayor", prog=[1, 5, 6, 4], bpm=84, bars=2, ep=True, drums=False, arp=False),
    "esperanza": dict(root=55, scale="mayor", prog=[6, 4, 1, 5], bpm=90, bars=2, ep=True, drums="suave", arp=True),
    "tension": dict(root=57, scale="menor", prog=[1, 6, 3, 7], bpm=92, bars=2, ep=False, drums="pulso", arp=True),
    "misterio": dict(root=50, scale="menor", prog=[1, 6, 7, 5], bpm=72, bars=2, ep=False, drums=False, arp=True),
    "jugueton": dict(root=65, scale="mayor", prog=[1, 4, 5, 4], bpm=116, bars=1, ep=True, drums="suave", arp=True),
    "energico": dict(root=62, scale="mayor", prog=[1, 5, 6, 4], bpm=108, bars=1, ep=True, drums="completo", arp=True),
}
SCALES = {"mayor": [0, 2, 4, 5, 7, 9, 11], "menor": [0, 2, 3, 5, 7, 8, 10]}


def hz(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def chord(root: int, scale: str, degree: int) -> list[int]:
    s = SCALES[scale]
    i = degree - 1
    notes = []
    for k in (0, 2, 4, 6):  # tríada + séptima (le da color "lo-fi")
        j = i + k
        notes.append(root + s[j % 7] + 12 * (j // 7))
    # acercar las voces a la tónica (voicing compacto, evita saltos)
    notes = [n - 12 if n - root > 9 else n for n in notes]
    return sorted(notes)


def env_adsr(n: int, a: float, d: float, s: float, r: float) -> np.ndarray:
    """Envolvente ADSR en muestras; a, d, r en segundos; s nivel de sostenido."""
    e = np.full(n, s, dtype=np.float64)
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    na = min(na, n)
    e[:na] = np.linspace(0, 1, na, endpoint=False)
    nd = min(nd, max(0, n - na))
    e[na:na + nd] = np.linspace(1, s, nd, endpoint=False)
    nr = min(nr, n)
    if nr:
        e[n - nr:] *= np.linspace(1, 0, nr)
    return e


def add(buf: np.ndarray, sig: np.ndarray, start: int) -> None:
    if start >= len(buf):
        return
    end = min(len(buf), start + len(sig))
    buf[start:end] += sig[: end - start]


def pad_note(f: float, dur: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    for det in (-0.12, 0.0, 0.12):  # tres osciladores levemente desafinados (coro)
        ph = rng.uniform(0, 2 * np.pi)
        ff = f * 2 ** (det / 12)
        for h, amp in ((1, 1.0), (2, 0.35), (3, 0.12), (4, 0.05)):
            sig += amp * np.sin(2 * np.pi * ff * h * t + ph * h)
    sig *= 1 + 0.15 * np.sin(2 * np.pi * 0.25 * t)  # respiración lenta
    return sig / 4.5 * env_adsr(n, min(1.2, dur * 0.35), 0.5, 0.8, min(1.4, dur * 0.4))


def ep_note(f: float, dur: float) -> np.ndarray:
    """Piano eléctrico: armónicos que decaen rápido + campanita suave al ataque + trémolo."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * f * t) * np.exp(-t * 1.6)
           + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3.5)
           + 0.12 * np.sin(2 * np.pi * 7.0 * f * t) * np.exp(-t * 18))
    sig *= 1 + 0.12 * np.sin(2 * np.pi * 4.5 * t)
    return sig * env_adsr(n, 0.004, 0.0, 1.0, min(0.25, dur * 0.3))


def bass_note(f: float, dur: float) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f * t) + 0.15 * np.sin(2 * np.pi * 2 * f * t)
    return sig * env_adsr(n, 0.02, 0.3, 0.6, min(0.2, dur * 0.3))


def kick() -> np.ndarray:
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 45 + 75 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 9)


def hat(rng: np.random.Generator) -> np.ndarray:
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    noise = np.diff(noise, prepend=0)  # pasa-altos simple: deja solo el "tss"
    return noise * np.exp(-t * 70) * 0.5


def actos_de(proj: Path) -> list[float]:
    """Cambios de acto del storyboard: `grade[].at` (> 0,5 s), o los cambios de `style` por escena."""
    sb = proj / "storyboard.json"
    if not sb.exists():
        return []
    d = json.loads(sb.read_text(encoding="utf-8"))
    ats = sorted({float(g["at"]) for g in d.get("grade") or [] if float(g.get("at", 0)) > 0.5})
    if not ats:
        prev = None
        for s in d.get("scenes", []):
            st = s.get("style") or d.get("meta", {}).get("style")
            if prev is not None and st != prev:
                ats.append(float(s["start"]))
            prev = st
    return ats


def arco(n: int, duration: float, actos: list[float], respiros: list[float]) -> np.ndarray:
    """Envolvente de intensidad: escalones por acto (0,65 → 1,0) y caídas cortas antes de cada giro."""
    t = np.arange(n) / SR
    if not actos:
        env = np.clip(0.7 + 0.3 * t / max(1.0, duration / 3), 0.7, 1.0)
    else:
        niveles = np.linspace(0.65, 1.0, len(actos) + 1)
        env = np.full(n, niveles[0])
        for i, a in enumerate(actos):
            sube = np.clip((t - a) / 0.25, 0, 1)  # el acto nuevo entra en 0,25 s
            env = env + (niveles[i + 1] - niveles[i]) * sube
    # respiros en los giros, sin saturar: máximo 3, separados ≥ 10 s (más se vuelve mecánico)
    giros: list[float] = []
    for a in actos:
        if len(giros) < 3 and (not giros or a - giros[-1] >= 10):
            giros.append(a)
    for r in giros + list(respiros):
        # respiro: baja al 35 % en los 0,6 s previos al giro y vuelve en 0,15 s
        caida = np.clip((t - (r - 0.6)) / 0.2, 0, 1) * np.clip((r + 0.15 - t) / 0.15, 0, 1)
        env = env * (1 - 0.65 * caida)
    return env


def render(duration: float, mood: str, bpm: float | None, seed: int, env_fn=None) -> np.ndarray:
    cfg = MOODS[mood]
    rng = np.random.default_rng(seed)
    bpm = bpm or cfg["bpm"]
    beat = 60.0 / bpm
    chord_len = beat * 4 * cfg["bars"]
    total = duration + 0.5
    n = int(total * SR)
    pads, ep, bass, drums = (np.zeros(n) for _ in range(4))
    prog = [chord(cfg["root"], cfg["scale"], d) for d in cfg["prog"]]

    t0, k = 0.0, 0
    while t0 < total:
        notes = prog[k % len(prog)]
        s = int(t0 * SR)
        # pad: acorde completo, se solapa 0,8 s con el siguiente para que no haya huecos
        for m in notes:
            add(pads, pad_note(hz(m), chord_len + 0.8, rng), s)
        # bajo: tónica del acorde una octava abajo, en tiempos 1 y 3
        root = notes[0] - 12
        while root > 48:
            root -= 12
        for b in range(0, 4 * cfg["bars"], 2):
            add(bass, bass_note(hz(root), beat * 1.9), s + int(b * beat * SR))
        # piano eléctrico: entra tras el primer acorde (deja respirar el gancho)
        if cfg["ep"] and k >= 1:
            for b in range(0, 4 * cfg["bars"], 2):
                hum = rng.uniform(0, 0.012)
                for i, m in enumerate(notes):
                    add(ep, 0.5 * ep_note(hz(m + 12), beat * 2), s + int((b * beat + hum + i * 0.012) * SR))
        if cfg["arp"] and k >= 2:  # arpegio en corcheas, muy suave
            seq = [notes[i] + 12 for i in (0, 1, 2, 3, 2, 1)]
            for i in range(8 * cfg["bars"] * 1):
                if rng.random() < 0.2:
                    continue
                add(ep, 0.22 * ep_note(hz(seq[i % len(seq)] + 12), beat * 0.6), s + int(i * beat / 2 * SR))
        if cfg["drums"] and k >= (1 if cfg["drums"] == "completo" else 2):
            K, H = kick(), hat(rng)
            for b in range(4 * cfg["bars"]):
                bs = s + int(b * beat * SR)
                if cfg["drums"] == "pulso":
                    add(drums, 0.55 * K, bs)
                elif cfg["drums"] == "suave":
                    if b % 2 == 0:
                        add(drums, 0.5 * K, bs)
                    add(drums, 0.25 * H, bs + int(beat / 2 * SR))
                else:  # completo
                    if b % 2 == 0 or rng.random() < 0.15:
                        add(drums, 0.7 * K, bs)
                    for h in (0, 0.5):
                        add(drums, (0.3 if h else 0.15) * H, bs + int(h * beat * SR))
        t0 += chord_len
        k += 1

    mix = 0.55 * pads + 0.45 * ep + 0.35 * bass + 0.5 * drums
    # arco de intensidad: sigue los actos del storyboard (o rampa del primer tercio)
    mix *= env_fn(n) if env_fn else arco(n, duration, [], [])
    mix /= max(1e-9, np.max(np.abs(mix)))
    # estéreo: leve retardo (Haas) en el canal derecho para dar amplitud
    d = int(0.011 * SR)
    right = np.concatenate([np.zeros(d), mix[:-d]]) * 0.9 + mix * 0.1
    return np.stack([mix, right], axis=1) * 0.8


def write_wav(path: Path, stereo: np.ndarray) -> None:
    pcm = (np.clip(stereo, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("project")
    ap.add_argument("--mood", choices=sorted(MOODS), default="calido")
    ap.add_argument("--bpm", type=float)
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--lufs", type=float, default=-20.0)
    ap.add_argument("--sin-arco", action="store_true", help="cama plana (ignora los actos del storyboard)")
    ap.add_argument("--respiros", default="", help="segundos extra donde la música se retira, separados por coma")
    args = ap.parse_args()

    proj = Path(args.project)
    voz = proj / "voz.json"
    if not voz.exists():
        print(f"Falta {voz}: corre primero scripts/tts.py", file=sys.stderr)
        return 1
    dur = float(json.loads(voz.read_text(encoding="utf-8"))["durationSeconds"]) + 1.5
    actos = [] if args.sin_arco else actos_de(proj)
    respiros = [float(x) for x in args.respiros.split(",") if x.strip()]
    stereo = render(dur, args.mood, args.bpm, args.seed, lambda n: arco(n, dur, actos, respiros))
    out = proj / "musica.mp3"
    with tempfile.TemporaryDirectory() as td:
        raw = Path(td) / "raw.wav"
        write_wav(raw, stereo)
        af = (f"highpass=f=40,lowpass=f=4500,"
              f"afade=t=out:st={dur - 1.5:.2f}:d=1.5,"
              f"loudnorm=I={args.lufs}:TP=-2:LRA=11")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", af,
                        "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
    print(f"{out}  ({dur:.1f} s, ánimo {args.mood}, {args.bpm or MOODS[args.mood]['bpm']} BPM, "
          f"arco: {len(actos)} actos {[round(a, 1) for a in actos]}, respiros extra {respiros})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
