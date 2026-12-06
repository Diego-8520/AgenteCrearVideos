# Referencia Instagram: `es-el-spray-de-frio…` — "Cloretilo" (Club Neurona)

> Referencia visual y de estructura. No copiar contenido. Serie "Club Neurona": misma plantilla que `instagram-aqohdmlzxbkijuk9h9koaaksw4or8kzcwzakrimx` y `instagram-hay-una-pastilla-legal…`. **Muy cercano a nuestras plantillas `icon`/`stat`/`kinetic` con estilo `neon`.**

## 1. Datos
- Duración: 49,4 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 2 (2,43/min) · toma media 16,43 s. **El detector infra-cuenta**: el fondo negro es constante y las ~20 escenas cambian por sustitución/fundido de íconos (cambio visual real cada ~2–3 s).
- Cámara en movimiento: **0 %** (todo el movimiento lo hacen los elementos: pop, pulso, glow).
- Voz: 3,79 palabras/s · **0 pausas >0,5 s** · arranca en 0,0 s.
- Luz: brillo 0,083 (negro casi total), saturación 0,86. Paleta #060008, #220b25, #4c3250, #e5567d (rosa neón), #49cec9 (cian), #dee3ed.

## 2. Guion
- Fórmula: **objeto cotidiano inocente ("el spray de frío de los masajistas") + giro letal ("en una fiesta puede parar tu corazón") → nombre del producto → promesa ("te cuento qué hace en tu cerebro y por qué el que está en peligro es tu corazón") → historia breve (+100 años, anestesia) → dato físico (hierve a 12 °C → congela/quema) → efecto en cerebro (apagón, mareo, risa tonta, zumbido, 1 minuto) → "Lo que casi nadie sabe" (corazón hipersensible a adrenalina) → resumen en 3 frases ("Un frío que quema. Un apagón de un minuto. Y un corazón que puede no aguantar.") → CTA compartir + seguir + próximo episodio**.
- Gancho literal (0–4,5 s): "Es el spray de frío de los masajistas del fútbol. Y en una fiesta puede parar tu corazón." Visual: spray rociando un corazón rojo que se congela (rojo → rosa pálido → azul hielo), título "¿SOLO UN SPRAY?".
- Remate: tríada resumen + "Mándaselo a quien cree que el cloretilo es solo un spray. Y sígueme. En el próximo, las pastillas de éxtasis."

## 3. Estilo visual
- Familia: **flat neón sobre negro** (íconos planos con glow suave, sin contorno).
- Paleta: fondo negro violáceo con halo radial magenta/cian detrás del objeto; acentos rosa neón (#e5567d) y cian (#49cec9) alternados; rojo para peligro.
- Íconos: spray blanco con copo, corazón rojo, cerebro rosa con rayos (cronómetro radial 8 s→60 s), cama con paciente dormido (z z z), termómetro, brazo con piel congelada / quemadura, ecualizador de "volumen" que baja, chico en sudadera (busto), monitor ECG con "PULSO 75 → 110 → 152 → 223 → 0", copo que pasa de blanco a rojo.
- Luz: halo central detrás de cada ícono; el halo cambia de color con el estado (cian = frío, rosa = cerebro, rojo = peligro); flash rojo de pantalla en "pararlo" (36,5 s).

## 4. Personajes
- Mascota: **cerebro rosa con gafas** (pequeño, a la izquierda del subtítulo todo el vídeo; grande en la tarjeta final "CLUB NEURONA", guiña un ojo).
- Personaje flat secundario: chico con sudadera (busto) que muestra mareo (ojos entornados), risa ("JA JA JA" amarillo) y zumbido (ondas en los oídos); paciente acostado.
- Por toma: 0–1.

## 5. Texto y subtítulos
- Subtítulo frase completa acumulativa en **~0,65 del alto**, blanco bold pequeño; la palabra activa en **caja rellena alternando rosa y cian** (una frase rosa, la siguiente cian). 1–2 líneas.
- **Etiqueta-título arriba (~0,17 del alto)** en fuente pixel/arcade con borde neón, cambia por bloque: "¿SOLO UN SPRAY?", "CORAZÓN", "CLORETILO", "PELIGRO", "+100 AÑOS", "MUY POCO MARGEN", "HIERVE EN FRÍO", "12 °C", "QUEMADURA", "DE FRÍO", "APAGÓN", "DATO OCULTO", "ADRENALINA", "LA PRIMERA VEZ", "FRÍO", "NO AGUANTA".
- Chips secundarios: "MAREO", "RISA TONTA", "ZUMBIDO", "¡SUSTO!", "CARRERA" que se apilan.
- Números grandes: temporizador "1:00 → 0:28 → 0:00", termómetro "36° → 15° → 12°", "PULSO".
- Barra de margen "DORMIR | MARGEN | NO DESPERTAR" que se estrecha.
- Cierre: "Próximo episodio / PASTILLAS DE ÉXTASIS" + aviso legal mínimo "Vídeo divulgativo. No es una recomendación de consumo."

## 6. Cámara y montaje
- Cámara fija (0 %). Montaje por **sustitución de ícono en el centro** con fundido/pop cada ~2 s; transformaciones in situ (corazón cambia de color, ECG se descontrola, ecualizador baja).
- Flash de pantalla roja en el clímax; luego todo se apaga (corazón gris, ECG plano).
- Sin pausas en la voz: ritmo continuo de 3,8 p/s.

## 7. Audio
- Voz masculina, español de España ("te cuento", "mándaselo"), 3,79 p/s sin pausas, tono divulgativo rápido. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Spray → corazón congelado → `icon` (spray-can, heart) con cambio de color; `title` arriba vía `overlay`.
- "+100 años" → `stat` (`prefix` "+", `value` 100, `suffix` " años").
- Barra DORMIR / MARGEN / NO DESPERTAR → `chart` (barra apilada, no existe) o `versus`.
- Termómetro 36°→12° → `stat` (`from` 36, `value` 12, `suffix` "°").
- Mareo / risa / zumbido → `list` de chips o `character` (`face: worried`, pose `idle`) + `overlay`.
- Pulso 75→223→0 → `stat` encadenado; temporizador 1:00→0:00 → `stat` (formato mm:ss no soportado).
- Tríada final → `kinetic` (3 líneas).
- Cierre "Club Neurona / próximo episodio" → `cta` (`text`, `sub`) con mascota.
- Estilo → `neon`, `set.kind: none`, `camera.move: static`.
- Falta en el motor: (1) **mascota fija junto al subtítulo** durante todo el vídeo; (2) etiqueta-título superior por bloque con fuente pixel/neón; (3) **ícono que cambia de estado/color** (corazón rojo→hielo→gris) sin corte; (4) monitor ECG animado (línea que se acelera y aplana); (5) barra segmentada que se estrecha; (6) cronómetro mm:ss y radial; (7) flash de color de pantalla completa; (8) subtítulo con caja de color alternada por frase; (9) aviso legal pequeño en el CTA.

## 9. Copiar / Evitar
- Copiar: gancho **objeto cotidiano + consecuencia extrema** ("spray de masajista… puede parar tu corazón").
- Copiar: "Lo que casi nadie sabe" como bisagra a mitad para relanzar la atención.
- Copiar: **resumen en tríada** antes del CTA (frío / apagón / corazón).
- Copiar: CTA doble con anuncio del próximo episodio (serie con nombre: crea hábito).
- Copiar: un ícono central que cambia de estado como hilo visual (corazón).
- Evitar: brillo 0,08 + 0 pausas: añadir micro-pausas antes de la bisagra y algo de cámara (push leve) para no saturar.
