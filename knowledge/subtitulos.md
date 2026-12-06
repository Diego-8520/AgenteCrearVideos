# Subtítulos — sistemas medidos y configuración

> **Regla vigente (directiva 2026-12-06, `directiva-2026-12.md`):** en el motor los subtítulos van siempre **debajo del torso**, en la banda baja (~0,71–0,82 H), por encima de la UI inferior; el encuadre sube cara y torso sobre ellos. Las posiciones medidas abajo quedan como referencia histórica: el motor ignora `position`.

Posiciones como fracción del alto (0 arriba). Nunca en el centro (ahí va la acción) ni por debajo de 0,80 (UI de la app).

| Sistema | Dónde aparece | Posición | Forma |
|---|---|---|---|
| **A. Karaoke arriba con palabra clave en caja** | explicativos UI, 2.5D, infografía (≈ 20 videos) | **0,17–0,22** | 1–6 palabras en 1–2 líneas; dichas/pendientes en gris, activa en blanco bold; **una palabra clave por frase** en caja (sólida de color de acento, o recuadro fino con tiradores tipo "selección"); minúsculas |
| **B. Una palabra con contorno** | narrativos con personaje cabezón (≈ 8) | **0,50–0,68** (sobre el cuerpo) | 1 palabra MAYÚS, bold cursiva, contorno negro grueso, color fijo (amarillo/blanco) |
| **C. Frase completa** | diálogos, neón con mascota (≈ 7) | **0,30** (diálogo) / **0,65** (neón) | frase acumulada, pequeña, sin caja; en neón la palabra activa en caja que alterna color por frase |
| Sin subtítulos | 5 videos | — | considerado peor práctica |

Capas adicionales frecuentes: titular-dato arriba (número grande + subtítulo pequeño), título-concepto persistente por bloque, pill-resumen inferior, marca de agua pequeña a ~0,70–0,77.

## Configuración en el motor
- Hoy: `brand.captions` (style karaoke/block, uppercase, activeColor, outline, background, position, maxWordsPerPage) + `storyboard.captions.position`. La banda por defecto en vertical es 0,30 (upper-middle) y las plantillas dibujan desde 0,40.
- Implementado: `storyboard.captions.style` = `keyword` (A), `word` (B), `phrase` (C), además de `karaoke`/`block`. Las palabras clave salen de `*palabra*` en el guion: `tts.py` las marca con U+2063 y el motor las pinta en caja. Las páginas cortan en pausas de fin de frase.
- Recomendación por estilo: `ui-oscuro` → A a 0,18; `cabezon` → B a 0,62; `neon-explicativo` → C a 0,65; diálogos → C a 0,30.
