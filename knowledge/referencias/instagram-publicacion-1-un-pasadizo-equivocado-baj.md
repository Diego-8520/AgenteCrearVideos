# Referencia Instagram: `publicacion-1-un-pasadizo-equivocado-bajo-tierra-y-un-rescat` — "Nutty Putty: un pasadizo equivocado bajo tierra"

> Referencia visual y de estructura. No copiar contenido. Serie con `instagram-publicacion-3-eagles-nest-sink-florida-2.md` (mismo formato de "ruleta de tragedias").

## 1. Datos
- Duración: 72,7 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 23 (19,0/min) · toma media 3,02 s · mediana 2,77 s · mín 1,3 s · máx 7,2 s.
- Cámara en movimiento: 71,9 % (31 tramos, media 1,68 s, 42 % de tramos >2 s; zoom-in 58,2 %, zoom-out 8,1 %, pan 45,2 %; zoom 2,23 %/s, pan 0,029 alto/s). Push-in lento casi constante.
- Voz: 188 palabras · 2,67 palabras/s · voz en el 83 % · 8 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,25, contraste 0,16, saturación 0,62, muy cálido (r−b 0,18). Paleta: #170d09, #664224, #2d2323, #ac6f31, #dfab86, #897a7b.

## 2. Guion
- Fórmula: **ruleta/selector de casos ("¡Gírala! … veamos qué tragedia sale hoy") → nombre del caso → crónica cronológica (quién, cuándo, dónde) → error → empeora → intento de rescate → fallo → desenlace → epílogo (sellaron la cueva)**. Sin CTA hablado.
- Gancho literal (0–6,3 s): "¡Gírala, gírala! Cada vez más despacio. Veamos qué tragedia sale hoy." + carrusel de cuevas ilustradas que gira y frena en "NUTTY PUTTY". Engancha por el formato de juego/azar (serie) y la palabra "tragedia".
- Bloques: 0–7 ruleta; 7–17 llegada en familia (atardecer, sendero, personajes con casco); 17–27 entra al agujero, túnel en primera persona; 27–40 corte transversal del terreno: se mete por la grieta equivocada y queda cabeza abajo (planos invertidos, cara apretada); 40–46 hermano tira de las piernas; 46–55 rescatistas naranjas, túneles, poleas; 55–59 el anclaje falla (cuerda rota, cara de pánico); 59–65 28 horas: campamento de rescate, grieta que se oscurece; 65–72,7 sellan con hormigón (corte transversal que se rellena de gris) y roca con placa.
- Giro: "un anclaje falló y volvió a deslizarse hacia abajo".
- Remate: "sellaron esa zona con hormigón para siempre." (plano de la roca-placa, zoom-out final).
- CTA: no hay.

## 3. Estilo visual
- Familia: **cartoon 2D "cabeza redonda" con fondos 2.5D pintados** (personajes estilo stickman engordado: cabeza grande, cuerpo de cápsula, piernas palo).
- Trazo: contorno negro-morado grueso en personajes; fondos con texturas pintadas (roca, tierra con estratos).
- Paleta: atardecer naranja-lila (#dfab86 / lila), tierra ocre #ac6f31, interiores de cueva marrón oscuro #170d09 con foco de linterna; rescatistas naranja intenso con casco rojo.
- Fondos: desierto de Utah con pinos low-poly, cueva en primera persona (túnel con viñeta circular), **corte transversal del terreno (estratos con grieta)**, campamento nocturno con tiendas.
- Luz: haz de linterna frontal (cono de luz volumétrico), viñeta muy fuerte, oscuridad casi total en el clímax.
- Textura: grano/ruido pintado en roca y tierra.

## 4. Personajes
- Tipo: cabeza circular color piel (~35 % de la altura), cuerpo cápsula gris/naranja, piernas y brazos de palo, manos círculo; casco con linterna frontal; correa cruzada al pecho con bolsa.
- Expresiones: ojos entrecerrados neutros, sonrisa ^^ (al llegar), >_< apretado (atascado), boca ondulada de angustia, ojos enormes con pupila pequeña (pánico), ojos espirales cuando se desliza.
- Poses: caminar en fila, gatear (vista trasera en túnel), cabeza abajo inmóvil, tirar con los brazos, brazos arriba sujetando cuerda, arrodillado junto al agujero.
- Por toma: 1–3; planos de grupo con 8–12 rescatistas (clones naranjas).
- Movimiento: mínimo (respiración, parpadeo, cambio de cara); el movimiento lo da la cámara.

## 5. Texto y subtítulos
- **Sin subtítulos** en todo el vídeo (no visibles). Solo texto en la ruleta inicial: rótulos condensados en mayúsculas bajo cada cueva ("MOSSDALE: 6 VICTIMS", "NUTTY PUTTY: J.E.J.") con la seleccionada en naranja, y puntero vertical naranja.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Push-in lento (2,2 %/s) en casi todas las tomas; paneos para seguir personajes.
- **Primera persona** dentro del túnel con viñeta circular (sensación de claustrofobia).
- **Plano de corte transversal** con zoom-in progresivo hasta la cara invertida (27–34 s) y luego plano cenital/invertido del atrapado: la cámara gira 180° respecto a la convención.
- Ruleta inicial: carrusel horizontal con desenfoque de movimiento que frena.
- Transiciones: cortes secos y fundido a negro (65 s).

## 7. Audio
- Voz masculina, español de España, tono de crónica/documental pausado (2,67 p/s, 8 pausas). TTS o locución: no confirmable.
- Música/efectos: no verificable (probable "tic-tic" de ruleta al inicio).

## 8. Reproducible en el motor
- Ruleta de casos → falta template `carousel/wheel` (ítems que pasan y frenan en uno); aproximación `list` con resaltado.
- Llegada en familia → `character` 3 personajes, pose `walk` con `toX`, `set.kind: street` (falta desierto al atardecer), accesorio `helmet`.
- Entrar al agujero / túnel → falta POV con viñeta; `set.kind: night` + `camera.move: push`.
- Corte transversal con grieta → `diagram` no sirve; falta template `cross-section` (capas de terreno + camino + personaje).
- Atascado cabeza abajo → falta rotación de personaje (`rotate` en `keys` de cámara invertiría todo); falta pose invertida; caras `worried`/`dead`.
- Rescatistas con cuerda → `character` pose `celebrate` (brazos arriba) como aproximación; cara `angry`.
- Sellado con hormigón → `cross-section` con relleno animado.
- Falta en el motor: (1) personaje cabeza grande + cuerpo cápsula con contorno; (2) linterna/cono de luz y viñeta fuerte; (3) fondos de exterior natural (desierto, campamento) y cueva; (4) cortes transversales de terreno; (5) carrusel/ruleta; (6) rotación arbitraria del personaje; (7) caras de pánico/esfuerzo.

## 9. Copiar / Evitar
- Copiar: formato serie con mecánica de azar al inicio ("gírala… qué sale hoy") — idéntico en cada episodio, crea hábito.
- Copiar: alternar plano narrativo y **corte transversal explicativo** para que se entienda la geografía del problema.
- Copiar: oscurecer progresivamente la paleta según empeora la situación (atardecer → cueva → negro).
- Evitar: vídeo sin subtítulos (pierde a quien ve sin sonido); añadir al menos palabras clave.
- Evitar: cerrar sin CTA ni pregunta; en serie conviene "sígueme para la próxima tragedia".
