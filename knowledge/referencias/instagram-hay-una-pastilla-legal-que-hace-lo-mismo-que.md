# Referencia Instagram: `hay-una-pastilla-legal…` — "Metilfenidato vs cocaína: la misma pieza" (Club Neurona)

> Referencia visual y de estructura. No copiar contenido. Serie "Club Neurona": misma plantilla que `instagram-es-el-spray-de-frio…` y `instagram-aqohdmlzxbkijuk9h9koaaksw4or8kzcwzakrimx`. **El mejor ejemplo del lote de explicación científica con gráficos animados (curvas, porcentajes, barras).**

## 1. Datos
- Duración: 60,1 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 0 detectados (fondo negro constante); cambios visuales reales cada ~2–3 s por sustitución/fundido de gráficos (~22 escenas).
- Cámara en movimiento: **0 %**.
- Voz: 3,84 palabras/s · arranca en 0,0 s.
- Luz: brillo 0,083, saturación 0,88. Paleta #050008, #1e0823, #4a2a4c, #e2578e (rosa neón), #64bbae (cian/verde), #e8e0e7.

## 2. Guion
- Fórmula: **paradoja provocadora ("pastilla legal que hace lo mismo que la cocaína… y por eso funciona como medicina") → promesa con tiempo ("un minuto y entiendes…") + 2 preguntas abiertas → dato histórico (farmacias desde los 50) → rareza ("estimulante que calma") → mecanismo con metáfora (dopamina + bomba "transportador" que la recoge; ambas sustancias la tapan) → diferencia clave = velocidad (curvas: cocaína pico en 20 min vs pastilla 90 min) → matiz honesto ("Inofensiva no es": pulso, tensión, hambre, sueño, receta) → "Lo que casi nadie sabe" (no hace más listo: placebo; menos problemas con drogas) → resumen ("La misma pieza tapada. Lo que cambia es la velocidad.") → CTA seguir + próximo episodio ("algo que llevas en la mano: el móvil")**.
- Gancho literal (0–5 s): "Hay una pastilla legal que hace lo mismo que la cocaína, y es precisamente por eso por lo que funciona como medicina." Visual: pastilla blanca "= " bote rosa "COCAÍNA", título "LA MISMA PIEZA" → "LO MISMO" → "ES MEDICINA" (círculo verde en la pastilla).
- Remate: resumen en 2 frases + CTA serial con teaser concreto.

## 3. Estilo visual
- Familia: **flat neón sobre negro** (idéntica a `spray`): íconos planos con halo radial magenta/cian, fuente pixel/arcade en títulos.
- Elementos: pastilla blanca, bote "COCAÍNA" rosa, cerebro rosa con rayos (estimula) / anillo verde (calma), farmacia con cruz verde, calendario "1954", **embudo "TRANSPORTADOR"** con puntos amarillos de dopamina que va bajando de 100 % → 21 % al taparse, **gráfico de curvas tiempo/efecto** (cocaína rosa pico agudo; pastilla verde campana ancha; línea "MISMO PICO"), corazón + velocímetro "TENSIÓN" con "72 → 93 → 112 PPM", plato y cama tachados, receta "TU NOMBRE" → "OTRO NOMBRE", rejilla de 10 personitas, barras "PASTILLA vs PLACEBO" con "?" , línea descendente "PROBLEMAS CON DROGAS / TIEMPO MEDICADOS".
- Código de color: rosa = cocaína / peligro; verde = pastilla / medicina / bueno; cian = títulos neutros; rojo = alerta.

## 4. Personajes
- Mascota cerebro rosa con gafas junto al subtítulo todo el vídeo y grande en la tarjeta final "CLUB NEURONA" (guiña).
- Chico flat en sudadera (busto) con estrellas sobre la cabeza ("más listo") tachadas.
- Personitas-icono en rejilla (población del ensayo).

## 5. Texto y subtítulos
- Subtítulo frase acumulativa en **~0,65 del alto**, blanco bold pequeño, palabra activa en **caja rosa o cian alternando por frase**; mascota a la izquierda.
- **Etiqueta-título superior (~0,17 del alto)** en fuente pixel con borde neón, cambia por bloque: "LA MISMA PIEZA", "LO MISMO", "ES MEDICINA", "UNA Y OTRA", "MEDICINA / ENGANCHA", "METILFENIDATO", "DESDE 1954", "CALMA", "LA BOMBA", "TRANSPORTADOR", "ES LA PRISA", "20 MINUTOS", "90 MINUTOS", "LA VELOCIDAD", "LLEVA RECETA", "INOFENSIVA NO ES", "DATO OCULTO", "NO MÁS LISTO", "SOLO LO CREÍAN", "MENOS, NO MÁS", "TAPADA".
- Números vivos dentro del gráfico: "100 % → 93 → 79 → 64 → 50 → 36 → 21 %", "3 MIN → 90 MIN" (reloj del eje), "72 PPM → 112 PPM", "+0 %".
- Etiquetas pequeñas: "MEDICINA" (verde) / "ENGANCHA" (rojo) bajo cada objeto; círculo discontinuo rojo alrededor de la cocaína.
- Cierre: "Próximo episodio / EL MÓVIL" + aviso legal "Vídeo divulgativo. No es una recomendación de consumo."

## 6. Cámara y montaje
- Cámara fija. Montaje por **estados de un mismo gráfico** (el embudo se vacía; la curva se dibuja con contador de minutos; la segunda curva se superpone) y sustitución con fundido.
- El primer escenario (pastilla = cocaína) vuelve al final ("la misma pieza tapada") cerrando el círculo.

## 7. Audio
- Voz masculina, español de España, 3,84 p/s sin apenas pausas, divulgativa rápida. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Pastilla = cocaína → `versus` (sin `winner`, signo "=") o `icon` ×2.
- "Medicina / engancha" → `versus` con etiquetas verde/rojo.
- Desde 1954 → `stat` (`value` 1954, sin separador) o `icon` (calendar) con `label`.
- Embudo/transportador 100 %→21 % → `stat` (`from` 100, `value` 21, `suffix` " %") + `icon` (funnel); mejor un `diagram` animado (falta).
- **Curvas cocaína vs pastilla** → `chart` de línea con 2 series (no existe; es lo más valioso de copiar).
- Pulso 72→112 ppm + tensión → `stat` + `icon` (gauge).
- Pastilla vs placebo → `chart` (2 barras) / `versus`.
- Problemas con drogas ↓ → `chart` de línea descendente.
- Resumen → `kinetic` (2 líneas); cierre → `cta` con mascota.
- Estilo `neon`, `set.kind: none`, `camera.move: static`.
- Falta en el motor: (1) **gráfico de curvas (línea/campana) que se dibuja con contador en el eje**, 2 series superpuestas y línea de referencia; (2) embudo/bomba con partículas que disminuyen; (3) velocímetro/gauge animado; (4) rejilla de personitas (población); (5) etiqueta-título superior por bloque con fuente pixel; (6) mascota fija junto al subtítulo; (7) objeto con círculo discontinuo de alerta; (8) aviso legal en el CTA.

## 9. Copiar / Evitar
- Copiar: **paradoja en el gancho** ("lo mismo que la cocaína… y por eso es medicina") + "Un minuto y entiendes…" (promesa con duración).
- Copiar: **una metáfora mecánica única** (bomba que recoge, pieza tapada) reutilizada de principio a fin.
- Copiar: la diferencia clave mostrada como **dos curvas superpuestas** (velocidad, no cantidad).
- Copiar: matiz honesto "Inofensiva no es" antes del dato sorprendente: sube credibilidad.
- Copiar: teaser del próximo episodio con objeto cercano ("algo que llevas en la mano").
- Evitar: 3,8 p/s sin pausas con gráficos densos; dar 0,3–0,5 s de respiro al cambiar de gráfico.
