"""Catálogo visual de locaciones (recetas de engine/src/sets/presets.ts) + juez visual, en un comando.

Arma un storyboard temporal (projects/_catalogo/) con una escena por receta: plano general y, si la
receta tiene piezas, un detalle de su pieza principal. Renderiza un borrador (un solo bundle), extrae
los cuadros y los junta en una hoja de contacto. Sirve para revisar piezas nuevas y para que el
director de arte elija locación.

Uso:  python scripts/catalogo_sets.py --brand <slug> [--presets barberia,cafeteria] [--sin-juez]
Salida: projects/_catalogo/out/catalogo-sets.jpg (+ veredicto de juez_visual.py)
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENV = dict(os.environ, PYTHONIOENCODING="utf-8")
PRESETS_TS = ROOT / "engine" / "src" / "sets" / "presets.ts"
SEG = 2.0  # segundos por receta


def recetas() -> dict[str, str | None]:
    """{receta: pieza protagonista (`hero` de la receta; si no, la primera sin `y`) | None}"""
    out: dict[str, str | None] = {}
    for m in re.finditer(r'^\s*"([a-z0-9-]+)":\s*(.*)$', PRESETS_TS.read_text(encoding="utf-8"), re.M):
        nombre, resto = m.group(1), m.group(2)
        if not (resto.startswith("{") or resto.startswith("fachada(")):
            continue
        hero = re.search(r'hero:\s*"([a-z0-9-]+)"', resto)
        if hero:
            out[nombre] = hero.group(1)
            continue
        piezas = re.findall(r'i\("([a-z0-9-]+)",\s*-?[\d.]+(\s*,\s*\{[^}]*\})?\)', resto)
        sin_y = [p for p, extra in piezas if "y:" not in extra and "frente" not in extra]
        out[nombre] = (sin_y or [p for p, _ in piezas] or [None])[0]
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--brand", required=True)
    ap.add_argument("--presets", help="lista separada por comas (por defecto todas)")
    ap.add_argument("--sin-juez", action="store_true")
    a = ap.parse_args()
    todas = recetas()
    elegidas = [p.strip() for p in a.presets.split(",")] if a.presets else list(todas)
    faltan = [p for p in elegidas if p not in todas]
    if faltan:
        sys.exit(f"recetas desconocidas: {faltan}")

    proj = ROOT / "projects" / "_catalogo"
    (proj / "out").mkdir(parents=True, exist_ok=True)
    scenes, tiempos = [], []
    for i, p in enumerate(elegidas):
        t0 = i * SEG
        shots = [{"at": 0, "type": "general"}]
        if todas[p]:
            shots.append({"at": SEG / 2, "type": "detalle", "subject": todas[p]})
        scenes.append({"id": p, "start": t0, "end": t0 + SEG, "template": "objects", "set": {"preset": p},
                       "camera": {"move": "static", "amount": 0}, "props": {}, "shots": shots, "overlay": {"text": p, "position": "bottom"}})
        tiempos.append((p, [t0 + SEG * 0.3] + ([t0 + SEG * 0.8] if todas[p] else [])))
    sb = {"meta": {"title": "catalogo", "slug": "catalogo-sets", "durationSeconds": len(elegidas) * SEG, "style": "marca"},
          "audio": {}, "captions": {"style": "none"}, "watermark": False, "scenes": scenes}
    (proj / "storyboard.json").write_text(json.dumps(sb, ensure_ascii=False, indent=1), encoding="utf-8")

    r = subprocess.run([sys.executable, "scripts/build_project.py", str(proj), "--brand", a.brand, "--draft", "--out", "catalogo.mp4"],
                       cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", env=ENV)
    video = proj / "out" / "catalogo.mp4"
    if r.returncode != 0 or not video.exists():
        sys.exit(f"falló el render:\n{(r.stderr or r.stdout)[-1500:]}")

    from PIL import Image  # noqa: PLC0415

    cuadros = []
    for p, ts in tiempos:
        for k, t in enumerate(ts):
            png = proj / "out" / f"{p}-{k}.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1", str(png)], check=True)
            cuadros.append(png)
    w, h = 216, 384
    cols = 8
    filas = (len(cuadros) + cols - 1) // cols
    hoja = Image.new("RGB", (cols * w, filas * h), "black")
    for i, png in enumerate(cuadros):
        hoja.paste(Image.open(png).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    salida = proj / "out" / "catalogo-sets.jpg"
    hoja.save(salida, quality=88)
    print(f"catálogo → {salida.relative_to(ROOT).as_posix()} ({len(elegidas)} recetas, {len(cuadros)} cuadros; orden: {', '.join(elegidas)})")

    if not a.sin_juez:
        j = subprocess.run([sys.executable, "scripts/juez_visual.py", str(proj.relative_to(ROOT)), "--brand", a.brand, "--imagen", "out/catalogo-sets.jpg"],
                           cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", env=ENV)
        print(j.stdout.strip() or j.stderr[-800:])


if __name__ == "__main__":
    main()
