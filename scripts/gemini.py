"""Llamada común a Gemini vía Antigravity CLI (`agy`), con respuesta JSON validada por esquema.

La usan ficha_creativa, critica_guion, juez_visual, qa_gemini y muestras_estilo: un solo lugar para el
modelo por defecto, el timeout y el parseo. Gemini (Google AI Plus) mira imágenes y textos largos para
que Claude no gaste tokens leyéndolos.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODELO = "gemini-4-hydrogen-medium"


def disponible() -> None:
    if not shutil.which("agy"):
        sys.exit("No encuentro `agy` (Antigravity CLI). Instálalo e inicia sesión con tu cuenta Google.")


def preguntar(prompt: str, schema: dict, model: str = MODELO, timeout: str = "300s") -> tuple[dict, dict | None]:
    """Devuelve (respuesta según `schema`, uso de tokens de Gemini). Sale con error legible si falla."""
    disponible()
    r = subprocess.run(["agy", "--mode", "plan", "--model", model, "--output-format", "json", "--print-timeout", timeout,
                        "--json-schema", json.dumps(schema), "-p", prompt],
                       cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
    raw = r.stdout[r.stdout.find("{"):] if "{" in r.stdout else ""
    try:
        res = json.loads(raw)
        resp = res.get("response")
        data = json.loads(resp[resp.find("{"): resp.rfind("}") + 1]) if isinstance(resp, str) else resp
        if not isinstance(data, dict):
            raise ValueError("respuesta vacía")
    except Exception:
        sys.exit(f"Respuesta inesperada de agy:\n{r.stdout[-1500:]}\n{r.stderr[-800:]}")
    return data, res.get("usage")
