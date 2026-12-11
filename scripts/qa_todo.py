"""QA completo en un solo comando (ahorra llamadas: cada llamada de Claude relee todo el contexto).

Corre en orden: lint_storyboard → qa_frames (técnico + hojas) → en paralelo qa_gemini (defectos) y
juez_visual (marca + distinción). Escribe out/qa/informe.md con lo esencial e imprime un resumen corto.
Claude abre una imagen solo si el informe marca un hallazgo que deba verificar.

Uso:
  python scripts/qa_todo.py projects/X [--video out/borrador.mp4] [--brand <slug>] [--sin-gemini]
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENV = dict(os.environ, PYTHONIOENCODING="utf-8")


def run(args: list[str]) -> tuple[int, str]:
    r = subprocess.run([sys.executable, *args], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", env=ENV)
    return r.returncode, (r.stdout + ("\n" + r.stderr[-600:] if r.returncode else "")).strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--video")
    ap.add_argument("--brand")
    ap.add_argument("--sin-gemini", action="store_true")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    rel = proj.relative_to(ROOT).as_posix()
    video = proj / a.video if a.video else max((proj / "out" / n for n in ("borrador.mp4", "video.mp4") if (proj / "out" / n).exists()), key=lambda f: f.stat().st_mtime, default=None)  # el render más reciente
    if not video or not video.exists():
        sys.exit("No encuentro el video: pasa --video out/<archivo>.mp4")
    brand = ["--brand", a.brand] if a.brand else []

    partes = []
    code, out = run(["scripts/lint_storyboard.py", rel, *brand])
    partes.append(("Storyboard (lint)", out))
    code, out = run(["scripts/qa_frames.py", str(video), "--storyboard", str(proj / "storyboard.json")])
    partes.append(("Técnico (qa_frames)", out[-1500:]))
    if code != 0:
        print(out[-1500:])
        sys.exit("qa_frames falló: revisa el render antes de seguir.")
    # puertas PASS/FAIL (directiva 2026-12-06): si alguna falla, el video queda bloqueado
    qaj = video.parent / "qa" / "qa.json"
    gates = json.loads(qaj.read_text(encoding="utf-8")).get("gates", {}) if qaj.exists() else {}
    bloqueado = [k for k, v in gates.items() if v["estado"] == "FAIL"]
    tabla = [f"{v['estado']:<5} {k}: {v['detalle']}" for k, v in gates.items()]
    tabla.append("→ BLOQUEADO: " + ", ".join(bloqueado) if bloqueado else "→ PASA")
    partes.insert(0, ("Puertas PASS/FAIL", "\n".join(tabla)))
    if not a.sin_gemini:
        vid = ["--video", video.relative_to(proj).as_posix()]
        with ThreadPoolExecutor(2) as ex:
            g = ex.submit(run, ["scripts/qa_gemini.py", rel, *vid])
            j = ex.submit(run, ["scripts/juez_visual.py", rel, *brand])
            partes.append(("Defectos (Gemini)", g.result()[1]))
            partes.append(("Dirección de arte (juez visual)", j.result()[1]))

    qa = proj / "out" / "qa"
    qa.mkdir(parents=True, exist_ok=True)
    md = [f"# Informe QA — {proj.name}", f"Video: `{video.relative_to(proj).as_posix()}`", ""]
    for titulo, texto in partes:
        md += [f"## {titulo}", "```", texto, "```", ""]
    md += ["## Correcciones aplicadas", "- (las anota quien corrige)", ""]
    (qa / "informe.md").write_text("\n".join(md), encoding="utf-8")

    # resumen corto para la conversación
    resumen = []
    for titulo, texto in partes:
        lineas = [ln for ln in texto.splitlines() if ln.strip()]
        clave = [ln for ln in lineas if ln.startswith(("FAIL", "ERROR", "AVISO", "→", "Gemini", "Juez", "  [", "  más bajo", "  ✎"))] or lineas[-3:]
        resumen.append(f"■ {titulo}\n" + "\n".join(clave[:12]))
    print("\n".join(resumen))
    print(f"\nInforme completo: {(qa / 'informe.md').relative_to(ROOT).as_posix()}")
    if bloqueado:
        sys.exit(f"BLOQUEADO por {', '.join(bloqueado)}: corrige y vuelve a correr qa_todo antes de entregar.")


if __name__ == "__main__":
    main()
