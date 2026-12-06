# Referencia Instagram: `casi-un-tercio-de-los-numeros…` — "Ley de Benford"

> Referencia visual y de estructura. No copiar contenido. Mismo sistema de subtítulos que `instagram-1-palta…` y `instagram-aprieta-una-marraqueta…` y `instagram-cualquier-museo…`.

## 1. Datos
- Duración: 55,2 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 3 (3,26/min) · toma media 13,78 s · mediana 10,92 s · mín 7,2 s · máx 26,1 s.
- Cámara en movimiento: 28,9 % (25 tramos, media 0,64 s; zoom-in 8,2 %, zoom-out 6,3 %, pan 23,8 %; zoom 1,1 %/s, pan 0,018 alto/s).
- Voz: 157 palabras · 2,91 palabras/s · voz en el 82 % · 11 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,18, contraste 0,19, saturación 0,62, frío (r−b −0,07).

## 2. Guion
- Fórmula: **"¿Sabías que…?" + dato contraintuitivo + utilidad ("se caza al que se inventa las cuentas") → expectativa ingenua (todas iguales) → evidencia (países) → "¿Por qué?" → mecanismo con simulación (crecimiento ×1,1) → caso real de fraude → remate en antítesis**.
- Gancho literal (0–3 s): "¿Sabías que casi un tercio de los números de la vida real empiezan por uno?" + a los 5 s "Y por eso se puede cazar al que se inventa las cuentas." Dato raro + aplicación de detective.
- Bloques: 0–5 s 9 tubos de vidrio llenos de monedas (1 alto → 9 bajo) · 5–8 s monedas rojas falsas con mira de francotirador ("inventa") · 8–12 s lo lógico: todos los tubos iguales, línea horizontal · 12–17 s globo terráqueo nocturno: "68 empiezan por 1" (dorado) vs "8 empiezan por 9" (morado) · 17–37 s simulación: contador 100 → 110 → 121… → 941.234 "×1,1 año N", cada moneda cae en el tubo de su primer dígito · 38–48 s cheques "STATE OF ARIZONA", contador $ hasta 1.878.688, sello "EMPRESA FALSA", cheques ordenados por primer dígito con 7/8/9 marcados en rojo · 48–55 s vuelve a los tubos; monedas rojas solo en 7–9; zoom extremo al tubo "1".
- Remate: "Los números de verdad han crecido y por eso gana el 1. Los inventados no. Los eligió alguien." CTA: no hay.

## 3. Estilo visual
- Familia: **3D-render estilizado / infografía de datos** (vidrio, monedas metálicas, globo con luces) — no es 2D plano.
- Trazo: sin contorno; reflejos, transparencias, glow.
- Paleta: #0a0812, #151832, #333e60 (azules noche), #c8d1c5, #6e7d8d, #b28541 (oro). Acentos: oro (1), morado (9), rojo para falsos, verde para cifras $.
- Fondos: espacio azul oscuro con horizonte luminoso y rejilla en el suelo; mesa de madera oscura para los cheques.
- Luz: glow de borde en tubos, halos en números. Textura: no visible.

## 4. Personajes
- No hay personajes. Protagonistas = tubos/monedas, globo, cheques.
- "Actores" abstractos: monedas doradas (verdad) vs monedas rojas con mira (mentira).

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,19 del alto**, sans pequeño centrado; pasado gris, **activa blanco bold**, clave en **caja azul con borde** ("1?", "inventa", "igual", "68", "multiplicando", "siete", "año", "tiempo", "cheques", "9", "crecido", "eligió"). 1–6 palabras, 1–2 líneas.
- Etiquetas de dato: chip oscuro con número grande (primer dígito coloreado según su tubo: 1 dorado, 9 morado) + leyenda pequeña ("año 7", "empiezan por 1"), "×1,1" en cian; chip verde con "$" para dinero.
- Números de los tubos 1–9 en la base, el 9 en morado. Sello rojo "EMPRESA FALSA". Marca de agua: no visible.

## 6. Cámara y montaje
- Pocos cortes; la cámara **orbita/panea** los tubos (perspectiva cambia de picado lateral a frontal) y hace **zoom extremo** al final hacia el tubo 1.
- Transiciones: fundido a negro azulado; monedas que caen hacia la cámara como transición (0,5–1 s).
- Cambio sin corte cada 0,5 s (contador incrementa, monedas caen); contador acelera para mostrar crecimiento exponencial.

## 7. Audio
- Voz masculina, español de España, 2,91 p/s, pausada (11 pausas). TTS no confirmable.
- Música / efectos: no verificable (probable tintineo de monedas; no confirmado).

## 8. Reproducible en el motor
- 9 tubos con monedas → `chart` (`bars` 1–9 con valores Benford 30,1 / 17,6 / 12,5 …, `suffix` " %").
- "Lo lógico sería que todas igual" → `chart` con barras iguales (versus implícito).
- 68 vs 8 → `versus` o `stat` doble.
- Simulación ×1,1 → `stat` (`from` 100, `value` 941234) — falta el reparto de monedas por dígito.
- Cheques y sello "EMPRESA FALSA" → `image` + overlay; o `icon` (receipt) + `stat` (`prefix` "$").
- Remate → `kinetic` ("Los inventados no. Los eligió alguien.").
- Falta en el motor: (1) **chart animado que se llena en vivo** (barras que crecen por eventos); (2) contador acoplado a una animación (cada incremento deja caer un objeto en su barra); (3) look 3D/vidrio/metal (fuera de alcance 2D; aproximable con degradados y glow); (4) sello estampado; (5) mira/target sobre elemento; (6) cámara orbital/perspectiva sobre un gráfico.

## 9. Copiar / Evitar
- Copiar: mostrar primero la **expectativa ingenua** como gráfico (barras iguales) y luego la realidad.
- Copiar: un código de color fijo por categoría (1 = oro, 9 = morado, falso = rojo) mantenido en todas las escenas.
- Copiar: simulación con contador visible y "×1,1" para hacer tangible una idea matemática.
- Copiar: remate en dos frases cortas que contraponen ("han crecido" / "los eligió alguien").
- Evitar: terminar sin CTA ni loop; aquí el vídeo corta en seco tras el zoom.
