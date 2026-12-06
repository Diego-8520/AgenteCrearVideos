"""Validación pre-render del guion con reglas objetivas (PASS/FAIL), sin IA.

Mide en projects/X/guion.txt lo que el paquete de viralidad pide comprobar antes de producir:
sin saludo ni despedida, gancho de una frase, 2.ª persona en los primeros 5 s, sin clichés de
apertura, un solo CTA al cierre y duración estimada. Lo juzgable (promesa cumplida, idea ganadora)
queda para la rúbrica y critica_guion.py. Corre también dentro de lint_storyboard.py.

Uso:
  python scripts/lint_guion.py projects/X [--brand <slug>]
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WPS = 4.0  # ~4 palabras/s (directiva 2026-12-06; knowledge/ritmo-y-retencion.md)

SALUDO = re.compile(r"^(hola|holi|buen[oa]s|bienvenid|qu[eé] tal|hoy (te |les )?(voy|vamos)|en este (video|v[ií]deo))", re.I)
DESPEDIDA = re.compile(r"(gracias por ver|nos vemos|hasta la pr[oó]xima|s[ií]gueme para m[aá]s|no olvides seguirme|chao|adi[oó]s)", re.I)
CLICHES = re.compile(r"(¿?sab[ií]as que|en el mundo actual|mira hasta el final|no te lo vas a creer|hoy te voy a hablar)", re.I)
TU = re.compile(r"\b(t[uú]|tus|te|ti|contigo)\b", re.I)
USTED = re.compile(r"\b(usted|ustedes|su|sus|le|les)\b", re.I)
CTA = {  # imperativos con clíticos opcionales (escríbemelo, guárdalo, mándaselo)
    "comentar": r"\b(coment[ae]\w*|escr[ií]b\w*|d[ií]me\w*|cu[eé]nta\w*)\b",
    "guardar": r"\bgu[aá]rd\w*\b",
    "enviar": r"\b(env[ií]a\w*|m[aá]nda\w*|comp[aá]rte\w*)\b",
    "seguir": r"\b(s[ií]gue(me|nos)\w*|suscr[ií]be\w*)\b",
    "enlace": r"\b(link|enlace) en\b",
}


def acciones(texto: str) -> list[str]:
    """Tipos de llamada a la acción presentes en un texto (cta_single_action_check)."""
    return [k for k, rx in CTA.items() if re.search(rx, texto, re.I)]


def hablado(texto: str) -> list[str]:
    """Líneas que lee la voz: sin notas (#), sin [pausa] ni marcas de énfasis."""
    out = []
    for ln in texto.splitlines():
        ln = ln.strip()
        if not ln or ln.startswith("#"):
            continue
        out.append(re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]|\*", "", ln)).strip())
    return [ln for ln in out if ln]


def trato(brand: str | None) -> str:
    p = ROOT / "brands" / (brand or "_plantilla") / "brand.json"
    try:
        return json.loads(p.read_text(encoding="utf-8")).get("voice", {}).get("address", "tuteo")
    except (OSError, ValueError):
        return "tuteo"


def revisar_guion(texto: str, address: str = "tuteo") -> tuple[list[str], list[str], list[str]]:
    err: list[str] = []
    warn: list[str] = []
    ok: list[str] = []
    lineas = hablado(texto)
    if not lineas:
        return ["guion vacío"], warn, ok
    palabras = " ".join(lineas).split()

    if SALUDO.search(lineas[0]):
        err.append(f"el guion abre con saludo o preámbulo: \"{lineas[0][:50]}\" (la primera frase debe ser el gancho)")
    fin = " ".join(lineas[-2:])
    if DESPEDIDA.search(fin):
        err.append(f"despedida al cierre (\"{DESPEDIDA.search(fin).group(0)}\"): corta tras el pago y el CTA")

    primera = re.split(r"(?<=[.!?…])\s", lineas[0])[0]
    n1 = len(primera.split())
    (warn if n1 > 12 else ok).append(f"gancho (primera frase) de {n1} palabras (tope 12: una frase de 1-3 s)")

    # gancho inclusivo: háblale al espectador en los primeros 2 s, antes del caso concreto
    pron = USTED if address == "usted" else TU
    inicio = " ".join(palabras[: int(2 * WPS)])
    (ok if pron.search(inicio) else warn).append(
        "2.ª persona en los primeros 2 s" if pron.search(inicio) else
        f"sin \"{'usted' if address == 'usted' else 'tú/tu'}\" en los primeros 2 s (~{int(2 * WPS)} palabras): háblale al espectador antes del ejemplo concreto")

    for c in sorted({m.group(0).lower() for ln in lineas for m in CLICHES.finditer(ln)}):
        warn.append(f"cliché: \"{c}\" (ver caja-creativa.md §6)")

    cierre = " ".join(lineas[-3:]).lower()
    ctas = acciones(cierre)
    if "seguir" in ctas:
        err.append("el cierre pide seguir o suscribirse: prohibido; deja una sola acción concreta (pregunta o palabra clave)")
    if len(ctas) > 1:
        err.append(f"más de una acción en el cierre ({', '.join(ctas)}): pide una sola")
    elif ctas:
        ok.append(f"un solo CTA ({ctas[0]})")
    else:
        warn.append("sin CTA reconocible en las 3 últimas frases (comentar, guardar, enviar o pregunta)")

    largas = [ln for ln in lineas if len(ln.split()) > 14 * 2]
    if largas:
        warn.append(f"{len(largas)} líneas de más de 28 palabras: parte en frases de 4-14 (una línea = una toma)")
    ok.append(f"{len(palabras)} palabras ≈ {len(palabras) / WPS:.0f} s a {WPS} palabras/s")
    return err, warn, ok


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--brand")
    a = ap.parse_args()
    g = Path(a.project) / "guion.txt"
    if not g.exists():
        sys.exit(f"no existe {g}")
    err, warn, ok = revisar_guion(g.read_text(encoding="utf-8"), trato(a.brand))
    for lvl, ms in (("ERROR", err), ("AVISO", warn), ("ok", ok)):
        for m in ms:
            print(f"{lvl:<6} {m}")
    print(f"→ {len(err)} errores, {len(warn)} avisos")
    sys.exit(1 if err else 0)


if __name__ == "__main__":
    main()
