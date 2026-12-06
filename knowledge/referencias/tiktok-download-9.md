# Referencia TikTok: `download-9` — "Formas poco éticas en las que los empresarios te sacan el dinero: el reloj inteligente y la aseguradora" (@finanz_ia)

> Referencia visual y de estructura. No copiar contenido. Misma cuenta y fórmula que `download-5/6/8`.

## 1. Datos
- Duración: 61,9 s · 576×1024 vertical · 30 fps.
- Cortes: 18 (17,46/min) · toma media 3,26 s · mediana 2,83 s · mín 1,0 s · máx 7,83 s.
- Cámara en movimiento: **99 %** (19 tramos, media 3,22 s, 79 % >2 s; **zoom-in 83,6 %**, zoom-out 8 %, pan 51,6 %; zoom 9,17 %/s; pan 0,059 alto/s). Push-in casi permanente.
- Voz: 200 palabras · 3,27 palabras/s · voz en el 89 % · 0 pausas · arranca en 0,0 s.
- Luz: brillo 0,40, contraste 0,27, saturación 0,34, ligeramente frío (r−b −0,02).

## 2. Tema y fórmula del guion
- Fórmula: **título de serie → tema concreto en exclamación ("Hoy, cómo tu reloj inteligente le está contando todo a tu aseguradora") → FASE 1/2/3 con nombre (La ilusión / El bloqueo / La sangría) → final irónico sin CTA explícito**.
- Gancho literal (0–3,7 s): "Formas poco éticas en las que los empresarios te sacan el fucking dinero." + (3,7–8 s) "¡Hoy, cómo tu fucking reloj inteligente le está contando todo a tu aseguradora!" Engancha porque señala un objeto que el espectador probablemente lleva puesto.
- Bloques:
  - 0–8 s: título (villano quemando billete con puro; reloj emitiendo ondas rojas).
  - 8–24 s: FASE 1 "La ilusión" (1 dedo): oficina "LIFE & HEALTH INSURANCE", reloj de regalo con cartel "¡GRATIS / 100 % DESCUENTO – SOLO HOY!", usuario feliz en la cinta de correr.
  - 24–42 s: FASE 2 "El bloqueo" (2 dedos): sala de vigilancia con monitores, usuario en la cama con láser rojo en la muñeca, estrés en la oficina con jefe rojo furioso, sofá con pizza.
  - 42–58 s: FASE 3 "La sangría" (3 dedos): datos biométricos en pantalla, sello rojo de "alto riesgo" en carpeta, globo "INSURANCE BILL" inflado con bomba.
  - 58–62 s: remate irónico: "…mientras tú sigues creyendo que el reloj era un regalo" (villano riendo con billetes detrás del usuario feliz que mira su reloj con lazo). Sin CTA verbal.

## 3. Estilo visual
- Familia: **ilustración cartoon tipo cómic (aspecto de imagen generada por IA)**, igual que `download-6/8`.
- Trazo: contorno negro grueso, sombreado de celda + degradados.
- Paleta: #1d1b25 y #404659 (oscuros azulados de oficina nocturna), #f0f3f3 (caras), #c3b7ac (beige), #98685f (madera/piel), #6786a1 (azul). Acentos: verde de gráficos y billetes, rojo de ondas/láser/alerta, dorado del reloj.
- Fondos: despacho de trading nocturno (recurrente, actúa como "base" del villano), recepción de aseguradora, gimnasio luminoso, sala de vigilancia con muro de monitores, dormitorio azul nocturno, oficina, salón desordenado, fondo rojo de "alarma".
- Luz: claroscuro, neones, brillo de pantallas, láser rojo; contraste día (víctima) vs noche (villano).
- Textura: ilustración densa, sin grano.

## 4. Personajes
- Villano: cabeza blanca, gorro negro, americana negra, guantes blancos, reloj dorado, puro con humo.
- Víctima: cabeza blanca con **pelo castaño desordenado**, camiseta gris, toalla al cuello; expresiones: confianza sudada, ojos abiertos de insomnio, pánico, pereza, ilusión.
- Secundarios: jefe con cabeza roja enfadada.
- Poses: contar dedos 1/2/3, presentar con la mano abierta, sostener el reloj, correr en cinta, tumbado en cama, sentado en sofá, golpear sello, inflar con bomba, mirar el reloj con ilusión.
- 1–2 personajes por toma.
- Movimiento: imagen fija + push-in.

## 5. Texto en pantalla y subtítulos
- Subtítulos **1 palabra por página**, ~0,40–0,50 de la altura, **amarillo-lima** bold con **contorno negro**, minúsculas, pequeños (~3,5 % de la altura).
- Sin rótulos de "FASE": la voz los nombra y la mano los cuenta.
- Texto diegético: "LIFE & HEALTH INSURANCE", "¡GRATIS / 100 % DESCUENTO – SOLO HOY!", "INSURANCE BILL".
- Marca de agua TikTok + "@finanz_ia" a la derecha en ~0,45–0,70.

## 6. Cámara y montaje
- Push-in en el 84 % de los frames (9,2 %/s) + pan en la mitad; tramos de ~3,2 s.
- Transiciones: **whip con desenfoque de movimiento** (abre el vídeo con un barrido borroso y entra al gimnasio con otro), fundido a negro corto al final de bloque (24,5 s, 42,5 s, 49,5 s).
- El plano final aparece estirado/deformado en la hoja de contactos (posible efecto de zoom/estiramiento; no confirmable).
- Imagen nueva cada ~3,3 s; palabra cada ~0,3 s.

## 7. Audio
- Voz masculina, español de España ("móvil" no aparece, pero "sofá", "cuota", "reetiqueta"), narrador cómplice, sin pausas: probable TTS.
- Música/efectos: no verificables.

## 8. Reproducible en nuestro motor
- Título → `hook` + `character` (cara `smirk`).
- Reloj con ondas → `icon` con DotRipple / ondas.
- "FASE 1/2/3 + nombre" → `title-card` o `list` (StepTag con subtítulo "La ilusión").
- Escenas → `character` + sets `office`, `room`, `night`; poses `run` (cinta), `sit`, `sleep`/cara `sleep`, `surprised`, `worried`, `celebrate`; víctima vs villano → `versus`.
- Globo "INSURANCE BILL" que se infla → `stat` con escala creciente.
- Remate → `quote`.
- Falta en el motor: (1) variaciones de personaje con pelo y ropa (víctima reconocible); (2) props: smartwatch con ondas, cinta de correr, cama, sofá, sello, globo con bomba, muro de monitores; (3) láser/rayo de datos; (4) whip-pan con desenfoque; (5) fundido a negro breve entre fases; (6) pose de contar dedos.

## 9. Copiar / Evitar
- Copiar: **nombrar las fases** con una palabra dramática ("La ilusión / El bloqueo / La sangría"): más memorable que "paso 1".
- Copiar: contraste de luz por personaje (villano en noche fría, víctima en día cálido).
- Copiar: final irónico que vuelve al objeto del gancho (el reloj con lazo de regalo) para cerrar el círculo.
- Copiar: push-in constante ~9 %/s con fundido corto a negro al cambiar de fase.
- Evitar: terminar sin CTA cuando el resto de la serie sí lo tiene; y la palabrota repetida dos veces en 8 s.
