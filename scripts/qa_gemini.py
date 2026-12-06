"""Revisión visual del render con Gemini (Antigravity CLI `agy`, incluido en Google AI Plus).

Ahorra tokens de Claude: Gemini mira las imágenes y devuelve solo un informe de texto.
Claude abre una imagen únicamente si el informe marca un problema.

Uso (después de qa_frames.py):
  python scripts/qa_gemini.py projects/X [--video out/video.mp4] [--model gemini-4-hydrogen-medium]

Revisa: out/qa/escenas.jpg + una hoja con los cuadros justo después de cada popup (donde
aparecen los choques con subtítulos). Escribe out/qa/qa_gemini.json y lo imprime resumido.
Requiere `agy` con sesión iniciada (abre `agy` una vez en la terminal e inicia sesión con Google).
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SCHEMA = {
    "type": "object",
    "properties": {
        "ok": {"type": "boolean"},
        "issues": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "imagen": {"type": "string"},
                    "tiempo": {"type": "string"},
                    "severidad": {"type": "string", "enum": ["alta", "media", "baja"]},
                    "problema": {"type": "string"},
                    "arreglo": {"type": "string"},
                },
                "required": ["imagen", "tiempo", "severidad", "problema", "arreglo"],
            },
        },
    },
    "required": ["ok", "issues"],
}

PROMPT = """Eres revisor de calidad de videos verticales animados 2D para redes (TikTok/Reels/Shorts).
Revisa SOLO estas imágenes (no modifiques archivos):
{imagenes}

Busca únicamente defectos visibles concretos:
1. Íconos, sellos o carteles que tapan o tocan los subtítulos (texto superior, ~18-28 % de la altura).
2. Texto cortado por los bordes o ilegible por tamaño o contraste.
3. Brazos o manos del personaje tapando su cara; partes del cuerpo cortadas.
4. Pantallas vacías o elementos que no se ven (celular sin contenido, escena en blanco).
5. Elementos superpuestos entre sí (dos carteles uno encima de otro).
No opines sobre estilo, colores ni guion. Si todo está bien, ok=true e issues=[].
En "tiempo" usa la marca de tiempo del cuadro (en escenas.jpg está escrita arriba de cada cuadro; en popups.jpg usa esta lista en orden de izquierda a derecha y de arriba abajo: {tiempos})."""


def ff(*args: str) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def popup_sheet(proj: Path, video: Path, out: Path) -> list[str]:
    sb = json.loads((proj / "storyboard.json").read_text(encoding="utf-8"))
    ts = sorted({round(sc["start"] + p["at"] + 0.45, 2) for sc in sb["scenes"] for p in sc.get("popups", []) if sc["start"] + p["at"] + 0.45 < sc["end"]})
    if not ts:
        return []
    ts = ts[:24]
    tmp = Path(tempfile.mkdtemp())
    for i, t in enumerate(ts):
        ff("-ss", str(t), "-i", str(video), "-frames:v", "1", "-vf", "scale=270:480", str(tmp / f"{i:02d}.png"))
    cols = 8
    rows = (len(ts) + cols - 1) // cols
    ff("-i", str(tmp / "%02d.png"), "-vf", f"tile={cols}x{rows}", str(out))
    shutil.rmtree(tmp, ignore_errors=True)
    return [f"{t:.2f}s" for t in ts]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--video", default="out/video.mp4")
    ap.add_argument("--model", default="gemini-4-hydrogen-medium")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    qa = proj / "out" / "qa"
    video = proj / a.video
    if not (qa / "escenas.jpg").exists():
        sys.exit("Falta out/qa/escenas.jpg: corre antes scripts/qa_frames.py")
    if not shutil.which("agy"):
        sys.exit("No encuentro `agy` (Antigravity CLI). Instálalo e inicia sesión con tu cuenta Google.")

    imgs = [qa / "escenas.jpg"]
    tiempos = popup_sheet(proj, video, qa / "popups.jpg")
    if tiempos:
        imgs.append(qa / "popups.jpg")
    prompt = PROMPT.format(imagenes="\n".join(f"- {p.relative_to(ROOT).as_posix()}" for p in imgs), tiempos=", ".join(tiempos) or "-")
    r = subprocess.run(
        ["agy", "--mode", "plan", "--model", a.model, "--output-format", "json", "--print-timeout", "300s",
         "--json-schema", json.dumps(SCHEMA), "-p", prompt],
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    raw = r.stdout[r.stdout.find("{"):] if "{" in r.stdout else ""
    try:
        res = json.loads(raw)
        resp = res.get("response")
        rep = json.loads(resp[resp.find("{"): resp.rfind("}") + 1]) if isinstance(resp, str) else resp
    except Exception:
        sys.exit(f"Respuesta inesperada de agy:\n{r.stdout[-1500:]}\n{r.stderr[-800:]}")
    rep["modelo"] = a.model
    rep["uso_gemini"] = res.get("usage")
    (qa / "qa_gemini.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Gemini ({a.model}): {'OK' if rep.get('ok') else 'con problemas'} · {len(rep.get('issues', []))} hallazgos")
    for i in rep.get("issues", []):
        print(f"  [{i['severidad']}] {i['imagen']} {i['tiempo']}: {i['problema']} → {i['arreglo']}")


if __name__ == "__main__":
    main()
