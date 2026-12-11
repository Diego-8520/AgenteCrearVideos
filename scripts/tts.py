"""Voz en off + subtítulos palabra a palabra.

Uso:
  python scripts/tts.py <guion.txt> <carpeta_salida> [--brand <slug>] [--voice es-CO-GonzaloNeural] [--rate +8%] [--pitch +0Hz]

Salida en <carpeta_salida>:
  voz.mp3        audio de la voz
  captions.json  lista de Caption (@remotion/captions): text, startMs, endMs, timestampMs, confidence
  voz.json       {"durationSeconds", "voice", "rate", "words"}

Motor: edge-tts (gratis). La voz por defecto sale del brand pack (brand.voice.tts).
Para cambiar a otra voz/motor (ElevenLabs, voz clonada) basta con producir los
mismos tres archivos: el resto del pipeline no cambia.

Notas del guion (de knowledge/guiones-formulas.md):
- Números en letras, frases cortas, sin paréntesis ni emojis.
- Las líneas que empiezan por '#' se ignoran (notas del guionista).
- [pausa] inserta un silencio de --pause segundos.

Ritmo: se sintetiza frase por frase y se recortan los silencios de edge-tts
(~0,9 s entre frases) a un hueco fijo (--gap, 0,12 s por defecto), porque las
referencias virales casi no tienen silencios. Luego se normaliza a -14 LUFS.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import edge_tts
import numpy as np

ROOT = Path(__file__).resolve().parent.parent


def load_brand_voice(slug: str | None) -> dict:
    if not slug:
        return {}
    p = ROOT / "brands" / slug / "brand.json"
    if not p.exists():
        sys.exit(f"No existe el brand pack: {p}")
    brand = json.loads(p.read_text(encoding="utf-8"))
    return (brand.get("voice") or {}).get("tts") or {}


MINUS = "a-záéíóúüñ"


def limpiar_tts(t: str) -> str:
    """Puntuación limpia para la voz (directiva 2026-12-06): nada que corte la frase por la mitad.

    - "…"/"..." o "?" seguidos de minúscula están a mitad de frase: pasan a coma (y se quita el "¿").
    - ":" y ";" pasan a coma; comillas y paréntesis se quitan.
    Los signos al final de la frase (antes de mayúscula o del fin) se conservan.
    """
    t = re.sub(r"\s*(…|\.\.\.)\s+(?=[" + MINUS + "])", ", ", t)
    t = re.sub(r"¿([^?¿]*)\?\s+(?=[" + MINUS + "])", r"\1, ", t)
    t = re.sub(r"\s*[:;]\s*", ", ", t)
    t = re.sub(r"[«»\"“”()\[\]]", "", t.replace("<PAUSA>", "\x00")).replace("\x00", "<PAUSA>")
    return re.sub(r",\s*,", ",", t)


def clean_script(text: str) -> str:
    lines = [l.strip() for l in text.splitlines() if l.strip() and not l.strip().startswith("#")]
    t = " ".join(lines)
    t = t.replace("[pausa]", " <PAUSA> ")
    t = re.sub(r"\*([^*]+)\*", r"\1", t)  # el énfasis *x* es solo visual
    return limpiar_tts(re.sub(r"\s+", " ", t).strip())


KEY_MARK = "⁣"  # separador invisible: marca palabra clave para los subtítulos (engine/src/captions)


def norm(w: str) -> str:
    return re.sub(r"[^\wáéíóúüñ]", "", w.lower())


def emphasis_flags(raw: str) -> list[tuple[str, bool]]:
    """Palabras del guion en orden, con True si estaban dentro de *énfasis*."""
    lines = [l for l in raw.splitlines() if l.strip() and not l.strip().startswith("#")]
    t = " ".join(lines).replace("[pausa]", " ")
    out: list[tuple[str, bool]] = []
    for i, chunk in enumerate(re.split(r"\*", t)):
        for w in chunk.split():
            if norm(w):
                out.append((norm(w), i % 2 == 1))
    return out


def mark_keywords(words: list[dict], flags: list[tuple[str, bool]]) -> None:
    j = 0
    for w in words:
        n = norm(w["text"])
        for k in range(j, min(j + 6, len(flags))):
            if flags[k][0] == n:
                w["key"] = flags[k][1]
                j = k + 1
                break


def probe_duration(mp3: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(mp3)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


SR = 24000
# compresión suave de locución: iguala volumen entre frases y deja margen para -14 LUFS
COMP = "aformat=channel_layouts=stereo,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2"
# "viral": voz de narrador de shorts — sin graves turbios, más presencia y brillo, compresión más firme
FX = {
    "natural": COMP,
    "viral": ("aformat=channel_layouts=stereo,highpass=f=85,equalizer=f=260:t=o:w=1:g=-2.5,"
              "equalizer=f=3200:t=o:w=1.3:g=3.5,highshelf=f=9000:g=2.5,"
              "acompressor=threshold=-24dB:ratio=4:attack=3:release=60:makeup=3"),
}


def split_sentences(text: str) -> list[tuple[str, bool]]:
    """Devuelve [(frase, pausa_larga_después)]."""
    out: list[tuple[str, bool]] = []
    for block in text.split("<PAUSA>"):
        # solo se corta antes de mayúscula, número o signo de apertura: nunca a mitad de frase
        parts = [p.strip() for p in re.split(r"(?<=[.!?…])\s+(?=[A-ZÁÉÍÓÚÑ0-9¿¡])", block.strip()) if p.strip()]
        for i, p in enumerate(parts):
            out.append((p, False))
        if out:
            out[-1] = (out[-1][0], True)
    if out:
        out[-1] = (out[-1][0], False)
    return out


# Detrás de un proxy HTTPS (p. ej. sesiones en la nube): aiohttp no lo usa solo, y el proxy
# re-firma TLS con su propia CA (SSL_CERT_FILE), que edge-tts no carga (usa solo certifi).
_PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or None
if os.environ.get("SSL_CERT_FILE") and Path(os.environ["SSL_CERT_FILE"]).is_file():
    import edge_tts.communicate as _etc
    _etc.SSL_CTX.load_verify_locations(cafile=os.environ["SSL_CERT_FILE"])


async def synth_one(text: str, voice: str, rate: str, pitch: str) -> tuple[bytes, list[dict]]:
    com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary", proxy=_PROXY)
    audio = bytearray()
    words: list[dict] = []
    async for chunk in com.stream():
        if chunk["type"] == "audio":
            audio.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start = chunk["offset"] / 10_000  # 100 ns → ms
            words.append({"text": chunk["text"], "startMs": start, "endMs": start + chunk["duration"] / 10_000})
    return bytes(audio), words


def decode_mp3(data: bytes) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], input=data, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def tighten(pcm: np.ndarray, ws: list[dict], max_gap: float) -> tuple[np.ndarray, list[dict]]:
    """Acorta los silencios internos de una frase (comas) a max_gap s, moviendo los tiempos de palabra."""
    if max_gap <= 0 or len(ws) < 2:
        return pcm, ws
    parts, out, shift, cur = [], [dict(ws[0])], 0.0, 0
    for prev, w in zip(ws, ws[1:]):
        gap = w["startMs"] - prev["endMs"]
        cut = gap - max_gap * 1000
        if cut > 0:
            a = int((prev["endMs"] + max_gap * 500) * SR / 1000)
            b = int((w["startMs"] - max_gap * 500) * SR / 1000)
            parts.append(pcm[cur:a])
            cur = b
            shift += (b - a) / SR * 1000
        out.append({**w, "startMs": w["startMs"] - shift, "endMs": w["endMs"] - shift})
    parts.append(pcm[cur:])
    return np.concatenate(parts), out


async def synth(text: str, voice: str, rate: str, pitch: str, mp3: Path, gap: float, pause: float, tight: float = 0.0, fx: str = "natural") -> list[dict]:
    pcm_parts: list[np.ndarray] = []
    words: list[dict] = []
    cursor = 0.0  # ms
    for sent, long_pause in split_sentences(text):
        data, ws = await synth_one(sent, voice, rate, pitch)
        if not ws:
            continue
        pcm = decode_mp3(data)
        pcm, ws = tighten(pcm, ws, tight)
        a = max(0.0, ws[0]["startMs"] - 30)
        b = min(len(pcm) / SR * 1000, ws[-1]["endMs"] + 110)
        pcm_parts.append(pcm[int(a * SR / 1000) : int(b * SR / 1000)])
        for w in ws:
            words.append({"text": w["text"], "startMs": round(cursor + w["startMs"] - a), "endMs": round(cursor + w["endMs"] - a)})
        cursor += b - a
        g = pause if long_pause else gap
        pcm_parts.append(np.zeros(int(g * SR), dtype=np.float32))
        cursor += g * 1000
    full = np.concatenate(pcm_parts[:-1] if len(pcm_parts) > 1 else pcm_parts)
    raw = ["-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0"]
    # loudnorm en dos pasadas: medir y aplicar en modo lineal (exacto en clips cortos)
    meas = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *raw, "-af", FX[fx] + ",loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                          input=full.tobytes(), capture_output=True, check=True).stderr.decode("utf-8", "replace")
    m = json.loads(meas[meas.rindex("{") : meas.rindex("}") + 1])
    af = FX[fx] + (f",loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *raw, "-af", af, "-ar", "44100", "-b:a", "192k", str(mp3)], input=full.tobytes(), check=True)
    return words


def to_captions(words: list[dict]) -> list[dict]:
    caps = []
    for i, w in enumerate(words):
        nxt = words[i + 1]["startMs"] if i + 1 < len(words) else w["endMs"]
        caps.append({
            # @remotion/captions usa el espacio inicial para separar palabras al combinar páginas
            "text": (" " if i else "") + w["text"] + (KEY_MARK if w.get("key") else ""),
            "startMs": w["startMs"],
            # rellena huecos cortos entre palabras; no los de fin de frase (los usa el paginador de subtítulos)
            "endMs": nxt if 0 < nxt - w["endMs"] < 200 else w["endMs"],
            "timestampMs": w["startMs"],
            "confidence": None,
        })
    return caps


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("out")
    ap.add_argument("--brand")
    ap.add_argument("--voice")
    ap.add_argument("--rate")
    ap.add_argument("--pitch")
    ap.add_argument("--gap", type=float, default=0.12, help="silencio entre frases (s)")
    ap.add_argument("--pause", type=float, default=0.35, help="silencio para [pausa] (s)")
    ap.add_argument("--tight", type=float, help="silencio máximo dentro de una frase, p. ej. comas (s); 0 = no recortar")
    ap.add_argument("--fx", choices=list(FX), help="cadena de audio: natural | viral")
    a = ap.parse_args()

    cfg = load_brand_voice(a.brand)
    voice = a.voice or cfg.get("voice") or "es-MX-JorgeNeural"
    rate = a.rate or cfg.get("rate") or "+0%"
    pitch = a.pitch or cfg.get("pitch") or "+0Hz"
    tight = a.tight if a.tight is not None else float(cfg.get("tight", 0))
    fx = a.fx or cfg.get("fx") or "natural"

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    raw = Path(a.script).read_text(encoding="utf-8")
    text = clean_script(raw)
    if not text:
        sys.exit("Guion vacío")

    mp3 = out / "voz.mp3"
    words = asyncio.run(synth(text, voice, rate, pitch, mp3, a.gap, a.pause, tight, fx))
    if not words:
        sys.exit("edge-tts no devolvió WordBoundary; revisa la versión de edge-tts")
    mark_keywords(words, emphasis_flags(raw))
    dur = probe_duration(mp3)
    (out / "captions.json").write_text(json.dumps(to_captions(words), ensure_ascii=False, indent=1), encoding="utf-8")
    (out / "voz.json").write_text(json.dumps({"durationSeconds": round(dur, 3), "voice": voice, "rate": rate, "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
    wps = len(words) / dur if dur else 0
    print(json.dumps({"fx": fx, "tight": tight, "voice": voice, "durationSeconds": round(dur, 2), "words": len(words), "words_per_s": round(wps, 2)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
