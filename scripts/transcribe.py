"""Transcribe un audio con faster-whisper y produce captions.json palabra a palabra.

Uso:
  python scripts/transcribe.py <audio> <carpeta_salida> [--model small] [--lang es] [--script guion.txt]

Para cuando la voz no viene de tts.py (voz grabada, ElevenLabs, voz clonada):
genera los mismos archivos que tts.py (captions.json + voz.json), así el resto del
pipeline no cambia. Con --script, corrige la ortografía de las palabras usando el
guion (whisper a veces escribe mal nombres propios o números).
Nota: en Python 3.14 PyAV 19 falla con faster-whisper; por eso se decodifica con ffmpeg.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel


def decode(path: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def align_to_script(words: list[dict], script: str) -> list[dict]:
    """Sustituye el texto reconocido por el del guion cuando la alineación es clara."""
    ref = re.findall(r"[\wÁÉÍÓÚÜÑáéíóúüñ'’¿?¡!.,]+", re.sub(r"^#.*$", "", script, flags=re.M))
    norm = lambda s: re.sub(r"[^\wáéíóúüñ]", "", s.lower())
    sm = difflib.SequenceMatcher(a=[norm(w["text"]) for w in words], b=[norm(r) for r in ref], autojunk=False)
    out = [dict(w) for w in words]
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag in ("equal", "replace") and (i2 - i1) == (j2 - j1):
            for k in range(i2 - i1):
                out[i1 + k]["text"] = ref[j1 + k]
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("out")
    ap.add_argument("--model", default="small")
    ap.add_argument("--lang", default="es")
    ap.add_argument("--script")
    a = ap.parse_args()

    audio = Path(a.audio)
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    pcm = decode(audio)
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(pcm, language=a.lang, word_timestamps=True, vad_filter=True)
    words = [{"text": w.word.strip(), "startMs": round(w.start * 1000), "endMs": round(w.end * 1000), "p": round(w.probability, 3)} for s in segs for w in (s.words or []) if w.word.strip()]
    if a.script:
        words = align_to_script(words, Path(a.script).read_text(encoding="utf-8"))
    caps = [{"text": (" " if i else "") + w["text"], "startMs": w["startMs"], "endMs": w["endMs"], "timestampMs": w["startMs"], "confidence": w.get("p")} for i, w in enumerate(words)]
    dur = len(pcm) / 16000
    (out / "captions.json").write_text(json.dumps(caps, ensure_ascii=False, indent=1), encoding="utf-8")
    (out / "voz.json").write_text(json.dumps({"durationSeconds": round(dur, 3), "voice": f"whisper:{audio.name}", "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"durationSeconds": round(dur, 2), "words": len(words), "words_per_s": round(len(words) / dur, 2) if dur else 0}))


if __name__ == "__main__":
    main()
