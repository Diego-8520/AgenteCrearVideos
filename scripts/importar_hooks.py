"""Importa una lista de hooks (docx o txt, una plantilla por párrafo, con enlace de ejemplo opcional "| url")
al banco knowledge/hooks-library.json, sin IA y de forma reproducible.

- Quita duplicados exactos (normalizando mayúsculas, tildes y signos) contra sí misma y contra el banco.
- Clasifica cada plantilla en las categorías del banco con reglas por palabras (CATEGORIAS, en orden).
- requires_real_proof = true si habla en 1.ª persona o afirma un resultado propio (solo con casos reales).
- familia: molde de las primeras palabras; ganchos.py saca una por familia para no repetir variantes.

Uso:
  python scripts/importar_hooks.py "ruta/1000 Hooks virales.docx" --clave hooks_1000_virales --prefijo H1000 [--dry-run]
"""
from __future__ import annotations

import argparse
import json
import re
import unicodedata
import zipfile
from collections import Counter
from pathlib import Path

LIB = Path(__file__).resolve().parent.parent / "knowledge" / "hooks-library.json"

# (categoría, patrón) en orden de prioridad; la primera que coincide gana. Texto ya sin tildes y en minúsculas.
CATEGORIAS: list[tuple[str, str]] = [
    ("listas", r"(\d+|#|tres|cuatro|cinco|siete|diez) (cosas|formas|errores|senales|pasos|consejos|razones|habitos|canales|personas|reglas|maneras|trucos|hacks|herramientas|libros|apps|ideas|preguntas|frases)|lista de|ranking|\btop\b|niveles de|nivel \d|el orden exacto"),
    ("contraste", r"parecia .* pero|parece .* pero|pero en realidad|no es .*, es "),
    ("comparacion", r"\bvs\b|versus|el primero .* el segundo|asi es como se ve .* y asi|antes, durante y despues|exactamente el mismo|en lugar de|mientras que|diferencia entre"),
    ("errores_y_problemas", r"\berror|no hagas|deja de|nunca (hagas|uses|compres|digas)|evita|estas haciendo mal|saltate|no cometas|no empieces"),
    ("creencias_populares", r"todos te dicen|todo el mundo|te han dicho|\bmito|no es (verdad|cierto)|nadie te (dice|ensena|cuenta)|piensas que|crees que|siempre te dijeron|la mayoria de (las personas|la gente) (cree|piensa)"),
    ("autoridad", r"soy \(|como (un|una) \(|me tomo \d+|en mis \d+|despues de \d+ (anos|meses)|anos de experiencia|como (experto|profesional)"),
    ("storytelling", r"\b(aprendi|descubri|pase|perdi|gane|me dijo|me enseno|me dio|me di cuenta|me paso|nadie me|cuando empece|mi (historia|vida)|me costo|me (hizo|sostuvo|ayudo|mantuvo|cambio|salvo)|lo que hice|para mi\b|mi yo)"),
    ("transformacion", r"de \(estado|antes y despues|como (conseguir|lograr|desarrollar|pasar)|en \d+ (dias|semanas|pasos|meses)|en # (dias|semanas|pasos|meses)|asi logre|resultado deseado"),
    ("urgencia", r"antes de que|de inmediato|ahora mismo|\bya no\b|demasiado tarde|para no terminar|si acabas de|no esperes|cuanto tiempo puedes"),
    ("identificacion_y_dolor", r"si (eres|tienes|estas|sientes|te pasa|intentas|quieres)|cuando (estas|sientes|te)|te sientes|\bduele|cansad|frustrad|nadie habla de lo|nadie entiende lo|nadie te prepara|no entienden lo"),
]
PRUEBA = re.compile(r"\b(yo|me|mi|mis|soy|nos|nuestra|nuestro|nuestros|hemos|conmigo|aprendi|descubri|consegui|logre|gane|perdi|pase)\b")


def norm(t: str) -> str:
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", re.sub(r"[^\w#()/ ]", " ", t)).strip()


def leer(ruta: Path) -> list[tuple[str, str | None]]:
    if ruta.suffix.lower() == ".docx":
        x = zipfile.ZipFile(ruta).read("word/document.xml").decode("utf-8")
        parrafos = ["".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", p)) for p in re.findall(r"<w:p[ >].*?</w:p>", x, re.S)]
    else:
        parrafos = ruta.read_text(encoding="utf-8").splitlines()
    out = []
    for p in parrafos:
        p = p.strip()
        if not p:
            continue
        m = re.match(r"^(.*?)\s*\|\s*(https?://\S+)\s*$", p)
        texto, url = (m.group(1), m.group(2)) if m else (p, None)
        if len(texto.split()) >= 3 and not texto.isupper():  # el título del documento va en mayúsculas
            out.append((texto.strip(), url))
    return out


def categoria(n: str) -> str:
    return next((c for c, rx in CATEGORIAS if re.search(rx, n)), "curiosidad")


def familia(n: str) -> str:
    sin = re.sub(r"\([^)]*\)|#|\d+", "_", n)
    return " ".join(sin.split()[:5])


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("ruta")
    ap.add_argument("--clave", default="hooks_1000_virales")
    ap.add_argument("--prefijo", default="H1000")
    ap.add_argument("--fuente", default="1000 Hooks virales y sus ejemplos (docx de Diego, 2026-12-09)")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    lib = json.loads(LIB.read_text(encoding="utf-8"))
    vistos = {norm(h["template"]) for k, v in lib.items() if k not in ("meta", a.clave) and isinstance(v, list) for h in v}
    filas = leer(Path(a.ruta))
    nuevos, dup = [], 0
    for texto, url in filas:
        n = norm(texto)
        if n in vistos:
            dup += 1
            continue
        vistos.add(n)
        h = {"id": f"{a.prefijo}-{len(nuevos) + 1:04d}", "category": categoria(n), "template": texto,
             "requires_real_proof": bool(PRUEBA.search(n)), "familia": familia(n)}
        if url:
            h["example_url"] = url
        nuevos.append(h)

    cat = Counter(h["category"] for h in nuevos)
    fam = Counter(h["familia"] for h in nuevos)
    print(f"leídos {len(filas)} · duplicados {dup} · nuevos {len(nuevos)} · familias {len(fam)} · exigen prueba {sum(h['requires_real_proof'] for h in nuevos)}")
    print("categorías:", dict(cat.most_common()))
    print("familias más repetidas:", fam.most_common(5))
    if a.dry_run:
        return
    lib[a.clave] = nuevos
    meta = lib["meta"]
    meta["total_hooks"] = sum(len(v) for k, v in lib.items() if k != "meta" and isinstance(v, list))
    fuentes = meta.setdefault("sources", {})
    fuentes[a.clave] = {"fuente": a.fuente, "importado_con": "scripts/importar_hooks.py",
                        "nota": "Categoría y requires_real_proof asignados por reglas (no a mano). example_url sin verificar: "
                                "son referencias de estilo, nunca material para copiar o citar."}
    LIB.write_text(json.dumps(lib, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"→ {LIB.name}: {meta['total_hooks']} ganchos en total")


if __name__ == "__main__":
    main()
