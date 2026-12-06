# Referencia Instagram: `publicacion-3-eagles-nest-sink-florida-2013-un-laberinto-sum` — "Eagle's Nest Sink, Florida 2013"

> Referencia visual y de estructura. No copiar contenido. Mismo formato/serie que `instagram-publicacion-1-un-pasadizo-equivocado-baj.md`.

## 1. Datos
- Duración: 85,6 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 18 (12,6/min) · toma media 4,5 s · mediana 3,57 s · mín 0,17 s · máx 10,47 s.
- Cámara en movimiento: 65,1 % (26 tramos, media 2,14 s, 50 % >2 s; zoom-in 32,3 %, zoom-out 15,5 %, pan 57,5 %; zoom 3,86 %/s, pan 0,03 alto/s). Paneos de seguimiento del buzo + zoom-out final largo.
- Voz: 203 palabras · 2,44 palabras/s · voz en el 85 % · 8 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,22, contraste 0,12, saturación 0,51, cálido (r−b 0,07). Paleta: #14140e (54 %), #43321b, #b49b79, #897448, #23464f, #b7decd.

## 2. Guion
- Fórmula: igual que la serie: **ruleta "¡Gírala!" → nombre del caso → quiénes/cuándo/dónde → falta de preparación → condiciones del lugar → se pierden → mueren → moraleja/advertencia**.
- Gancho literal (0–6,3 s): "¡Gírala, gírala! Cada vez más despacio. Veamos qué tragedia sale hoy." (ruleta de cuevas que frena en "EAGLE'S NEST SINK: 2013").
- Bloques: 0–7 ruleta; 7–12 bosque de pinos con estanque verde y cartel de calavera; 10,5–12,4 padre e hijo en el muelle con trajes y botellas; 12,4–14 descienden en agua clara; 14–18 **corte transversal**: el pozo se abre en una cámara y ramifica en túneles; 18–28 vista desde abajo hacia la boca iluminada, buzos con linternas en la oscuridad; 28–40 corrientes (líneas de velocidad), visibilidad que cae (sedimento marrón); 40–43 corte transversal: burbujas que bajan por las ramas; 43–55 se separan, se pierden en el limo; 55–60 corte transversal: burbujas en un túnel cada vez más profundo; 60–63 primer plano del manómetro en rojo; 63–67 linterna y botella abandonadas en el fondo; 67–70 boca de luz lejana; 70–85 exterior al atardecer: cartel de calavera, estanque, zoom-out lento hasta oscurecer.
- Giro: no hay sorpresa; tensión creciente.
- Remate: "Entrar en un sistema sumergido y laberíntico sin experiencia convierte cada tramo en una amenaza mortal." (zoom-out del estanque).
- CTA: no hay.

## 3. Estilo visual
- Familia: **cartoon 2D "cabeza redonda" + escenarios 2.5D/low-poly** (árboles y rocas casi 3D con sombreado plano).
- Trazo: contorno oscuro grueso en personajes y objetos; escenario con bordes suaves.
- Paleta: verde menta luminoso del agua (#b7decd) frente a negro verdoso de la cueva (#14140e); marrón limo (#43321b); corte transversal en arena (#b49b79) con túneles verde petróleo (#23464f); atardecer naranja al final.
- Fondos: bosque de pinos, muelle de madera, interior de cueva con estratos, corte transversal tipo "hormiguero".
- Luz: haces de linterna cónicos, rayos de luz que bajan desde la boca, viñeta fuerte, oscuridad casi total.
- Textura: estratos pintados, partículas de sedimento, burbujas.

## 4. Personajes
- Tipo: cabeza redonda grande con pelo marrón, cuerpo de cápsula negro (neopreno), piernas palo; buzos vistos de lado con aletas, máscara y botella (amarilla vs gris = distinguir a padre e hijo).
- Expresiones: solo en el plano del muelle (padre serio, hijo sonriente ^^) y en el manómetro (ceño fruncido, ojos tensos tras la máscara).
- Poses: de pie, nadar en diagonal, sostener manómetro.
- Por toma: 1–2.
- Movimiento: deriva lenta nadando; burbujas que suben.

## 5. Texto y subtítulos
- **Sin subtítulos** (no visibles). Texto solo en la ruleta inicial (rótulos condensados mayúsculas, el elegido en naranja).
- Marca de agua: no visible.

## 6. Cámara y montaje
- Toma inicial y final largas (ruleta 7 s; final 15 s con zoom-out continuo).
- Paneo/seguimiento lateral de los buzos; líneas de velocidad blancas para corriente.
- **Corte transversal recurrente (3 veces)** con zoom-in/pan siguiendo las burbujas por los túneles: funciona como mapa del progreso hacia la muerte.
- Plano detalle (manómetro) como punto de no retorno.
- Transiciones: cortes secos; final con oscurecimiento progresivo.

## 7. Audio
- Voz masculina, español de España, crónica pausada (2,44 p/s, más lenta que el ep. 1). TTS o locución: no confirmable.
- Música/efectos: no verificable (probables burbujas).

## 8. Reproducible en el motor
- Ruleta → falta `carousel/wheel`.
- Bosque + estanque + cartel de calavera → `icon` (`skull`) + falta fondo de bosque.
- Padre e hijo en el muelle → `character` 2 personajes (`scale` distinta), `idle`, caras `neutral`/`happy`.
- Descenso / nadar → falta pose `swim` y personaje con equipo de buceo.
- Corte transversal con túneles ramificados → `diagram` (`layout: column`, punto de datos que circula = burbujas) es lo más cercano; falta estilo "terreno".
- Manómetro en rojo → `stat` (gauge) — falta tipo gauge.
- Objetos abandonados → `icon` (`flashlight`) con viñeta.
- Zoom-out final → `camera.move: pull`.
- Falta en el motor: (1) entorno submarino (rayos, burbujas, sedimento); (2) pose nadar y accesorio buceo; (3) corte transversal de terreno con caminos; (4) gauge/medidor; (5) linterna con cono de luz; (6) ruleta de selección; (7) subtítulos opcionales (aquí ausentes).

## 9. Copiar / Evitar
- Copiar: el corte transversal como "mapa" recurrente (3 apariciones) para ubicar al espectador en la progresión del peligro.
- Copiar: un plano detalle de instrumento (manómetro en rojo) como punto de no retorno, sin palabras.
- Copiar: cerrar con zoom-out lento del lugar en calma (contraste con la tragedia).
- Evitar: 2,44 p/s y tomas de 10 s sin subtítulos: ritmo lento, alto riesgo de abandono.
- Evitar: guion genérico y repetitivo ("condiciones extremas", "preparación técnica"); priorizar detalles concretos.
