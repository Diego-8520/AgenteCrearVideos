# Bitácora — Diseñador de sonido

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **~4 palabras/s y cero aire muerto** (Diego, directiva 2026-12-06): `[pausa]` 0,35 s; silencio > 0,5 s dentro de la voz bloquea (`audio_silence_check`); `tts.py` limpia la puntuación que corta frases.
- **Música `misterio` (72 BPM) funcionó para el objeto narrador nocturno** (audio-de-medianoche, aprobado). Campanita en cada "parada", golpe en "Esta vez no", tic en cada paso de chat.
- **Voz de la marca fija:** es-US-AlonsoNeural, +20 %, fx natural, sin recorte de comas. No cambiar la cadena de voz sin muestra A/B aprobada por Diego.
- **Sonoridad:** medir LUFS del MP4 final (no solo de voz.mp3): −14 ±1 LUFS, pico < −1 dBTP. La música va a −20 LUFS con `duckTo` 0,2 (no volver a 0,06).
- **Efectos:** todo sonido que la voz nombra se ancla a su palabra; los efectos de historia quedan 3–6 dB bajo la voz (`sfxGain` 2,0).
- **Lo que se mueve suena y lo que suena se mueve** (feedback de Diego sobre la barbería): toda acción nombrada lleva su sonido en la palabra exacta y todo sonido tiene algo que se mueve (`shake` sincronizado con la vibración). Si suena recargado, quitar primero los pops automáticos.
- **Variedad (2026-12-06):** música, pausas y efectos siguen el tono del guion (tabla en `skills/voz`). Nunca el mismo `--mood` dos videos seguidos. Ánimos nuevos: `misterio`, `jugueton`.
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? La música sigue los actos (`musica.py` lee `grade` del storyboard: escalones + respiros antes de los giros); pausas de voz y acentos sonoros marcan contrastes y transiciones sin competir con la voz. Nada de cama plana de principio a fin.

## Lecciones

### 2026-12-06 — Música que sigue la tensión
- Diego pidió que tono, cadencia y dinámica sigan la tensión y los cambios de escena. `musica.py` ahora lee los actos del storyboard (`grade`): escalones de intensidad + respiro de 0,6 s antes de hasta 3 giros. Se regenera después del storyboard.
- 2026-12-05, prueba-plantilla (feedback de Diego): voz es-CO-GonzaloNeural aprobada "por el momento". Mantener +10 % de velocidad; pendiente música y efectos para dar emoción.

### 2026-12-05 — Sonoridad mono→estéreo
- Voz normalizada en mono a −14 LUFS salía a −11,9 LUFS en el MP4 (Remotion duplica a estéreo: +3 LU). Corregido: tts.py normaliza ya en estéreo (aformat stereo antes del compresor). Verificar siempre LUFS del MP4, no solo de voz.mp3.

### 2026-12-06 — Diego elige voz Alonso
- Diego: "Usa la voz de alonso" → brand voice = es-US-AlonsoNeural. Alonso es más lento que Gonzalo (2,97 pal/s a +10 %); se fijó +20 % (3,2 pal/s). Mismo guion: 58,7 s → 65,7 s.
- Re-temporizado: mapear inicio de escena a la misma palabra en la voz nueva y escalar tiempos internos; anclar ítems de lista a su palabra exacta.

### 2026-12-06 — Feedback: "que se parezca más a la voz de los videos virales"
- tts.py ahora tiene `--fx viral` (pasa altos 85 Hz, −2,5 dB a 260 Hz, +3,5 dB a 3,2 kHz, brillo +2,5 dB desde 9 kHz, compresión 4:1) y `--tight` (silencios de comas ≤ 0,10 s). Fijados en brand.json (fx: viral, tight: 0.1). Ritmo: 3,21 → 3,44 pal/s (referencias TikTok 3,2–3,5).
- Pendiente para acercarse más: música de fondo + efectos de sonido (whoosh en cortes, "ding" de campanita), que también forman parte del sonido viral.

### 2026-12-06 — Diego prefiere la voz Alonso SIN procesado viral
- Diego: "La voz del segundo video me encantó… La voz de Alonso me encantó, deja esa." El preset fx viral + tight 0.1 NO le gustó tanto. Voz fija de la marca: es-US-AlonsoNeural, +20 %, fx natural, sin recorte de comas (3,33 pal/s).
- No volver a cambiar la cadena de voz sin muestra A/B aprobada por Diego. Para "sonar más viral", probar primero música + efectos, no EQ/compresión de la voz.

### 2026-12-06 — Música procedural por defecto (`scripts/musica.py`)
- Diego: si la música depende de que él la genere a mano (Flow Music no tiene API), no sirve. Ahora la música sale sola: numpy + ffmpeg, sin IA ni descargas ni licencias de terceros. Ánimos: calido, esperanza, tension, energico (ver `knowledge/musica.md`).
- Como no se puede escuchar, se verifica con números: ebur128 ≈ −20 LUFS (medido −19,6), pico ≈ −6 dBFS, energía casi toda en 250 Hz–2 kHz (2–5 kHz a −28/−38 dB del total, >5 kHz a −41/−53 dB) y croma del primer acorde = notas esperadas. Mezcla final del video con voz: −14,4 LUFS, pico −1,7 dBTP.
- Pendiente: que Diego la escuche y diga si el ánimo "calido" le gusta; si no, ajustar progresión/timbre antes de cambiar la voz.

### 2026-12-06 — Feedback Diego sobre la barbería: "la música casi ni se escucha" y "no hay sonidos que acompañen las escenas"
- `duckTo` por defecto 0,06 → 0,2 (la cama pasó de ≈ −45 dB a ≈ −35 dB en las pausas). No volver a 0,06.
- Nueva biblioteca procedural `scripts/sfx.py` (14 efectos) y reglas en `knowledge/sonido-efectos.md`. Todo sonido que la voz nombra (vibra, llama, escribe, puerta) se ancla a su palabra; whoosh/pop/golpe/burbuja los pone `anclar.py` solo.
- v3: Diego pidió los efectos más fuertes → `sfxGain` 2,0 por defecto en `anclar.py` (+6 dB). Con voz a −14 LUFS, los efectos de historia (vibración, llamada, puerta) deben quedar solo 3–6 dB por debajo de la voz, no 10+.

## Actualizaciones

## Fuentes que sigue
- EBU R128 / normas de sonoridad de plataformas
- bibliotecas libres: Pixabay Music, YouTube Audio Library
