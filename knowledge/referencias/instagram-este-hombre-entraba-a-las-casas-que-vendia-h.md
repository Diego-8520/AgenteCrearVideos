# Referencia Instagram: `este-hombre-entraba-a-las-casas…` — "Movía cada mueble 3 cm"

> Referencia visual y de estructura. No copiar contenido. Familia "stickman cabezón" (como `instagram-aqpw821o8j…` y `instagram-el-teniente-hiroo-onoda…`) pero en versión **sitcom de casa** con montaje rápido. **El de ritmo más alto del lote.**

## 1. Datos
- Duración: 76,4 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 35 (**27,5/min**) · toma media 2,12 s · mediana 1,93 s.
- Cámara en movimiento: **89 %** (zoom-in 72,2 %, pan 78,6 %, 4,23 %/s): push-in + paneo lento en casi toda toma.
- Voz: 3,35 palabras/s · arranca en 0,0 s.
- Luz: brillo 0,51, cálido (r−b 0,215). Paleta #7f4d28 (madera), #d3bb97 (pared crema), #2c2023, #c17843 (sofá naranja), #848578 (verde salvia), #e7e1d8.

## 2. Guion
- Fórmula: **acción extraña y concreta repetida ("todas las noches… movía cada mueble 3 cm a la izquierda") → nadie lo nota (pregunta retórica: "¿quién mide su sillón?") → efecto acumulado (nevera tapa la puerta, papá cree que enloquece) → autoridad se ríe (policía) → la familia se defiende (cerrojos) → escalada (cama pegada a la pared) → susto nocturno (3:00, algo se arrastra) → vigilancia fallida (se duerme y despierta movido "con él encima") → rendición (venden a la mitad) → giro: el comprador es el mismo hombre que les vendió la casa y guardó copia de la llave → moraleja cínica ("le salió más barato")**.
- Gancho literal (0–6 s): "Todas las noches, este hombre entraba a una casa y movía cada mueble 3 centímetros a la izquierda." Visual: ladrón con antifaz, bigote y linterna abre la puerta de noche → sofá empujado → cinta métrica "3 CM" → primer plano del ladrón sonriendo.
- Remate: "Un mes moviendo muebles le salió más barato que comprar la casa completa." CTA: no hay.
- Español latino (México: "cobija", "bat", "no más", "patrulla").

## 3. Estilo visual
- Familia: **stickman cabezón con contorno negro** en **escenarios 2,5D tipo sitcom** (salón con sofá naranja, alfombra de rombos, librería, ventana con montes; cocina con nevera y azulejos; dormitorio; fachada con jardín y valla blanca), texturas suaves e iluminación cálida.
- Paleta cálida retro: naranja, crema, salvia, madera; noche azul en la ventana.
- Props clave que funcionan como "rótulos": **cinta métrica amarilla "3 CM"** (motivo recurrente ×4), despertador "3:00", cartel "SE VENDE $2,000,000" tachado → "$1,000,000", "CONTRATO DE COMPRA", pizarra del policía "EL LADRÓN… ← 3 cm jaja", calendario "MES 1" con días tachados con X rojas, llave dorada con destello.
- Pared con garabatos "3 cm, ¡¿izquierda?! ¿YO?" detrás del papá enloquecido.

## 4. Personajes
- Tipo: cabeza blanca redonda grande, cuerpo óvalo/pera de color, extremidades de línea fina, manos de bolita blanca. Diferenciados por color de cuerpo y accesorio: **ladrón** (cuerpo verde oliva, antifaz negro, bigote, bufanda roja; luego traje marrón con corbata amarilla), **papá** (verde salvia/pijama de rayas azules, gafas, pelo castaño), **mamá** (cuerpo marrón alto, moño, rulos de noche), **hija** (pelo castaño largo, vestido mostaza), **policía** (gorra azul, bigote gris, lupa).
- Expresiones muy ricas: ojos en espiral + cinta amarilla enrollada (locura), lágrimas a chorro, boca "O", risa con ojos cerrados (policía), sonrisa malvada, ceño, Z Z Z de sueño, sudor.
- Poses: empujar mueble (con nubecitas de polvo), señalar, sostener cartel/pizarra delante del cuerpo, sostener bate, sentarse en sofá, acostarse, cargar maletas, entregar llave.
- Por toma: 1–4 (familia completa en planos de conjunto).

## 5. Texto y subtítulos
- **Una sola palabra** blanca bold cursiva con contorno negro, en **~0,62–0,65 del alto**, centrada (encima del cuerpo). Acentos mal renderizados ("MAñANA", "ARRASTRáNDOSE").
- Texto diegético como gráfico informativo (cinta, carteles, calendario, pizarra) en vez de títulos superpuestos.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Corte cada ~2 s; casi todos con **push-in + pan** suave (89 % del tiempo en movimiento).
- Gramática de sitcom: plano general del salón ↔ plano detalle (pata del sofá + cinta) ↔ primer plano de cara (reacción). El detalle "3 CM" se repite como **plano-motivo** (4,5 s, 53,5 s).
- Plano final quieto del villano en el sofá con la llave = cierre visual.

## 7. Audio
- Voz masculina, español latino, 3,35 p/s, tono de cuentacuentos con ironía; una cita en estilo directo (policía). TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho → `character` (ladrón: `accessory: glasses` aprox. antifaz no existe), pose `walk`, `set.kind: night`/`street`.
- Salón → `set.kind: room`; familia → `character` ×3 (máx.) con `face: worried`/`sad`/`surprised`, poses `facepalm`, `shrug`, `sit`.
- Policía riéndose → `character` (`accessory: cap`) pose `point`, `face: happy`, `say: "¿3 centímetros?"`.
- Cinta "3 CM" → `stat` (`value` 3, `suffix` " cm") o `icon` (ruler) con `label`.
- Despertador 3:00 → `icon` (alarm-clock) con `label` "3:00".
- "SE VENDE $2.000.000 → $1.000.000" → `stat` (`from` 2000000, `value` 1000000, `prefix` "$") o `versus`.
- Calendario "MES 1" tachado → falta; aprox. `stat` (`value` 30, `suffix` " días").
- Giro final (comprador = mismo hombre) → `character` + `say`; cierre → `quote` con la moraleja.
- Falta en el motor: (1) **plano detalle / primer plano de cara** (cambiar escala/encuadre por toma con `charScale` muy alto y recorte); (2) props sostenidos (cartel, pizarra, bate, maletas, llave, lupa); (3) accesorios antifaz, bigote, bufanda, moño/rulos; (4) muebles como objetos movibles (sofá, cama, nevera) en `room`; (5) cartel de precio tachado; (6) calendario con X que se van marcando; (7) ojos en espiral y lágrimas a chorro; (8) más de 3 personajes; (9) cámara push+pan combinada por toma.

## 9. Copiar / Evitar
- Copiar: **acción absurda + número pequeño y concreto** (3 cm) como gancho y motivo visual repetido.
- Copiar: escalada por **acumulación de lo mismo** (cada noche un poco más) con un plano-motivo que vuelve (cinta métrica).
- Copiar: **giro final que recontextualiza todo** (el vendedor guardó la llave) + moraleja de una línea.
- Copiar: contar con props-rótulo diegéticos (carteles, calendario, pizarra) en vez de texto flotante.
- Copiar: ritmo de corte ~2 s con push-in constante para historias de 60–80 s.
- Evitar: sin CTA; tildes mal renderizadas en subtítulos.
