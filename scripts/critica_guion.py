"""Crítico independiente de guiones con Gemini (`agy`, solo texto: no gasta tokens de Claude en leer).

Puntúa projects/X/guion.txt con knowledge/rubrica-guion.md, lo compara con los últimos videos del
registro creativo y devuelve qué es predecible, la línea más débil y reescrituras concretas.
El guionista no le pasa su autoevaluación: la crítica es a ciegas.

Uso:
  python scripts/critica_guion.py projects/X [--model gemini-4-hydrogen-medium]
Salida: projects/X/critica.json (acumula rondas) + resumen en consola.
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from gemini import MODELO, preguntar  # noqa: E402
CRITERIOS = ["gancho", "sorpresa", "especificidad", "emocion", "novedad", "ritmo", "marca", "promesa"]

SCHEMA = {
    "type": "object",
    "properties": {
        "puntajes": {"type": "object", "properties": {
            c: {"type": "object", "properties": {"nota": {"type": "integer"}, "por_que": {"type": "string"}},
                "required": ["nota", "por_que"]} for c in CRITERIOS}, "required": CRITERIOS},
        "lo_predecible": {"type": "array", "items": {"type": "string"}},
        "linea_mas_debil": {"type": "string"},
        "reescrituras": {"type": "array", "items": {"type": "object", "properties": {
            "original": {"type": "string"}, "propuesta": {"type": "string"}, "por_que": {"type": "string"}},
            "required": ["original", "propuesta", "por_que"]}},
        "lo_mejor": {"type": "string"},
        "veredicto": {"type": "string"},
    },
    "required": ["puntajes", "lo_predecible", "linea_mas_debil", "reescrituras", "lo_mejor", "veredicto"],
}

PROMPT = """Eres un crítico exigente de guiones para videos cortos verticales (TikTok/Reels/Shorts) de 45-70 s
con voz en off. No modifiques archivos. Tu trabajo es detectar lo plano y lo predecible, no ser amable.

RÚBRICA:
{rubrica}

VIDEOS ANTERIORES (para juzgar la novedad):
{registro}

ÁNGULO ELEGIDO PARA ESTE VIDEO:
{angulo}

GUION (las líneas con # son notas de puesta en escena; *palabra* es énfasis visual):
---
{guion}
---

Puntúa cada criterio de 1 a 5 con una razón concreta (cita la línea). Criterios: gancho, sorpresa,
especificidad, emocion, novedad, ritmo, marca, promesa.
- lo_predecible: qué adivina el espectador antes de tiempo y en qué parte.
- linea_mas_debil: la frase que más baja el video.
- reescrituras: 3 cambios concretos (línea original → propuesta) que suban los criterios más bajos.
  Mantén los datos verificables tal cual; no inventes cifras.
- lo_mejor: lo que hay que conservar.
- veredicto: una frase."""


def ultimas_filas(n: int = 3) -> str:
    p = ROOT / "knowledge" / "registro-creativo.md"
    if not p.exists():
        return "(sin registro)"
    filas = [ln for ln in p.read_text(encoding="utf-8").splitlines() if re.match(r"^\| \d{4}-", ln)]
    cab = next((ln for ln in p.read_text(encoding="utf-8").splitlines() if ln.startswith("| Fecha")), "")
    return "\n".join([cab, *filas[-n:]]) if filas else "(sin videos)"


def angulo(proj: Path) -> str:
    # nunca guion.md: trae la autoevaluación del guionista y la crítica debe ser a ciegas
    for nombre in ("brief-creativo.md", "brief.md"):
        p = proj / nombre
        if p.exists():
            return p.read_text(encoding="utf-8")[:2500]
    return "(no indicado)"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--model", default=MODELO)
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    g = proj / "guion.txt"
    if not g.exists():
        sys.exit(f"Falta {g}")
    if not shutil.which("agy"):
        sys.exit("No encuentro `agy` (Antigravity CLI). Instálalo e inicia sesión con tu cuenta Google.")
    prompt = PROMPT.format(rubrica=(ROOT / "knowledge" / "rubrica-guion.md").read_text(encoding="utf-8"),
                           registro=ultimas_filas(), angulo=angulo(proj), guion=g.read_text(encoding="utf-8"))
    c, uso = preguntar(prompt, SCHEMA, a.model)

    notas = {k: c["puntajes"][k]["nota"] for k in CRITERIOS}
    prom = round(sum(notas.values()) / len(notas), 2)
    c["promedio"], c["aprobado"] = prom, prom >= 4 and min(notas.values()) >= 3
    c["modelo"], c["uso_gemini"] = a.model, uso
    out = proj / "critica.json"
    hist = json.loads(out.read_text(encoding="utf-8")) if out.exists() else {"rondas": []}
    c["ronda"] = len(hist["rondas"]) + 1
    hist["rondas"].append(c)
    out.write_text(json.dumps(hist, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"Crítica ronda {c['ronda']} · promedio {prom} · {'APROBADO' if c['aprobado'] else 'REESCRIBIR'}")
    print("  " + " · ".join(f"{k} {v}" for k, v in notas.items()))
    bajo = min(notas, key=notas.get)
    print(f"  más bajo: {bajo} → {c['puntajes'][bajo]['por_que']}")
    print(f"  predecible: {'; '.join(c['lo_predecible'][:3])}")
    print(f"  línea más débil: {c['linea_mas_debil']}")
    for x in c["reescrituras"][:3]:
        print(f"  ✎ \"{x['original']}\" → \"{x['propuesta']}\"")
    print(f"  conservar: {c['lo_mejor']}")


if __name__ == "__main__":
    main()
