"""Ancla un storyboard a la voz: tiempos por palabra en vez de segundos a mano.

Uso:
  python scripts/anclar.py projects/X        # lee storyboard.src.json + voz.json → storyboard.json

En storyboard.src.json cada escena lleva "from": "primeras palabras de su frase" (sin tiempos).
Dentro de la escena, popups, poses, items de lista, mensajes de chat, punches de cámara y
typeAt/resultsAt/scanAt/savedAt aceptan "word": "palabra" (+ "offset" opcional en s) en lugar de "at".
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
    # color script global: {"word": "...", "color", "strength"} → at en segundos del video
    gcur = 0
    for g in src.get("grade", []):
        if "word" in g:
            i = 0 if g["word"] in ("^", "") else find(g.pop("word"), gcur)
            g.pop("word", None)
            g["at"] = round(max(0, words[i]["startMs"] / 1000 - 0.08) + g.pop("offset", 0), 2) if i else 0.0
            gcur = i
    auto_sfx = src.pop("autoSfx", True)
    fps = src.get("meta", {}).get("fps", 30)
    sfx_gain = src.pop("sfxGain", 2.0)  # ×2 ≈ +6 dB sobre los volúmenes escritos (tope 1,0)

    for k, sc in enumerate(scenes):
        s0 = starts[k]
        cur = idx[k]
        sc_dur = (starts[k + 1] if k + 1 < len(scenes) else dur) - s0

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
            if "flipWord" in p:  # etiqueta (kind "tag") que se voltea en una palabra
                o = {"word": p.pop("flipWord"), "offset": p.pop("flipOffset", 0)}
                at(o)
                p["flip"] = o["at"]
        if isinstance(sc.get("signature"), dict):
            at(sc["signature"])
        pr = sc.get("props", {})
        if pr.get("shakes"):  # el celular vibra: [{"word": "vibra"}] → [s]
            pr["shakes"] = [(lambda o: (at(o), o["at"])[1])(dict(x)) if isinstance(x, dict) else x for x in pr["shakes"]]
        for key in ("typeAt", "resultsAt", "scanAt", "savedAt"):
            if isinstance(pr.get(key), dict):
                o = pr[key]
                at(o)
                pr[key] = o["at"]
        if isinstance((pr.get("shop") or {}).get("pick"), dict):  # catálogo: talla elegida en una palabra
            at(pr["shop"]["pick"])
        for it in pr.get("items", []) + pr.get("nodes", []):
            if isinstance(it, dict):
                at(it)
        for m in pr.get("messages", []):
            at(m)
            if "untilWord" in m:  # notificación visible hasta una palabra
                o = {"word": m.pop("untilWord")}
                at(o)
                m["until"] = o["at"]
        # celular narrador (mode "face"): caras, boca abajo/arriba y contador anclados a palabras
        for key in ("faces", "down", "counts", "keys", "cam"):  # keys/cam: poses y cámara de la plantilla three
            for o in pr.get(key, []):
                if isinstance(o, dict):
                    at(o)
        if pr.get("glow"):  # destello de pantalla: [{"word": "brillante"}] → [s]
            pr["glow"] = [(lambda o: (at(o), o["at"])[1])(dict(x)) if isinstance(x, dict) else x for x in pr["glow"]]
        # planos (shots), conexiones, rótulos y piezas de objects/set también aceptan "word"
        for lst in (sc.get("shots", []), pr.get("links", []), pr.get("callouts", []), pr.get("items", []), (sc.get("set") or {}).get("items", [])):
            for o in lst:
                if isinstance(o, dict):
                    at(o)
        # efectos de sonido: {"name": "vibracion", "word": "vibra"} → {"src": "audio/sfx/vibracion.wav", "at": …}
        sfx = []
        for s in sc.get("sfx", []):
            at(s)
            if "name" in s:
                s["src"] = f"audio/sfx/{s.pop('name')}.wav"
            sfx.append(s)
        if auto_sfx:  # whoosh en transiciones, pop/golpe en carteles, burbuja en mensajes de chat
            taken = [s.get("at", 0) for s in sfx]
            def add(name: str, t: float, vol: float, tol: float = 0.15) -> None:
                if t < 0 or t > sc_dur:
                    return
                if all(abs(t - x) > tol for x in taken):
                    sfx.append({"src": f"audio/sfx/{name}.wav", "at": round(t, 2), "volume": vol})
                    taken.append(t)
            if k > 0 and sc.get("transitionIn") in ("whip", "slide", "zoom"):
                add("whoosh", 0, 0.3)
            for p in sc.get("popups", []):
                kind = p.get("kind", "chip")
                add("golpe" if kind == "stamp" else "pop", p.get("at", 0), 0.45 if kind == "stamp" else 0.22)
            if pr.get("mode") in ("chat", "face"):
                for m in pr.get("messages", []):
                    add("mensaje", m.get("at", 0), 0.3)
            # cada animación que aparece suena (Diego: "que la mayoría de animaciones coincida con los sonidos")
            tpl = sc.get("template")
            if tpl == "phone" and pr.get("mode") in ("search", "map"):
                q = pr.get("query", "")
                t_type = pr.get("typeAt", 0.3)
                for c in range(0, len(q), 2):  # tecleo: el motor escribe 16 caracteres/s
                    add("tic", t_type + c / 16, 0.3, 0.05)
                t_res = pr.get("resultsAt", t_type + len(q) / 16 + 0.3)
                for i, _ in enumerate(pr.get("results", []) or pr.get("pins", [])):
                    add("pop", t_res + i * 0.18, 0.25, 0.08)
            if tpl == "diagram":  # mismos tiempos que DiagramPro en scenes/diagram.tsx
                nodes = pr.get("nodes", [])
                n = max(1, len(nodes))
                for i, nd in enumerate(nodes):
                    t_n = nd.get("at", 0.15 + i * sc_dur * 0.6 / n) if isinstance(nd, dict) else 0.15 + i * sc_dur * 0.6 / n
                    add("pop", t_n, 0.25, 0.08)
                    if i:
                        add("whoosh", max(0, t_n - 0.35), 0.12, 0.08)
            if tpl == "stat" and 0 < float(pr.get("value", 0)) <= 40:  # contador: un tic por número (easing outExpo)
                v0, v1 = float(pr.get("from", 0)), float(pr.get("value", 0))
                dur_c = pr.get("duration", 30) / fps
                import math
                for n in range(int(v0) + 1, int(v1) + 1):
                    frac = (n - v0) / (v1 - v0)
                    x = 1.0 if frac >= 0.999 else -math.log2(1 - frac) / 10
                    add("tic", min(1.0, x) * dur_c, 0.3, 0.05)
        for s in sfx:  # ganancia global de efectos (Diego: "súbele el volumen a los efectos")
            s["volume"] = min(1.0, round(s.get("volume", 0.6) * sfx_gain, 2))
        if sfx:
            sc["sfx"] = sorted(sfx, key=lambda s: s.get("at", 0))
        cam = sc.get("camera", {})
        if cam.get("punches"):
            cam["punches"] = [(lambda o: (at(o), o["at"])[1])(dict(p)) if isinstance(p, dict) else p for p in cam["punches"]]
        # anclaje genérico: cualquier objeto restante con "word" → "at" y "untilWord" → "until"
        # (piezas de set/objects, planos internos, paradas de `route`, popups con salida…)
        def walk(o) -> None:
            if isinstance(o, dict):
                if "untilWord" in o:
                    tmp = {"word": o.pop("untilWord"), "offset": o.pop("untilOffset", 0)}
                    at(tmp)
                    o["until"] = tmp["at"]
                if "word" in o:
                    at(o)
                for v in o.values():
                    walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
        walk({k2: v for k2, v in sc.items() if k2 not in ("from",)})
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
