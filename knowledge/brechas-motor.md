# Brechas del motor — hoja de ruta priorizada

Consolidado de las tres listas "lo que le falta al motor" (`referencias/_resumen-*.md`). Prioridad = cuántas referencias lo usan × encaje con nuestros estilos recomendados.

| # | Capacidad | Usada en | Dónde implementarla |
|---|---|---|---|
| 1 ✅ | **Presets de subtítulos** A/B/C (ver `subtitulos.md`): gris→blanco acumulativo, caja en palabra clave (`*x*`), 1 palabra con contorno | ~35 videos | `captions/Captions.tsx`, `brand.captions.preset` |
| 2 ✅ | **Pop-ups sincronizados a palabra** (ícono/chip/cartel con rebote, varios a la vez) en cualquier escena | ~15 | campo `popups[]` en escena `{at, icon|text, x, y}` en `Video.tsx` |
| 3 | **Pill de cifra/contador con color por umbral** + titular-dato superior | ~10 | ampliar `stat` (`thresholds`, `layout: "pill"|"headline"`) |
| 4 | **Chips y sellos apilables** (inclinados, golpe) y **tachado animado** | ~10 | plantilla `chips` + efecto `strike` en `list`/`kinetic` |
| 5 ✅ | **Cámara continua por velocidad** (`ratePerSec` push 3–10 %/s + paneo) y **fundido cruzado** entre escenas | ~20 | `camera.tsx` (`rate`), `transitionIn: "crossfade"` con solapamiento |
| 6 | **Personaje "cabezón"** con manos, props sostenidos y más poses (contar con dedos, manos a la cabeza, sostener cartel) | ~12 | `characters/` nuevo `Bighead.tsx` con la misma interfaz que `Stick` |
| 7 | **Tarjetas A/B** con resaltado secuencial y "resultado de votación" | ~6 | plantilla `choice` (extiende `versus`) |
| 8 | **Mockups UI**: móvil (notificaciones, chat, llamada), navegador, calendario con sellos | ~10 | plantilla `ui` con `kind` |
| 9 | **Diálogo plano/contraplano** con dos voces TTS | 4 (serie) | plantilla `dialog` + `tts.py` con voces por personaje |
| 10 | **Mascota con estados** y título-concepto persistente por bloque | ~6 | `characters/Mascot.tsx` + capa `chapterLabel` |
| 11 | Tinte/luz global por acto, partículas (billetes, confeti), objetos que caen | ~8 | `sets.tsx` + efecto `particles` |
| 12 | Grid/calendario que se rellena, curvas que se dibujan | ~5 | ampliar `chart` (`kind: line|grid`) |

| 13 ✅ | **Sets por oficio** (hecho 2026-12-06: piezas + recetas + planos, `engine/src/sets/`, `framing.ts`, `Stage.tsx`, plantilla `objects`) (barbería: espejo, sillón, poste; consultorio; taller…) para no reciclar `shop`. El juez visual lo marcó como la mayor causa de "se ve igual" | 2026-12-06 juez | `sets.tsx` nuevos `kind` |
| 14 | **`phone` modo chat sigue la variante visual** (hoy queda oscuro en `marca-claro`) | 2026-12-06 muestras | `scenes/index.tsx` PhoneScene |
| 15 | **Vestuario y utilería por personaje** (delantal, tijeras, bata) | 2026-12-06 juez | `characters/` (animador de personajes) |

Fuera de alcance (3D, imágenes generadas): familias low-poly, cómic IA, clay. Se toma de ellas solo estructura (A/B, diálogo, POV) y cámara.

## Directiva 2026-12-06 (pendiente)
- **Estilo explicativo con tarjetas claras** (blanco/crema, texto oscuro, acentos menta/naranja/azul) sobre fondo profundo (azul noche o degradado de atardecer): las plantillas pintan tarjeta y texto con el mismo estilo, así que hace falta separar `card`/`cardText` de `text` en `VisualStyle` y usarlos en `Panel` y en las plantillas list/stat/versus/chart. Mientras tanto: `marca-claro` o `marca-ui`.
- **Puerta automática de encuadre** (personaje cortado en el borde, micro-letreros ilegibles): hoy la cubre el juez visual.
- **Retención en los últimos 2-3 s** en `registrar_metricas.py` (campo propio) para diagnosticar cierres lentos.
