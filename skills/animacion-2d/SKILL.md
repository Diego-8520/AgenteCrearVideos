---
name: animacion-2d
description: "Renderiza y mejora la animación 2D en el motor Remotion del agente (plantillas de escena, personaje stickman, escenarios, cámara, estilos visuales) y extiende el motor cuando un video necesita algo nuevo. Úsala para renderizar borradores o finales, ajustar cómo se ve una escena, crear una plantilla, pose, escenario o estilo nuevo, o reproducir un estilo medido de una referencia."
---

# Animación 2D

El motor (`engine/`) es data-driven: casi todo se resuelve en `storyboard.json`. Toca código solo cuando falte una capacidad, y hazlo reutilizable para todos los videos y marcas.

## Renderizar
```
PYTHONIOENCODING=utf-8 python scripts/build_project.py projects/X --brand <slug> --draft   # 540p rápido
python scripts/build_project.py projects/X --brand <slug> --frames 0-89 --draft          # solo un tramo
python scripts/build_project.py projects/X --brand <slug>                                 # final 1080p
python scripts/build_project.py projects/X --brand <slug> --still 1.2                     # cuadro fijo
```
Un short de 30 s tarda ~1–2 min en borrador en este equipo (CPU). Para revisar una escena, usa `--still` antes que renderizar todo.

## Arquitectura (dónde está cada cosa)
- `src/Video.tsx` compone: escenas en `Sequence` → `Camera` → plantilla; subtítulos, marca de agua, barra de progreso, grano, voz, música, sfx.
- `src/scenes/index.tsx` plantillas; `src/scenes/common.tsx` utilidades (`useP`, `displayCss`, `Icon`, `Panel`, `Emph`, `stagePad`).
- `src/characters/Stick.tsx` personaje articulado (tabla de poses POSES, mezcla de 8 cuadros, ciclos walk/run, parpadeo, bocas, accesorios).
- `src/sets.tsx` cielo, luz, viñeta y escenarios. `src/styles.ts` paletas de estilo. `src/camera.tsx` cámara virtual.
- `src/kit/` piezas de marca (tokens desde brand pack vía `getInputProps().brand`).

## Reglas
- Toda animación desde `useCurrentFrame()` del kit + `interpolate`/`spring`. Nada de CSS animations ni `Math.random()` (usa `@remotion/noise` o semillas fijas): el render es por cuadros paralelos y debe ser determinista.
- Zona de escenario en vertical desde 0,40 H (la banda 0,27–0,38 H es de subtítulos); respeta `formats.*.safe`. Si un elemento tapa subtítulos o queda bajo la UI de la app (abajo 340 px, derecha 120 px), muévelo.
- Colores: escenas ilustradas usan el estilo (`style.*`); piezas de marca (cta, title-card, code) usan `color.*` del brand pack. Respeta `brand.rules` (p. ej. sin degradados en piezas de marca).
- **Marca como firma** (`knowledge/marca-firma.md`): el acento pesa en UI, señalización, énfasis y firma; en piezas nuevas no lo uses como relleno de fondos o paredes. Popups con `role` (enfasis, dato, contexto, llamada, transicion) y `rotate`; exteriores (`outdoor`) dibujan cielo, sol difuso y edificios lejanos para leerse abiertos.
- Para replicar un estilo de referencia: mide primero (`analizar-referencia`), traduce los números a parámetros (amount de cámara, duración de toma, paleta, grosor de trazo) y compara el render con el mismo script hasta acercarte. Guarda el estilo aprobado en `knowledge/estilos/<nombre>.md` y como entrada en `styles.ts`.
- Tras cualquier cambio de código: `cd engine && npm run typecheck`, luego `--still` del caso afectado y del proyecto de prueba `projects/prueba-plantilla` (garantiza que no rompiste otra marca).
- Consulta `.claude/skills/remotion-best-practices` para APIs de Remotion (Sequence, Audio de @remotion/media, calculateMetadata, fuentes).
