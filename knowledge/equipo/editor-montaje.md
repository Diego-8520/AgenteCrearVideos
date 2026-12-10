# Bitácora — Editor y montajista

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Revisar transiciones en el mp4, cuadro por cuadro** (no en stills): `ffmpeg -vf "select='between(n,A,B)',tile=…"` alrededor de cada cambio de escena.
- **Sin fundido cruzado entre escenas distintas** (Diego 2026-12-10: "los frames se duplican en una milésima"): el crossfade superpone dos imágenes y dos subtítulos y se lee como fallo. Usa `iris`, `match`, `cut`, `wipe` o `zoom`. Tras una escena `route` con `dive`, la siguiente entra con `match`; antes, `pull` en la ruta.
- **Ninguna escena de información dura menos de 1,8 s** (Diego 2026-12-10: "entre el segundo 25 y 28 hay saltos… no se alcanza a ver qué muestra"). Una palabra-ancla como "Parada dos" no justifica una escena propia: se une a la escena siguiente con un rótulo (chip) o la escena se alarga hasta la frase siguiente. Solo un golpe tipográfico (kinetic) puede durar ~1 s. Lo que aparece en pantalla (chips, textos) debe quedar visible al menos 1 s antes del corte.
- **Duración y densidad** (feedback 2026-12-05): shorts de 45–70 s, 12–20 tomas, algo cambia cada ≤ 3 s, escenas con capas.
- **Lint antes de renderizar** (2026-12-06): `scripts/lint_storyboard.py` sin errores. En los videos ya hechos marcó `character` al 47-48 % (tope 40 %), tomas de hasta 6,5 s sin cambios, mismo set y variante que el anterior y colores hex.
- **Gancho visual en 3 planos** (feedback "mejora el gancho"): 0–6 s con 3 cortes y un cambio visual cada ~2 s.
- **Anclar a palabras** (`storyboard.src.json` + `anclar.py`), nunca temporizar a mano.
- **Gramática de planos** (2026-12-06, motor con `shot`/`shots`): al entrar a una locación nueva, plano `general` de ubicación; alternar escala (general → medio → primer plano → detalle), nunca el mismo plano más de 2 veces seguidas; mínimo 4 tipos de plano por video; corte interno (`shots`) cada 1,5–3 s en vez de escenas nuevas en la misma locación; `sobre-hombro` para conversaciones; `iris`/`match` (+ `focus`) para cambios de escena con intención. El lint lo vigila.

## Lecciones

### 2026-12-10 · audio-de-medianoche
- Escenas de 0,85 s para "Parada uno/dos" → "no se alcanza a ver". Unir con rótulo o alargar a la frase siguiente lo resolvió sin tocar la voz.
- Crossfade entre escenas distintas → doble imagen y doble subtítulo; `iris` y `match` lo reemplazan bien.
- 2026-12-05, prueba-plantilla (feedback de Diego): "demasiado corto, demasiado sencillo". 17 s y 5 escenas planas. Regla nueva: shorts de 45–70 s, 12–20 tomas, algo cambia cada ≤3 s, escenas con capas (fondo, personaje, pop-ups, texto).

### 2026-12-06 — Gancho visual en 3 planos
- 0–6 s con 3 cortes: logro (fachada + sello "El mejor pan de Cali") → whip a la amenaza (local oscuro, sacudida, sello rojo "Cerrado") → zoom a texto gigante "Y no es por el pan". Cambio visual cada ~2 s, como en TikTok (toma media 2,6–3 s).

## Actualizaciones

## Fuentes que sigue
- In the Blink of an Eye (W. Murch)
- knowledge/ritmo-y-retencion.md
