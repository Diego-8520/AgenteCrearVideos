# Referencia Instagram: `cualquier-museo-de-30-esquinas…` — "Teorema de la galería de arte"

> Referencia visual y de estructura. No copiar contenido. Mismo sistema de subtítulos y "explicador matemático" que `instagram-casi-un-tercio…`.

## 1. Datos
- Duración: 60,6 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 2 (1,98/min) · toma media 20,14 s · mediana 5,5 s · mín 5,07 s · máx 49,87 s. Prácticamente **un plano-secuencia** sobre un mismo modelo (el plano del museo) que cambia de estado.
- Cámara en movimiento: 43,9 % (24 tramos, media 1,11 s, 17 % >2 s; zoom-in 14,2 %, zoom-out 21,4 %, pan 27 %; zoom 1,6 %/s, pan 0,017 alto/s).
- Voz: 163 palabras · 2,75 palabras/s · voz en el 82 % · 8 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,19, contraste 0,21, saturación 0,69, frío (r−b −0,06).

## 2. Guion
- Fórmula: **"¿Sabías que…?" + afirmación universal sorprendente ("tenga la forma que tenga") → nombre del teorema → problema (un guardia no ve rincones) → demostración en 4 pasos (triangular, colorear con 3 colores, contar, poner guardias en un color) → caso límite (peine necesita los 10) → remate general ("un tercio de las esquinas lo ve todo")**.
- Gancho literal (0–3 s): "¿Sabías que cualquier museo de 30 esquinas se vigila entero con 10 guardias?" Número concreto + cualquier forma = reto mental.
- Bloques: 0–2 s guardia de cerca (zoom-out) · 2–7 s plano completo del museo con 10 guardias · 7–11 s "teorema de la galería de arte… se demuestra pintando" (esquinas con bolas de color) · 11–17 s un guardia y sus rayos de visión; un ladrón en un rincón oscuro · 17–22 s triangulación (líneas blancas que se dibujan) · 22–31 s colorear rojo/verde/azul, triángulo resaltado · 31–37 s esquinas se ordenan en tres filas: 10/10/10 o 11/11/8 · 37–45 s guardias en las esquinas azules, cada triángulo se ilumina · 45–50 s luz amarilla llena todo el museo, el ladrón queda expuesto · 50–55 s museo en forma de peine: cada diente necesita su guardia · 55–60 s vuelta al museo, guardias brillan.
- Remate: "Da igual los pasillos que tenga. Un tercio de las esquinas lo ve todo." CTA: no hay.

## 3. Estilo visual
- Familia: **3D isométrico "toy"/low-poly limpio** (maqueta con muros blancos, suelo de baldosas, personajes tipo juguete) con superposiciones gráficas 2D (líneas, puntos de color).
- Trazo: líneas blancas brillantes para la triangulación; muros con borde claro.
- Paleta: #070920 (fondo azul noche), #1f2655, #edb76a (suelo iluminado), #484c70, #87899c, #dfd8cb. Acentos: rojo, verde y azul puros (puntos de color), amarillo cálido para "zona vigilada".
- Fondos: vacío azul oscuro con rejilla tenue; el plano flota.
- Luz: suelo azul oscuro = no vigilado, naranja-amarillo = vigilado; conos de luz desde los guardias; glow en puntos.

## 4. Personajes
- Tipo: **guardias de juguete** (cabeza grande, gorra azul, uniforme azul, cuerpo pequeño; ~2 cabezas) y **ladrón** con antifaz y camiseta a rayas.
- Expresión: sonrisa simple (guardia); ladrón con antifaz (sin expresión visible).
- Poses: de pie, linterna en mano; el ladrón brilla en rosa cuando se esconde.
- Por toma: de 1 a 10 guardias, siempre pequeños (escala de maqueta).

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,19 del alto**; pasado gris, **activa blanco bold**, clave en **caja azul con borde** ("diez", "pintando", "rincón", "triángulos", "colores", "libre", "menos", "azul", "guardia", "oscuras", "peine", "tercio"). 1–6 palabras, 1–2 líneas.
- Contadores en chips oscuros junto a cada fila de color ("10 / 10 / 10" → "11 / 11 / 8") con número del color de la fila.
- No hay títulos ni marca de agua visibles.

## 6. Cámara y montaje
- Un único escenario; la cámara hace **zoom-out inicial** desde el guardia al plano completo, luego zoom-in a zonas (guardia, rincón, triángulo) y vuelve al general; pan/inclinación suave (perspectiva cambia).
- El "montaje" es de **estados**: el mismo plano pasa por modos (normal → puntos → triangulado → coloreado → contado → vigilado). Cambio visual cada 0,5–1 s.
- Corte solo para el caso del peine (50 s) y regreso (55 s).

## 7. Audio
- Voz masculina, español de España, 2,75 p/s, pausada y didáctica. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho → `hook` ("Cualquier museo de *30* esquinas… *10* guardias").
- Guardia/ladrón → `character` (`accessory: cap`), pero en escala maqueta (muy pequeños).
- Triangulación y coloreado → `diagram` (nodos = esquinas, `edges` = líneas) — solo aproxima; falta poder colorear nodos y rellenar triángulos.
- 10/10/10 vs 11/11/8 → `chart` (3 barras roja/verde/azul) o `list` numerada.
- Caso peine → `image` o `diagram` en fila.
- Remate → `kinetic`.
- Falta en el motor: (1) **escena "pizarra geométrica"**: polígono arbitrario + vértices coloreados + aristas que se dibujan + relleno de triángulos; (2) cambio de estado sobre el mismo dibujo sin corte (capas que se activan por tiempo); (3) conos de visión/luz y zona iluminada vs oscura; (4) cámara que hace zoom a una región de un diagrama y vuelve; (5) contadores agrupados por color.

## 9. Copiar / Evitar
- Copiar: **un solo escenario que evoluciona** para explicar una demostración: el espectador nunca pierde el contexto.
- Copiar: color = significado (oscuro = sin vigilar, amarillo = vigilado; rojo/verde/azul = clases).
- Copiar: incluir un "antagonista" mínimo (ladrón en el rincón) para que la abstracción tenga stakes.
- Copiar: cerrar con el caso límite que demuestra que la cota es justa (peine).
- Evitar: terminar sin CTA ni pregunta; añadir al menos "¿Lo sabías?" o "Sígueme para más teoremas".
