"""Biblioteca de efectos de sonido procedurales (sin IA, sin descargas, sin licencias).

Genera engine/public/audio/sfx/<nombre>.wav. En el storyboard se usan por nombre:
  "sfx": [{"name": "vibracion", "word": "vibra"}]      (anclar.py los convierte en src + at)
y anclar.py añade solos whoosh en transiciones y pop/golpe en los carteles (ver knowledge/sonido-efectos.md).

Uso:
  python scripts/sfx.py            # (re)genera toda la biblioteca
  python scripts/sfx.py --list     # lista los nombres
"""
from __future__ import annotations

import argparse
import sys
import wave
from pathlib import Path

import numpy as np

SR = 44100
OUT = Path(__file__).resolve().parent.parent / "engine" / "public" / "audio" / "sfx"
rng = np.random.default_rng(11)


def T(d: float) -> np.ndarray:
    return np.arange(int(d * SR)) / SR


def env(t: np.ndarray, a: float, decay: float) -> np.ndarray:
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * decay)


def lp(x: np.ndarray, fc: float) -> np.ndarray:
    """Pasa-bajos de un polo (suficiente para suavizar ruido)."""
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def bell(f: float, d: float, decay: float = 6.0) -> np.ndarray:
    t = T(d)
    parts = ((1, 1.0), (2.0, 0.5), (3.01, 0.25), (4.2, 0.12), (5.4, 0.06))
    return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * decay * (1 + h * 0.4)) for h, a in parts) * env(t, 0.002, 0)


def at(total: float, *pieces: tuple[float, np.ndarray]) -> np.ndarray:
    out = np.zeros(int(total * SR))
    for t0, sig in pieces:
        s = int(t0 * SR)
        e = min(len(out), s + len(sig))
        out[s:e] += sig[: e - s]
    return out


def notificacion() -> np.ndarray:  # "ding-ding" de app
    return at(0.9, (0, bell(1318.5, 0.7)), (0.11, 0.9 * bell(1760, 0.75)))


def mensaje() -> np.ndarray:  # burbuja de chat ("bloop")
    t = T(0.18)
    f = 520 + 900 * (t / t[-1]) ** 0.6
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(t, 0.005, 22)


def vibracion() -> np.ndarray:  # celular vibrando sobre una mesa: 2 pulsos
    t = T(1.05)
    buzz = np.sign(np.sin(2 * np.pi * 155 * t)) * 0.5 + np.sin(2 * np.pi * 310 * t) * 0.3
    buzz += 0.25 * lp(rng.standard_normal(len(t)), 1800)  # traqueteo contra la madera
    gate = ((t % 0.55) < 0.38).astype(float)
    gate = np.convolve(gate, np.ones(220) / 220, "same")  # bordes suaves
    return lp(buzz, 1400) * gate


def llamada() -> np.ndarray:  # tono de llamada tipo marimba, 2 frases
    notes = [(0.0, 76), (0.12, 79), (0.24, 84), (0.36, 79)]
    pcs = []
    for rep in (0, 0.75):
        for t0, m in notes:
            f = 440 * 2 ** ((m - 69) / 12)
            t = T(0.4)
            sig = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 40)) * env(t, 0.002, 11)
            pcs.append((rep + t0, sig))
    return at(1.5, *pcs)


def puerta() -> np.ndarray:  # pestillo + chirrido corto + campanita de tienda
    t = T(0.05)
    click = rng.standard_normal(len(t)) * np.exp(-t * 160)
    tc = T(0.45)
    fc = 380 + 160 * np.sin(2 * np.pi * 2.2 * tc)
    creak = np.sign(np.sin(2 * np.pi * np.cumsum(fc) / SR)) * env(tc, 0.05, 5) * 0.18
    creak = lp(creak, 2200)
    bells = [(0.25 + i * 0.07, 0.6 * bell(f, 0.9, 5)) for i, f in enumerate((2093, 2637, 2349, 2794))]
    return at(1.4, (0, click), (0.04, creak), *bells)


def campanita() -> np.ndarray:  # campanita de puerta sola
    return at(1.2, *[(i * 0.08, 0.7 * bell(f, 1.0, 4.5)) for i, f in enumerate((2093, 2637, 2349))])


def whoosh() -> np.ndarray:  # transición
    t = T(0.42)
    n = rng.standard_normal(len(t))
    sweep = np.empty_like(n)
    acc = 0.0
    for i, v in enumerate(n):  # pasa-bajos que se abre y se cierra
        fc = 300 + 3500 * np.sin(np.pi * i / len(n)) ** 2
        a = np.exp(-2 * np.pi * fc / SR)
        acc = (1 - a) * v + a * acc
        sweep[i] = acc
    return sweep * np.sin(np.pi * t / t[-1]) ** 1.5


def pop() -> np.ndarray:  # aparece un cartel
    t = T(0.09)
    f = 900 - 400 * t / t[-1]
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(t, 0.002, 45)


def golpe() -> np.ndarray:  # sello / stamp
    t = T(0.3)
    f = 50 + 110 * np.exp(-t * 35)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14)
    snap = lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 60) * 0.6
    return body + snap


def tijeras() -> np.ndarray:  # dos cortes de tijera
    def snip() -> np.ndarray:
        t = T(0.07)
        x = rng.standard_normal(len(t)) * np.exp(-t * 90)
        return x - np.concatenate([[0], x[:-1]]) * 0.9 + 0.5 * np.sin(2 * np.pi * 4200 * t) * np.exp(-t * 70)
    return at(0.45, (0, snip()), (0.2, snip()))


def maquina() -> np.ndarray:  # máquina de cortar pelo
    t = T(1.6)
    x = sum(a * np.sin(2 * np.pi * 120 * h * t) for h, a in ((1, 1), (2, 0.6), (3, 0.4), (5, 0.2), (7, 0.1)))
    x += 0.15 * lp(rng.standard_normal(len(t)), 3000)
    x *= 1 + 0.1 * np.sin(2 * np.pi * 7 * t)
    return lp(x, 2500) * np.minimum(1, t / 0.08) * np.minimum(1, (t[-1] - t) / 0.15)


def error() -> np.ndarray:  # algo salió mal (dos tonos que bajan)
    t = T(0.3)
    sq = lambda f: lp(np.sign(np.sin(2 * np.pi * f * t)), 1500) * env(t, 0.005, 9)
    return at(0.65, (0, sq(392)), (0.17, sq(311)))


def exito() -> np.ndarray:  # confirmado (arpegio que sube)
    return at(1.1, *[(i * 0.08, bell(f, 0.8, 7)) for i, f in enumerate((1046.5, 1318.5, 1568, 2093))])


def tic() -> np.ndarray:  # tecla / clic suave
    t = T(0.03)
    return lp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 200)


def reja() -> np.ndarray:  # reja metálica enrollable bajando: traqueteo de láminas + golpe al final
    t = T(1.3)
    rat = lp(rng.standard_normal(len(t)), 2500) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * t)))
    rat *= np.minimum(1, t / 0.05) * np.where(t < 1.05, 1, 0)
    t2 = T(0.25)
    hit = lp(rng.standard_normal(len(t2)), 900) * np.exp(-t2 * 18) * 1.6
    return at(1.4, (0, rat * 0.6), (1.05, hit))


def parrilla() -> np.ndarray:  # chisporroteo de carne en la parrilla (1,8 s)
    t = T(1.8)
    n = rng.standard_normal(len(t))
    x = n - lp(n, 3000)
    crack = (rng.random(len(t)) > 0.9993) * rng.standard_normal(len(t)) * 6
    x = x * 0.5 + lp(crack, 5000)
    return x * np.minimum(1, t / 0.15) * np.minimum(1, (t[-1] - t) / 0.3) * (0.8 + 0.2 * np.sin(2 * np.pi * 1.3 * t))


SFX = {f.__name__: f for f in (notificacion, mensaje, vibracion, llamada, puerta, campanita, whoosh, pop, golpe,
                                tijeras, maquina, error, exito, tic, reja, parrilla)}


def write(name: str, x: np.ndarray) -> Path:
    # mismo RMS para todos (−20 dB) y pico ≤ −3 dBFS: así los volúmenes del storyboard son comparables
    # (normalizar solo por pico dejaba la vibración 10 dB más fuerte que la campanita y saturaba la mezcla)
    x = x * (0.1 / max(1e-9, np.sqrt(np.mean(x ** 2))))
    x = x * min(1.0, 0.7 / max(1e-9, np.max(np.abs(x))))
    fade = min(len(x), int(0.01 * SR))
    x[-fade:] *= np.linspace(1, 0, fade)
    OUT.mkdir(parents=True, exist_ok=True)
    p = OUT / f"{name}.wav"
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
    return p


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    if a.list:
        print(" ".join(SFX))
        return 0
    for name, fn in SFX.items():
        p = write(name, fn())
        print(f"{p.name:18s} {p.stat().st_size / 1024:6.0f} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
