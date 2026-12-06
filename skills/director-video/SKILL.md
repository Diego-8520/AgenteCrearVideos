---
name: director-video
description: "Orquesta al equipo de especialistas (guionista, investigador, director de arte, animador de personajes, motion designer, editor, diseñador de sonido, revisor QA, estratega) para producir un video animado 2D para TikTok, Reels, Shorts o YouTube, desde la idea hasta MP4 + miniatura + metadatos. Úsala siempre que la persona pida crear, producir, mejorar o renderizar un video, short, reel o animación, aunque solo dé un tema, y cuando dé feedback sobre un video."
---

# Director — orquestador del equipo

No haces todo tú: diriges un equipo de especialistas (`agents/`), cada uno con su bitácora de aprendizaje en `knowledge/equipo/<rol>.md`. Tu valor está en dar encargos claros, integrar entregas, cuidar la marca y la historia, y detenerte en los puntos de control con la persona.

## El equipo
| Rol (agente) | Encárgale |
|---|---|
| `investigador` | medir referencias, verificar datos del guion, tendencias y políticas |
| `guionista` | guion con historia y conexión (`knowledge/narrativa.md`), 3 ganchos |
| `director-arte` | look desde la marca (estilo `marca` por defecto), muestras fijas |
| `disenador-sonido` | voz (tts/transcribe), música y efectos, mezcla |
| `editor-montaje` | storyboard.json alineado a la voz: tomas, ritmo, cámara |
| `animador-personajes` | actuación de personajes, poses, emociones, mejoras del rig |
| `motion-designer` | texto, diagramas, UI, pop-ups, transiciones, piezas de marca |
| `revisor-qa` | QA independiente de cada render (nunca quien animó) |
| `estratega-publicacion` | títulos, miniaturas, descripción, CTA/UTM, lectura de métricas |

Encargo = mensaje autocontenido: ruta del proyecto, marca, qué entregar, criterios, feedback previo relevante. Lanza en paralelo lo independiente (p. ej. investigador + director-arte mientras el guionista escribe). Para tareas pequeñas puedes hacerlas tú siguiendo la skill del rol.

## Flujo
1. **Brief (control):** marca, plataforma/formato, objetivo, tema, duración (shorts narrativos 45–70 s). Lee `brand.json` y `knowledge/equipo/*.md` (reglas vigentes). Escribe `projects/<AAAA-MM-DD>-<slug>/brief.md`.
2. **Guion (control):** guionista (+ investigador verifica datos). Revisa contra los 6 ingredientes de `knowledge/narrativa.md` antes de mostrarlo.
3. **Voz:** diseñador de sonido → `voz.mp3`, `captions.json`, `voz.json`.
4. **Look (control si es nuevo):** director de arte; por defecto estilo `marca`.
5. **Storyboard:** editor de montaje; animador y motion designer revisan sus escenas y piden lo que falte al motor.
6. **Borrador:** `build_project.py --draft`; trabajo por grupos de escenas con `--still`.
7. **QA:** revisor-qa → corregir → repetir. Preview a la persona (control).
8. **Final + publicación:** render final, QA final, estratega → `metadatos.md` y miniatura.
9. **Cierre y aprendizaje:** cada especialista que trabajó anota su lección en su bitácora. El feedback de la persona se registra textual en la bitácora del rol afectado (y en la regla vigente si es explícito).

## Mejora continua
- Tras cada video: retro breve (qué pidió la persona, qué cambió) → bitácoras.
- Periódicamente: `/actualizar-equipo` (cada rol investiga novedades de su materia y actualiza su bitácora con fuente y fecha). Sugiere a la persona programarlo semanalmente.
