"""Ancla un storyboard a la voz: tiempos por palabra en vez de segundos a mano.

Uso:
  python scripts/anclar.py projects/X        # lee storyboard.src.json + voz.json → storyboard.json

En storyboard.src.json cada escena lleva "from": "primeras palabras de su frase" (sin tiempos).
Dentro de la escena, popups, poses, items de lista, mensajes de chat, punches de cámara y
typeAt/resultsAt aceptan "word": "palabra" (+ "offset" opcional en s) en lugar de "at".
Efectos: "sfx": [{"name": "vibracion", "word": "vibra"}] → audio/sfx/vibracion.wav (scripts/sfx.py);
además añade solos whoosh en transiciones, pop/golpe en carteles y burbuja en chats ("autoSfx": false los apaga).
Si cambias guion o voz, vuelve a correr tts.py y este script: todo se re-temporiza solo.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path


def norm(s: str) -> str:
    return re.sub(r"[^\wáéíóúüñ]", "", s.lower())


def main() -> None:
    proj = Path(sys.argv[1])
    src = json.loads((proj / "storyboard.src.json").read_text(encoding="utf-8"))
    voz = json.loads((proj / "voz.json").read_text(encoding="utf-8"))
    words = voz["words"]
    toks = [norm(w["text"]) for w in words]

    def find(phrase: str, after: int) -> int:
        q = [norm(x) for x in phrase.split() if norm(x)]
        for i in range(after, len(toks) - len(q) + 1):
            if toks[i : i + len(q)] == q:
                return i
        sys.exit(f"No encuentro «{phrase}» después de la palabra {after}")

    scenes = src["scenes"]
    cursor = 0
    idx = []
    for sc in scenes:
        if sc.get("from") in (None, "", "^"):
            idx.append(0)
            continue
        i = find(sc["from"], cursor)
        idx.append(i)
        cursor = i + 1
    starts = [0.0 if i == 0 and k == 0 else round(max(0, words[i]["startMs"] / 1000 - 0.08), 2) for k, i in enumerate(idx)]
    dur = round(voz["durationSeconds"] + 0.6, 2)
    auto_sfx = src.pop("autoSfx", True)
    sfx_gain = src.pop("sfxGain", 2.0)  # ×2 ≈ +6 dB sobre los volúmenes escritos (tope 1,0)

    for k, sc in enumerate(scenes):
        s0 = starts[k]
        cur = idx[k]

        def at(obj: dict, key: str = "at") -> None:
            nonlocal cur
            if "word" in obj:
                i = find(obj.pop("word"), cur)
                obj[key] = round(max(0, words[i]["startMs"] / 1000 - s0 + obj.pop("offset", 0)), 2)

        for c in sc.get("characters", []):
            for p in c.get("poses", []):
                at(p)
            if c.get("say"):
                at(c["say"])
        for p in sc.get("popups", []):
            at(p)
        pr = sc.get("props", {})
        for key in ("typeAt", "resultsAt"):
            if isinstance(pr.get(key), dict):
                o = pr[key]
                at(o)
                pr[key] = o["at"]
        for it in pr.get("items", []):
            if isinstance(it, dict):
                at(it)
        for m in pr.get("messages", []):
            at(m)
        # efectos de sonido: {"name": "vibracion", "word": "vibra"} → {"src": "audio/sfx/vibracion.wav", "at": …}
        sfx = []
        for s in sc.get("sfx", []):
            at(s)
            if "name" in s:
                s["src"] = f"audio/sfx/{s.pop('name')}.wav"
            sfx.append(s)
        if auto_sfx:  # whoosh en transiciones, pop/golpe en carteles, burbuja en mensajes de chat
            taken = [s.get("at", 0) for s in sfx]
            def add(name: str, t: float, vol: float) -> None:
                if all(abs(t - x) > 0.15 for x in taken):
                    sfx.append({"src": f"audio/sfx/{name}.wav", "at": round(t, 2), "volume": vol})
                    taken.append(t)
            if k > 0 and sc.get("transitionIn") in ("whip", "slide", "zoom"):
                add("whoosh", 0, 0.3)
            for p in sc.get("popups", []):
                kind = p.get("kind", "chip")
                add("golpe" if kind == "stamp" else "pop", p.get("at", 0), 0.45 if kind == "stamp" else 0.22)
            if pr.get("mode") == "chat":
                for m in pr.get("messages", []):
                    add("mensaje", m.get("at", 0), 0.3)
        for s in sfx:  # ganancia global de efectos (Diego: "súbele el volumen a los efectos")
            s["volume"] = min(1.0, round(s.get("volume", 0.6) * sfx_gain, 2))
        if sfx:
            sc["sfx"] = sorted(sfx, key=lambda s: s.get("at", 0))
        cam = sc.get("camera", {})
        if cam.get("punches"):
            cam["punches"] = [(lambda o: (at(o), o["at"])[1])(dict(p)) if isinstance(p, dict) else p for p in cam["punches"]]
        sc.pop("from", None)
        sc["start"] = s0
        sc["end"] = starts[k + 1] if k + 1 < len(scenes) else dur
        sc.setdefault("id", f"s{k + 1}")

    src["meta"]["durationSeconds"] = dur
    src["scenes"] = [{"id": s.pop("id"), "start": s.pop("start"), "end": s.pop("end"), **s} for s in scenes]
    (proj / "storyboard.json").write_text(json.dumps(src, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(scenes)} escenas · {dur} s → {proj / 'storyboard.json'}")


if __name__ == "__main__":
    main()
