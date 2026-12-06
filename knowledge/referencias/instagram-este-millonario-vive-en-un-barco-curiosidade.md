# Referencia Instagram: `este-millonario-vive-en-un-barco…` — "Jubilarse en alta mar"

> Referencia visual y de estructura. No copiar contenido. Familia "stickman cabezón" (como `instagram-aqpw821o8j…`, `…onoda…`, `…este-hombre…`) en formato **curiosidad de dinero con números**. **Muy cercano a `character` + `stat` + `chart` + `list`.**

## 1. Datos
- Duración: 62,8 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 7 (6,69/min) · toma media 7,83 s · mediana 3,02 s. El detector infra-cuenta: hay ~15 cambios de escena reales, muchos por **fundido cruzado** (doble exposición visible a 2,0, 17,0, 33,5, 36,5, 42,5, 48,0, 55,0 s).
- Cámara en movimiento: 78,9 % (zoom-in 76,3 %, 2,74 %/s): push-in lento constante.
- Voz: 2,87 palabras/s · arranca en 0,0 s.
- Luz: brillo 0,59 (el más luminoso del grupo). Paleta #e9e1d6 (pared crema), #864e36 (madera), #3694d2 (mar/cielo), #97aec7, #151738 (traje azul marino), #d5a86c.

## 2. Guion
- Fórmula: **personaje-tipo ("este millonario") + decisión contraintuitiva ("vendió su casa y vive todo el año en cruceros") + razón paradójica ("le sale más barato") → pregunta puente ("¿Cómo le hace exactamente?") → desglose de gastos en tierra (lista con precios → TOTAL $4.500+) → truco (camarotes consecutivos, puntos, tarifas de viajero frecuente → <$3.000) → comparación (barras tierra vs crucero) → lista de beneficios (habitación, buffet, gimnasio, alberca, espectáculos, médico, limpieza) → rutina (baja al puerto, vuelve a subir) → ahorro +$1.500/mes → inversiones crecen → etiqueta final ("Lo llaman jubilarse en alta mar")**.
- Gancho literal (0–8 s): "Este millonario vendió su residencia y ahora vive todo el año en cruceros de lujo porque le sale muchísimo más barato que pagar renta en tierra firme." Visual: millonario sonriente con cofre de billetes, lluvia de billetes, cartel "SE VENDE" → "VENDIDO"; fundido a crucero con "365 DÍAS EN CRUCEROS".
- Remate: "Lo llaman jubilarse en alta mar." + titular "JUBILARSE EN ALTA MAR" con corona. CTA: no hay.
- Español latino (México: "lana", "feria", "alberca", "renta").

## 3. Estilo visual
- Familia: **stickman cabezón con contorno negro** sobre fondos cartoon simples con ligera textura/relieve (cubierta de madera con barandilla y mar, camarote crema con sofá, buffet, teatro con cortinas rojas y focos, muelle con crucero "OCEANIA").
- Paleta: azul cielo/mar + crema + madera; rojo (gasto) vs verde (ahorro) como código de color en números y barras.
- Destellos ✦ sobre objetos "premium" (chimenea del barco, buffet, cara feliz).

## 4. Personajes
- Tipo: cabeza blanca redonda grande con pelo negro tipo casco, cuerpo óvalo azul marino (traje) con corbata roja, piernas finas. Cambia de ropa según contexto: traje, albornoz azul (limpieza/camarote). Secundarios: médico de bata blanca con estetoscopio, camarero de tripulación con gorra, público del teatro de colores.
- Expresiones: ojos cerrados riendo (^ ^), sonrisa simple, ceño de cálculo, ojos muy abiertos + boca "O" (sorpresa al sumar), sonrisa pícara con dientes.
- Poses: de pie frontal, saludar/levantar puño, sostener cofre de billetes, sostener calculadora, sostener plato del buffet.
- Por toma: 1–3.

## 5. Texto y subtítulos
- **Una sola palabra** blanca bold cursiva con contorno negro en **~0,65 del alto** (sobre el cuerpo). Tildes a veces mal renderizadas ("ESPECTáCULOS").
- **Titular-dato arriba (~0,08–0,12 del alto)** en fuente redonda gruesa con contorno: "365 DÍAS / EN CRUCEROS" (amarillo), "BARATO / QUE PAGAR RENTA" (verde), "$4,500 / AL MES EN TIERRA" (rojo), "TODO / INCLUIDO" (amarillo), "+$1,500 / AHORRO CADA MES" (verde), "JUBILARSE / EN ALTA MAR" (amarillo). Palabra grande + subtítulo pequeño.
- Tarjetas informativas: **lista "CADA MES"** (cabecera roja; ítems con viñeta y precio en rojo que entran uno a uno al nombrarlos; fila TOTAL "$4,500+"); **gráfico de barras "AL MES"** (cabecera azul, barra roja TIERRA $4,500 vs verde CRUCERO $3,000 que crece); chips "CAMAROTE #701/#702/#703" apilándose; contador "PUNTOS 11,000 → 118,000 → 232,000 → 250,000"; estrella "VIAJERO FRECUENTE"; globo terráqueo con pines que se multiplican; panel "INVERSIONES" con línea verde ascendente; cartel "HOTEL" tachado; recibo "RENTA $4,500" tachado.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Push-in lento constante (2,7 %/s) en planos de personaje; tarjetas de lista/gráfico ocupan pantalla completa con fondo crema.
- Transición dominante: **fundido cruzado** (~0,5 s); cortes secos en las tarjetas.
- Cambio visual cada ~1–2 s por aparición de chips/números en pop.

## 7. Audio
- Voz masculina, español latino (mexicano), 2,87 p/s, tono de curiosidad entusiasta. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho → `character` (`face: happy`, pose `celebrate`) + `overlay` "365 días en cruceros"; o `hook`.
- "Cada mes" con precios → **`list`** (ítems con `at` sincronizados a la voz; falta columna de valor a la derecha y fila TOTAL).
- Tierra vs crucero → **`chart`** (2 barras, colores rojo/verde) o `versus` (`winner: right`).
- Puntos 11.000→250.000 → `stat` (`from`/`value`, `label` "puntos").
- "+$1.500 ahorro cada mes" → `stat` (`prefix` "+$", `value` 1500).
- Inversiones crecen → `chart` de línea (no existe) o `icon` (trending-up).
- Beneficios (buffet, gimnasio, médico…) → `list` o secuencia de `icon` con `label`.
- Cierre → `title-card` "Jubilarse en alta mar" / `quote`.
- Estilo `flat-ink`, `set.kind: city`/`room`, `camera.move: push`, `transitionIn: fade`.
- Falta en el motor: (1) **titular-dato superior** (número grande + subtítulo, color semántico) superpuesto a una escena de personaje; (2) lista con columna de precio + fila TOTAL; (3) chips que se apilan (camarotes); (4) props sostenidos (cofre de billetes, calculadora, plato); (5) lluvia de billetes / partículas; (6) escenarios crucero, cubierta, buffet, teatro; (7) cambio de vestuario del mismo personaje; (8) globo con pines que aparecen; (9) gráfico de línea ascendente.

## 9. Copiar / Evitar
- Copiar: gancho **"Este [arquetipo] hizo [decisión rara] porque [razón paradójica]"** + pregunta puente "¿Cómo le hace exactamente?" a los 8 s.
- Copiar: **desglose numérico que entra ítem a ítem al ritmo de la voz** y cierra con TOTAL; luego barra comparativa rojo vs verde.
- Copiar: código de color constante: rojo = gasto, verde = ahorro, amarillo = titular positivo.
- Copiar: cerrar con **etiqueta nombrable** ("Lo llaman jubilarse en alta mar") como frase-título.
- Evitar: sin CTA; afirmaciones financieras no verificables (para nuestro contenido, citar fuente o marcar como ejemplo).
