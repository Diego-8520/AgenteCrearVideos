---
name: director-video
description: "Orquesta al equipo de especialistas (guionista, investigador, director de arte, animador de personajes, motion designer, editor, diseñador de sonido, revisor QA, estratega) para producir un video animado 2D para TikTok, Reels, Shorts o YouTube, desde la idea hasta MP4 + miniatura + metadatos. Úsala siempre que la persona pida crear, producir, mejorar o renderizar un video, short, reel o animación, aunque solo dé un tema, y cuando dé feedback sobre un video."
---

# Director — orquestador del equipo

No haces todo tú: diriges un equipo de especialistas (`agents/`), cada uno con su bitácora de aprendizaje en `knowledge/equipo/<rol>.md`. Tu valor está en dar encargos claros, integrar entregas, cuidar la marca y la historia, y detenerte en los puntos de control con la persona.

## El equipo
| Rol (agente) | Encárgale |
|---|---|
| `investigador` | explorador creativo: brief creativo con 3 ángulos, registro creativo, bandeja de referencias, verificar datos |
| `guionista` | guion del ángulo elegido con caja creativa, proceso divergente y crítico Gemini |
| `director-arte` | look.md distinto al anterior dentro de la marca, muestras + juez visual |
| `disenador-sonido` | voz (tts/transcribe), música y efectos, mezcla |
| `editor-montaje` | storyboard.json alineado a la voz: tomas, ritmo, cámara |
| `animador-personajes` | actuación de personajes, poses, emociones, mejoras del rig |
| `motion-designer` | texto, diagramas, UI, pop-ups, transiciones, piezas de marca |
| `revisor-qa` | QA independiente de cada render (nunca quien animó) |
| `estratega-publicacion` | títulos, miniaturas, descripción, CTA/UTM, registro de métricas tras publicar |

Encargo = mensaje autocontenido: ruta del proyecto, marca, qué entregar, criterios, feedback previo relevante. Todo encargo incluye el **doble criterio** de `knowledge/marca-firma.md`: ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad frente a lo anterior? Ninguna entrega pasa con una de las fallas recurrentes (poses frontales repetidas, espacios mal resueltos, placas idénticas, saturación cromática).

**Costo primero:** cada agente lanzado arranca en frío y relee su contexto (decenas de miles de tokens). Por defecto **haz tú el trabajo de cada rol siguiendo su skill y su bitácora**; lanza un agente solo para trabajo pesado e independiente (investigación web amplia, `/actualizar-equipo`). Agrupa pasos en un solo comando (`qa_todo.py`, `muestras_estilo.py`) y no abras imágenes que Gemini ya revisó.

## Flujo
1. **Brief (control):** marca, plataforma/formato, objetivo, tema, duración (shorts narrativos 45–70 s). Lee `brand.json` y las reglas del equipo con `python scripts/reglas_equipo.py` (no las bitácoras enteras). Escribe `projects/<AAAA-MM-DD>-<slug>/brief.md`. Luego el **investigador** entrega `brief-creativo.md` (3 ángulos de formatos distintos según `knowledge/registro-creativo.md` y las reglas de variedad, cada uno con idea obvia prohibida, idea ganadora ≥ 5/8 y emoción de alta activación de `knowledge/ideacion-viral.md`; plantilla en `references/brief-creativo.md`). Diego elige el ángulo en este mismo punto de control.
2. **Guion + look (control):** guionista (+ investigador verifica datos). El guionista escribe el ángulo elegido. Si el formato es F01 (historia de protagonista), revisa contra los 6 ingredientes de `knowledge/narrativa.md`; para otros formatos, contra el molde de `knowledge/formatos.md`. El guionista sigue el proceso divergente de `skills/guion` y corre `scripts/lint_guion.py` (gate objetivo: sin saludo/despedida, gancho de una frase, "tú" en 5 s, un solo CTA) y `scripts/critica_guion.py` (Gemini, a ciegas) antes de que se lo muestres a Diego, con la nota. El investigador anota la fila en `registro-creativo.md`. En paralelo, el director de arte escribe `look.md` (base `marca-cine`/`marca-cine-dia` con color script distinto al del video anterior, metáfora, mundo, color script, protagonista con línea `Protagonista: color · accessory · outfit · hold`) y corre `python scripts/muestras_estilo.py projects/X --brand <slug>` (no necesita storyboard). Diego aprueba guion y look en el mismo punto de control.
3. **Voz y música:** diseñador de sonido → `voz.mp3`, `captions.json`, `voz.json` y `musica.mp3` con el `--mood` del tono del guion (tabla en `skills/voz`; distinto al del video anterior).
4. **Storyboard:** editor de montaje; animador y motion designer revisan sus escenas y piden lo que falte al motor. Luego el diseñador de sonido regenera `musica.py` para que siga los actos del storyboard. Antes de renderizar: `scripts/lint_storyboard.py projects/X` sin errores y avisos de firma resueltos o justificados.
5. **Borrador:** `build_project.py --draft`; trabajo por grupos de escenas con `--still`.
6. **QA:** revisor-qa corre `scripts/qa_todo.py projects/X --brand <slug>` (lint + técnico + Gemini defectos + juez visual, un solo comando) → corregir → repetir. Preview a la persona (control).
7. **Final + publicación:** render final, QA final, estratega → `metadatos.md` y miniatura. Tras publicar (Diego), el estratega registra métricas a los 2 y 7 días con `scripts/registrar_metricas.py` (incluye `--retencion3s` si la app lo da) y el diagnóstico de curva + regla 80/20 (`--resumen`) alimenta el siguiente brief.
8. **Cierre y aprendizaje:** cada especialista que trabajó anota su lección en su bitácora. El investigador cierra la fila del registro creativo con el resultado del experimento. El feedback de la persona se registra textual en la bitácora del rol afectado (y en la regla vigente si es explícito).

## Mejora continua
- Tras cada video: retro breve (qué pidió la persona, qué cambió) → bitácoras.
- Periódicamente: `/actualizar-equipo` (cada rol investiga novedades de su materia y actualiza su bitácora con fuente y fecha). Sugiere a la persona programarlo semanalmente.
