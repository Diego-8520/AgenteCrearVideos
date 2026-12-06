"""Muestras de variantes visuales + juez Gemini en un solo comando (director de arte, paso Look).

Si el proyecto ya tiene storyboard.json, toma 2 cuadros de él (una escena con personaje y otra sin).
Si aún no (lo normal: el look se decide antes del storyboard), arma un mini storyboard de muestra con
el gancho de guion.txt, el protagonista descrito en look.md (línea "Protagonista: color · accessory ·
outfit · hold") y la locación (línea "Locación: receta · pared · piso"), así las muestras existen desde el guion.

Uso:
  python scripts/muestras_estilo.py projects/X --brand <slug> [--estilos marca-cabezon,marca-ui,marca-neon] [--sin-juez]
Salida: out/muestras/<estilo>-<n>.png, out/muestras-estilos.jpg y el veredicto de juez_visual.py.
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
VARIANTES = ["marca", "marca-ui", "marca-neon", "marca-cabezon", "marca-claro"]


def py(*args: str) -> subprocess.CompletedProcess:
    return subprocess.run([sys.executable, *args], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", env=ENV)


def estilo_anterior(proj: Path) -> str | None:
    prev = sorted(p for p in (ROOT / "projects").glob("2*/storyboard.json") if p.parent.name < proj.name)
    return json.loads(prev[-1].read_text(encoding="utf-8")).get("meta", {}).get("style", "marca") if prev else None


def protagonista(proj: Path) -> dict:
    ch = {"id": "p", "x": 0.5, "y": 0.8, "scale": 1.1, "poses": [{"at": 0, "pose": "talk", "face": "happy", "facing": "front"}]}
    look = proj / "look.md"
    if look.exists():
        m = re.search(r"Protagonista:\s*(.+)", look.read_text(encoding="utf-8"))
        if m:
            partes = [x.strip() for x in m.group(1).split("·")]
            for k, v in zip(["color", "accessory", "outfit", "hold"], partes):
                if v and v != "-":
                    ch[k] = v
    return ch


def locacion(proj: Path) -> dict:
    """Línea "Locación: receta · pared · piso · piezas" de look.md → campo set (sin línea: room)."""
    look = proj / "look.md"
    m = re.search(r"Locaci[oó]n:\s*(.+)", look.read_text(encoding="utf-8")) if look.exists() else None
    if not m:
        return {"kind": "room"}
    partes = [x.strip() for x in m.group(1).split("·")]
    st: dict = {"preset": partes[0]}
    if len(partes) > 1 and partes[1] not in ("", "-"):
        st["wall"] = partes[1]
    if len(partes) > 2 and partes[2] not in ("", "-"):
        st["floor"] = partes[2]
    return st


def mini_storyboard(proj: Path, dest: Path) -> list[float]:
    guion = proj / "guion.txt"
    gancho = "Gancho del video"
    if guion.exists():
        lineas = [ln.strip() for ln in guion.read_text(encoding="utf-8").splitlines() if ln.strip() and not ln.startswith("#")]
        gancho = lineas[0] if lineas else gancho
    st = locacion(proj)
    ch = protagonista(proj)
    if st.get("preset"):
        ch["x"] = 1.0  # centro de una locación de 2 anchos
    sb = {
        "meta": {"title": "muestras", "slug": f"{proj.name}-muestras", "durationSeconds": 6, "style": "marca"},
        "audio": {},
        "captions": {"style": "none"},
        "scenes": [
            {"id": "m1", "start": 0, "end": 3, "template": "hook", "props": {"text": gancho}},
            {"id": "m2", "start": 3, "end": 6, "template": "character", "props": {}, "set": st, "characters": [ch],
             "shots": [{"at": 0, "type": "americano", "subject": "p"}]},
        ],
    }
    dest.mkdir(parents=True, exist_ok=True)
    (dest / "storyboard.json").write_text(json.dumps(sb, ensure_ascii=False, indent=1), encoding="utf-8")
    return [2.0, 4.5]


def tiempos(sb: dict) -> list[float]:
    sc = sb["scenes"]
    con = next((s for s in sc if s["template"] == "character"), None)
    sin = next((s for s in sc if s["template"] not in ("character", "code", "cta", "title-card")), None)
    return [round((s["start"] + s["end"]) / 2, 2) for s in (con, sin) if s]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--brand", required=True)
    ap.add_argument("--estilos", help="lista separada por comas; por defecto 3 variantes distintas a la del video anterior")
    ap.add_argument("--sin-juez", action="store_true")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    out = proj / "out" / "muestras"
    out.mkdir(parents=True, exist_ok=True)

    if a.estilos:
        estilos = [e.strip() for e in a.estilos.split(",") if e.strip()]
    else:
        prev = estilo_anterior(proj)
        estilos = [v for v in ["marca-cabezon", "marca-ui", "marca-neon", "marca", "marca-claro"] if v != prev][:3]

    if (proj / "storyboard.json").exists():
        fuente, ts = proj, tiempos(json.loads((proj / "storyboard.json").read_text(encoding="utf-8")))
    else:
        fuente = out / "_storyboard"
        ts = mini_storyboard(proj, fuente)

    pngs = []
    for e in estilos:
        for i, t in enumerate(ts):
            png = out / f"{e}-{i + 1}.png"
            r = py("scripts/build_project.py", str(fuente), "--brand", a.brand, "--style", e, "--still", str(t), "--out", str(png.relative_to(fuente) if png.is_relative_to(fuente) else os.path.relpath(png, fuente)))
            if r.returncode != 0 or not png.exists():
                print(f"FALLO {e} t={t}: {r.stderr[-400:] or r.stdout[-400:]}")
                continue
            pngs.append(png)
    if not pngs:
        sys.exit("No se generó ninguna muestra.")

    hoja = proj / "out" / "muestras-estilos.jpg"
    ins = sum((["-i", str(p)] for p in pngs), [])
    fc = "".join(f"[{i}:v]scale=216:384[v{i}];" for i in range(len(pngs))) + "".join(f"[v{i}]" for i in range(len(pngs))) + f"hstack=inputs={len(pngs)}"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, str(hoja)], check=True)
    orden = ", ".join(f"{p.stem}" for p in pngs)
    print(f"muestras → {hoja.relative_to(ROOT).as_posix()} (de izquierda a derecha: {orden})")

    if not a.sin_juez:
        r = py("scripts/juez_visual.py", str(proj.relative_to(ROOT)), "--brand", a.brand, "--imagen", "out/muestras-estilos.jpg")
        print(r.stdout.strip() or r.stderr[-800:])


if __name__ == "__main__":
    main()
