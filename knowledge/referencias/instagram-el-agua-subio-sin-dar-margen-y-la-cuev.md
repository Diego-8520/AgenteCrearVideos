# Referencia Instagram: `el-agua-subio-sin-dar-margen…` — "Mossdale Caverns 1967" (ruleta de tragedias)

> Referencia visual y de estructura. No copiar contenido. Serie "ruleta de tragedias" (#soyconocimiento según el nombre del archivo).

## 1. Datos
- Duración: 74,1 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 22 (17,8/min) · toma media 3,22 s · mediana 3,23 s · mín 0,9 s · máx 7,03 s.
- Cámara en movimiento: **73,9 %** (33 tramos, media 1,66 s, 36 % >2 s; zoom-in 57,4 %, zoom-out 11,9 %, pan 51,2 %; zoom 4,2 %/s, pan 0,026 alto/s): cámara siempre deslizándose.
- Voz: 169 palabras · **2,35 palabras/s** (lenta) · voz en el 83 % · 10 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,29, contraste 0,17, saturación 0,50, cálido (r−b 0,10).

## 2. Guion
- Fórmula: **ritual de serie ("¡Gírala, gírala! … Veamos qué tragedia sale hoy") → ruleta/carrusel que se detiene en un caso → fecha y lugar → personajes entran → complicación (agua sube) → atrapados → desenlace trágico → epílogo/lección**.
- Gancho literal (0–3 s): "¡Gírala, gírala! Cada vez más despacio." Visual: carrusel horizontal de "cartas" de cuevas (Bushman's, Nutty Putty, Peak Cavern, Sand Cave, Eagle's Nest…) con aguja naranja; frena y se ilumina "MOSSDALE CAVERNS: 1967". Engancha por azar/sorteo (¿qué saldrá?) y formato serial.
- Bloques: 0–7 s ruleta · 7–15 s 1967, Yorkshire: seis espeleólogos caminan en fila hacia la entrada · 15–18 s corte transversal del sistema de cuevas (perfil blanco con galerías marrones) y luces de los cascos avanzando · 18–22 s fila de mineros arrastrándose en túnel con linterna · 22–25 s exterior: nubes se oscurecen, empieza a llover · 25–33 s "Marathon Crawl": arrastrándose, de espaldas, alejándose · 33–37 s agua entra por la entrada; en el corte transversal el agua azul baja por las galerías · 37–41 s caras de pánico (boca abierta) · 41–47 s túnel inundándose, luces bajo el agua, túnel vacío · 47–58 s rescatistas bajo la lluvia, en la entrada oscura · 58–74 s cartel "DANGER", corte transversal que se llena de agua, alejamiento de la entrada.
- Remate: "convirtió la exploración en una trampa mortal." CTA: no hay (cierra con zoom-out lento a la entrada y fundido a negro).

## 3. Estilo visual
- Familia: **personajes estilo "Cyanide & Happiness"** (cabezón 2D con contorno grueso) dentro de **escenarios 3D cel-shaded** (hierba, piedras, árboles con contorno negro).
- Trazo: contorno negro/morado grueso en personajes; contorno fino en el escenario.
- Paleta: #0f0b0a, #2b251e (túnel oscuro), #534e25, #91982c (hierba), #c6baab (roca clara), #736f6c. Acentos: cascos rojo, amarillo, azul, naranja, verde; agua azul.
- Fondos: ladera verde de Yorkshire con muros de piedra seca y pinos, entrada de cueva con cadenas, túnel cilíndrico, **corte transversal** tipo infografía (roca blanca, galerías marrones, agua azul).
- Luz: haz de linterna del casco (cono cálido), túnel en penumbra, lluvia en exterior; viñeta.

## 4. Personajes
- Tipo: **cabezón minimalista**: cabeza circular grande color piel, ojos de punto, boca línea, cuerpo de color (cada uno un color: verde, azul, granate, gris, amarillo, marrón), brazos y piernas de línea fina; casco de minero de color con linterna. Proporción ~2,5 cabezas.
- Expresiones: ceño fruncido determinado, boca ondulada (nervios), ojos muy abiertos + boca "O" (pánico); rescatistas con casco blanco, serios.
- Poses: caminar en fila, arrastrarse (solo cabeza y hombros visibles), de pie.
- Por toma: 1–6. Diferenciados por color de casco/cuerpo.

## 5. Texto y subtítulos
- **No hay subtítulos** en todo el vídeo.
- Texto solo diegético: etiquetas bajo las cartas de la ruleta (blanco, la elegida en naranja), cartel "DANGER" en el escenario.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Cámara casi siempre en movimiento (74 %): travelings laterales sobre el paisaje, push-in a la entrada, seguimiento por el túnel; zoom 4,2 %/s, pan 0,026 alto/s (de los más rápidos del lote).
- Cortes cada ~3,2 s alternando exterior (luz) / túnel (oscuro) / corte transversal (mapa): ritmo de 3 "capas" de lectura.
- Transiciones: cortes secos; fundido a negro al morir el último personaje (47,5 s) y al final.
- El corte transversal se reutiliza 4 veces como mapa de progreso (luces avanzan, agua baja, galerías se llenan).

## 7. Audio
- Voz masculina, español (posiblemente latino neutro), 2,35 p/s, solemne, con pausas; la apertura "¡Gírala, gírala!" es más enérgica. TTS no confirmable.
- Música / efectos: no verificable (por la imagen, lluvia y agua; no confirmado).

## 8. Reproducible en el motor
- Ruleta de casos → falta (carrusel con aguja y frenado); aproximable con `list` que se desplaza.
- Fila de personajes caminando → `character` (3 máx. por toma; `walk` con `toX`, `accessory: helmet`, `color` distinto cada uno), `set.kind: ground`.
- Arrastrarse en túnel → falta pose `crawl`; usar `character` con escala grande y `set.kind: night`.
- Caras de pánico → `character` `face: surprised`/`worried` en primer plano (`charScale` alto).
- Corte transversal de cuevas → `diagram` (`layout` libre no existe) — mejor un componente nuevo de "mapa/corte" con relleno progresivo.
- Cartel "DANGER" → `icon` (triangle-alert) con `label`.
- Falta en el motor: (1) **ruleta/carrusel de selección**; (2) pose `crawl` y planos de solo cabeza+hombros; (3) **mapa en corte transversal con relleno de agua progresivo**; (4) linterna/cono de luz y oscuridad; (5) lluvia; (6) más de 3 personajes en fila (6 aquí); (7) travelings continuos sobre escenarios largos.

## 9. Copiar / Evitar
- Copiar: **ritual de apertura de serie** (girar la ruleta) que crea expectativa y reconocimiento entre episodios.
- Copiar: alternar tres capas visuales (exterior / interior / mapa) cada ~3 s para orientar al espectador en una historia espacial.
- Copiar: un color por personaje para seguir a cada uno sin nombres.
- Copiar: el mapa que se llena (agua) como reloj visual del desenlace.
- Evitar: sin subtítulos y con 2,35 p/s se pierde a quien ve sin sonido; añadir subtítulos aunque el estilo sea minimalista; añadir CTA.
