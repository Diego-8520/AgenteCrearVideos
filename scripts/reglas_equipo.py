"""Imprime solo las "Reglas vigentes" (y los puntos débiles recurrentes) de las bitácoras del equipo.

El director las necesita al iniciar cada video, pero leer las 9 bitácoras completas crece con cada
video y se relee en cada llamada. Esto entrega lo esencial en pocas líneas.

Uso: python scripts/reglas_equipo.py [rol ...]
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def seccion(txt: str, titulo: str) -> str:
    m = re.search(rf"^## {re.escape(titulo)}\s*\n(.*?)(?=^## |\Z)", txt, re.S | re.M)
    return m.group(1).strip() if m else ""


def main() -> None:
    roles = sys.argv[1:] or sorted(p.stem for p in (ROOT / "knowledge" / "equipo").glob("*.md"))
    for rol in roles:
        p = ROOT / "knowledge" / "equipo" / f"{rol}.md"
        if not p.exists():
            continue
        txt = p.read_text(encoding="utf-8")
        reglas = seccion(txt, "Reglas vigentes")
        debiles = next((seccion(txt, t) for t in ("Puntos débiles que marca el crítico", "Puntos débiles que marca el juez visual") if seccion(txt, t)), "")
        filas = [ln for ln in debiles.splitlines() if ln.startswith("| ") and not ln.startswith("| Criterio") and "(vacío)" not in ln]
        if not reglas and not filas:
            continue
        print(f"## {rol}")
        if reglas:
            print(reglas)
        for f in filas:
            print("débil: " + " ".join(c.strip() for c in f.strip("|").split("|")[:2]))
        print()


if __name__ == "__main__":
    main()
