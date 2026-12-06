# Referencia Instagram: `su-efecto-dura-dos-minutos-y-puede-danarte-la-vista-durante-` — "Su efecto dura dos minutos… y puede dañarte la vista durante meses" (serie "Club Neurona")

> Referencia visual y de estructura. No copiar contenido. Tema sensible (drogas): solo se analiza la forma. Misma serie que `instagram-que-hay-de-verdad-dentro-del-tusi-spoile.md`, con un sistema de subtítulos distinto (karaoke con caja).

## 1. Datos
- Duración: 51,6 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes detectados: 1 (toma media 25,7 s). En realidad hay **~20 escenas** que cambian por fundido sobre el mismo fondo oscuro (cada ~2,5 s); el detector no las separa.
- Cámara en movimiento: 0 % (fija).
- Voz: 185 palabras · 3,7 palabras/s · voz en el 76 % · 3 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo **0,08** (el más oscuro del lote), contraste 0,15, saturación **0,88** (la más alta), neutro (r−b 0,01). Paleta: #060008 (64 %), #1f0922, #4d2342, #d94d5d, #e7d5cb, #54b0bf.

## 2. Guion
- Fórmula: **contraste "dura poco / daña mucho" → nombre → promesa ("te cuento qué le hace a tu cuerpo y por qué el peligro está en tus ojos") → origen histórico con dato curioso del nombre → efectos en cadena (vasos, tensión, pulso, calor, dolor) → "lo que casi nadie sabe" (retina) → peor caso (si se traga) → resumen triple poético → CTA envíaselo + sígueme + próximo episodio**.
- Gancho literal (0–3,9 s): "Su efecto dura dos minutos, y puede dañarte la vista durante meses." Engancha por la desproporción tiempo corto / daño largo, con ojo y cronómetro en pantalla.
- Bloques (título-concepto por escena): ¿SOLO 2 MINUTOS? (ojo + cronómetro) → 2 MINUTOS (la pupila se mancha) → POPPER (ampolla) → avatar con anillo de cuenta atrás 1:56 → 0:00 → PELIGRO (ojo) → 1867 (corazón) → ampolla "¡POP!" que se rompe → "POPPE…" (origen del nombre) → TUS TUBERÍAS / SE ABREN (vasos que se ensanchan) → CAE (medidor de tensión) + PULSO 70 → 120 → CALOR (chico rojo con termómetro) → DOLOR DE CABEZA / MAREO / DESMAYOS (chips que se apilan, el chico cae) → DATO OCULTO (ojo) → RETINA (fondo de ojo que se mancha) → MESES → PUEDE MATAR / OXÍGENO 98 % → 64 % → 41 % (glóbulos que se oscurecen) → PRISA (corazón + cabeza + ojo) → 2 MINUTOS → tarjeta CLUB NEURONA "Próximo episodio: CLORETILO".
- Giro: "Lo que casi nadie sabe, el popper puede dañar la retina."
- Remate: "Un corazón con prisa, una cabeza que late y unos ojos que pagan dos minutos." (reaparecen los tres íconos).
- CTA: "Mándaselo a quien cree que el popper no hace nada porque dura poco. Y sígueme. En el próximo, el cloretilo." + aviso "Vídeo divulgativo. No es una recomendación de consumo."

## 3. Estilo visual
- Familia: **flat vector neón nocturno** (misma serie): íconos grandes y limpios (ojo, corazón, ampolla, medidor, termómetro, glóbulos) + avatar humano flat simple.
- Trazo: sin contorno o contorno fino; sombras planas; brillos suaves.
- Paleta: fondo casi negro con halo radial magenta/morado; acentos rosa-rojo #d94d5d y cian #54b0bf alternando; blanco cálido.
- Fondos: liso con halo; partículas tipo estrellas tenues.
- Luz: glow alrededor del ícono central y de los títulos.
- Textura: no visible.

## 4. Personajes
- Avatar flat de chico joven (busto, sudadera morada, pelo castaño), usado como "tú": expresiones neutro → acalorado rojo con vapor → mareado → desmayado (cae de lado). Anillo de progreso alrededor del avatar como temporizador.
- Mascota-logo cerebro con gafas en la esquina inferior izquierda (~0,64–0,68 del alto) durante todo el vídeo, y grande en la tarjeta final.

## 5. Texto y subtítulos
- **Título-concepto arriba** (~0,18–0,19 del alto (corregido midiendo cuadro con rejilla)) en caja con borde neón (rosa, cian o rojo), tipografía display redondeada pixel: "2 MINUTOS", "POPPER", "1867", "CAE", "CALOR", "RETINA", "PRISA".
- **Subtítulo karaoke** abajo (~0,65–0,68 del alto) junto a la mascota: frase acumulativa en blanco bold, **palabra activa con caja sólida de color** (rosa o cian, alternando por frase); 1–8 palabras visibles.
- Rótulos internos: cifras grandes ("PULSO 120", "OXÍGENO 41 %", "1:56"), chips rojos apilados de síntomas, onomatopeya "¡POP!" amarilla.
- Marca de agua: mascota-logo; aviso legal pequeño al final.

## 6. Cámara y montaje
- Cámara fija; escenas por fundido/pop cada ~2,5 s.
- Animación intra-escena: cuenta atrás en anillo, aguja de medidor que cae, contador de pulso que sube, porcentaje de oxígeno que baja y glóbulos que cambian de rojo a marrón, mancha que crece en la pupila/retina, ampolla que estalla, chips que se apilan, personaje que cae.
- Bucle temático: ojo + cronómetro al inicio y al final ("2 MINUTOS").

## 7. Audio
- Voz masculina, español de España, rápida (3,7 p/s). TTS o locución: no confirmable.
- Música/efectos: no verificable (probable "pop").

## 8. Reproducible en el motor
- Ojo + cronómetro → `icon` (`eye`) + `overlay` "¿Solo 2 minutos?"; cronómetro → falta.
- Cuenta atrás en anillo → falta `timer`; aproximación `stat` (`from: 120`, `value: 0`, `suffix: " s"`).
- 1867 → `stat` o `title-card` (`index: "1867"`).
- ¡POP! → `kinetic` con onomatopeya + `icon`.
- Vasos que se ensanchan → falta.
- Tensión cae / pulso sube → `stat` (`from: 70`, `value: 120`, `label: "pulso"`) + falta gauge.
- Síntomas apilados → `list` (`items` con `at`) estilo chips.
- Chico acalorado / desmayado → `character` (cara `worried`, pose `fall`) — nuestro stickman, no avatar flat.
- Oxígeno 98 → 41 % → `stat` (`from: 98`, `value: 41`, `suffix: "%"`).
- Resumen triple → `list` de 3 íconos (`heart`, `brain`, `eye`).
- Tarjeta final → `cta` (`sub: "Próximo episodio: …"`).
- Estilo → `meta.style: neon`.
- Falta en el motor: (1) título-concepto en caja neón arriba como capa fija; (2) karaoke con caja de color alternante por frase; (3) gauge/medidor y timer circular; (4) mascota-logo fija; (5) avatar flat de busto con expresiones; (6) iconografía médica ilustrada (retina, glóbulos, vasos); (7) chips que se apilan; (8) aviso legal.

## 9. Copiar / Evitar
- Copiar: gancho de **desproporción numérica** ("dura 2 minutos… daña meses") con el número en pantalla.
- Copiar: un dato o contador animado por escena (pulso, oxígeno, cuenta atrás) para dar ritmo sin mover la cámara.
- Copiar: remate de tres partes que recupera los tres íconos clave, y cierre con el ícono del gancho.
- Copiar: tarjeta de serie con "Próximo episodio: X" para encadenar.
- Evitar: brillo medio 0,08: en móviles con brillo bajo se pierde; subir halo/fondo a ≥0,12.
