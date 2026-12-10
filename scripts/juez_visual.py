"""Juez visual con Gemini (`agy`): ¿se ve de la marca? ¿se ve distinto a los videos anteriores?

Complementa a qa_gemini.py (que busca defectos). Aquí se juzga la dirección de arte: fidelidad a la
paleta de la marca, distinción frente a los últimos videos, legibilidad, composición y coherencia con
el look.md del proyecto. Gemini mira las imágenes; Claude solo lee el texto.

Uso:
  python scripts/juez_visual.py projects/X                    # usa out/qa/escenas.jpg (tras qa_frames.py)
  python scripts/juez_visual.py projects/X --imagen out/muestras-estilos.jpg   # elegir entre muestras
Salida: projects/X/out/qa/juez_visual.json + resumen.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from gemini import MODELO, preguntar  # noqa: E402
CRITERIOS = ["marca", "equilibrio_marca", "distincion", "variedad_interna", "legibilidad", "composicion", "coherencia_look", "detalle_objeto"]

SCHEMA = {
    "type": "object",
    "properties": {
        "puntajes": {"type": "object", "properties": {
            c: {"type": "object", "properties": {"nota": {"type": "integer"}, "por_que": {"type": "string"}},
                "required": ["nota", "por_que"]} for c in CRITERIOS}, "required": CRITERIOS},
        "lo_repetido": {"type": "array", "items": {"type": "string"}},
        "mejoras": {"type": "array", "items": {"type": "object", "properties": {
            "donde": {"type": "string"}, "problema": {"type": "string"}, "propuesta": {"type": "string"}},
            "required": ["donde", "problema", "propuesta"]}},
        "mejor_muestra": {"type": "string"},
        "veredicto": {"type": "string"},
    },
    "required": ["puntajes", "lo_repetido", "mejoras", "veredicto"],
}

PROMPT = """Eres director de arte senior y juez de videos verticales animados 2D para redes. No modifiques archivos.
Sé exigente: tu trabajo es detectar lo visualmente plano o repetido.

IMÁGENES DEL VIDEO ACTUAL (hojas de cuadros o muestras de estilo):
{actual}

VIDEOS ANTERIORES DE LA MISMA MARCA (para juzgar si el actual se ve distinto):
{anteriores}

PALETA DE LA MARCA (los colores deben salir de aquí; el acento es "signal"):
{paleta}

LOOK PLANEADO PARA ESTE VIDEO (look.md):
{look}

La marca es un sistema de FIRMA y ANCLAJE (interfaz, etiquetas clave, acentos, transiciones), no una capa que cubre
el 100 % de cada cuadro. Escenas narrativas pueden tener luz y color del contexto (día, noche, cálido, frío) mientras
la firma de marca siga presente en UI, textos clave y cierres.

Puntúa de 1 a 5 con una razón concreta (cita imagen y posición o tiempo):
- marca: ¿se reconoce la marca (firma, tipografía, acento, cierre) sin colores ajenos que la contradigan? (5 = inconfundible)
- equilibrio_marca: ¿la marca ancla sin ahogar? 5 = el acento aparece en interfaz/etiquetas clave/transiciones y las escenas
  narrativas respiran con luz de contexto y contraste; 1 = el acento o el fondo de marca cubre casi todo, monocromía,
  todo se ve igual de "marcado" y el mensaje pierde impacto.
- distincion: ¿se ve claramente distinto a los anteriores en fondo, luz, escenarios, composición, personajes y plantillas? (1 = parece el mismo video)
- variedad_interna: dentro de ESTE video, ¿cambian ángulos, escalas, profundidad, poses y placas? 1 = mismas vistas frontales
  estáticas, misma pose de un tramo a otro, misma placa/etiqueta inclinada o palabra centrada repetida; exteriores que se
  ven como interiores cerrados.
- legibilidad: jerarquía, contraste y lectura en pantalla de celular.
- composicion: encuadres variados, uso del espacio, foco claro en cada cuadro.
- coherencia_look: ¿cumple el look.md (metáfora, color por acto, mundo)? Si no hay look.md, pon 3 y dilo.
- detalle_objeto: el objeto principal de cada cuadro (personaje, celular, fachada, pieza héroe, diagrama) ¿tiene alto nivel
  de detalle y acabado de calidad? 5 = volumen, materiales, partes secundarias (botones, bordes, texturas, sombras de contacto,
  brillos), contorno limpio; 1 = bloque plano, caja lisa o forma genérica sin partes. Nombra el objeto más pobre.
- lo_repetido: qué se ve igual que en los anteriores o repetido dentro del video (poses, placas, encuadres, color).
- mejoras: 3 cambios concretos (dónde, problema, propuesta) realizables en animación 2D vectorial.
- mejor_muestra: si las imágenes actuales son muestras de varios estilos, cuál conviene y por qué; si no, "-".
- veredicto: una frase."""


def paleta(brand_slug: str) -> str:
    try:
        b = json.loads((ROOT / "brands" / brand_slug / "brand.json").read_text(encoding="utf-8"))
        return json.dumps(b.get("color", {}), ensure_ascii=False)
    except Exception:
        return "(no disponible)"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--imagen", action="append", help="imagen(es) del video actual, relativas al proyecto")
    ap.add_argument("--anteriores", type=int, default=3)
    ap.add_argument("--brand", help="marca del video (la misma que usaste en build_project); por defecto meta.brand o _plantilla")
    ap.add_argument("--model", default=MODELO)
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    if not shutil.which("agy"):
        sys.exit("No encuentro `agy` (Antigravity CLI). Instálalo e inicia sesión con tu cuenta Google.")

    actual = [proj / i for i in a.imagen] if a.imagen else [proj / "out" / "qa" / "escenas.jpg"]
    actual = [p for p in actual if p.exists()]
    if not actual:
        sys.exit("No hay imágenes del video actual: corre qa_frames.py o pasa --imagen out/muestras-estilos.jpg")
    previos = sorted(p for p in (ROOT / "projects").glob("2*/out/qa/escenas.jpg") if p.parents[2] != proj and p.parents[2].name < proj.name)[-a.anteriores:]
    sb = proj / "storyboard.json"
    brand_slug = a.brand or (json.loads(sb.read_text(encoding="utf-8")).get("meta", {}).get("brand") if sb.exists() else None) or "_plantilla"
    look = (proj / "look.md").read_text(encoding="utf-8")[:2500] if (proj / "look.md").exists() else "(no hay look.md)"
    rel = lambda ps: "\n".join(f"- {p.relative_to(ROOT).as_posix()}" for p in ps) or "(ninguno)"  # noqa: E731
    prompt = PROMPT.format(actual=rel(actual), anteriores=rel(previos), paleta=paleta(brand_slug), look=look)

    j, uso = preguntar(prompt, SCHEMA, a.model)

    notas = {k: j["puntajes"][k]["nota"] for k in CRITERIOS}
    prom = round(sum(notas.values()) / len(notas), 2)
    j.update(promedio=prom, aprobado=prom >= 4 and min(notas.values()) >= 3 and notas["detalle_objeto"] >= 4,  # Diego 2026-12-09: objeto principal siempre con detalle modelo=a.model, uso_gemini=uso,
             imagenes=[p.relative_to(ROOT).as_posix() for p in actual], anteriores=[p.relative_to(ROOT).as_posix() for p in previos])
    out = proj / "out" / "qa"
    out.mkdir(parents=True, exist_ok=True)
    (out / "juez_visual.json").write_text(json.dumps(j, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"Juez visual · promedio {prom} · {'APROBADO' if j['aprobado'] else 'MEJORAR'} (vs {len(previos)} anteriores)")
    print("  " + " · ".join(f"{k} {v}" for k, v in notas.items()))
    bajo = min(notas, key=notas.get)
    print(f"  más bajo: {bajo} → {j['puntajes'][bajo]['por_que']}")
    print(f"  repetido: {'; '.join(j['lo_repetido'][:3])}")
    for m in j["mejoras"][:3]:
        print(f"  ✎ {m['donde']}: {m['problema']} → {m['propuesta']}")
    if j.get("mejor_muestra") and j["mejor_muestra"] != "-":
        print(f"  mejor muestra: {j['mejor_muestra']}")


if __name__ == "__main__":
    main()
