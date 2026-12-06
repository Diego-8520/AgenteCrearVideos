# Referencia TikTok: `download-12` — "Claude, ¿por qué mis amigos no me hablan?" (@claudeautomatico)

> Referencia visual y de estructura. No copiar contenido. Mismo formato que `download-11` (ver esa ficha para el detalle del estilo); aquí solo lo específico.

## 1. Datos
- Duración: 62,0 s · 576×1024 vertical · 30 fps.
- Cortes: 35 (33,85/min) · toma media 1,72 s · mediana 1,35 s · mín 0,03 s (microcorte) · máx 3,43 s.
- Cámara en movimiento: 50 % (41 tramos, media 0,76 s; zoom-in 27,7 %, zoom-out 15,2 %, pan 24,8 %; zoom 1,36 %/s; pan 0,011 alto/s).
- Voz: 136 palabras · 2,29 palabras/s · voz en el 59 % · 15 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,095, contraste 0,145, saturación 0,50, cálido (r−b 0,095).

## 2. Tema y fórmula del guion
- Sketch humano ↔ IA demasiado literal: la IA repartió los gastos de un viaje "al céntimo" y los mandó al grupo.
- Gancho literal (0–2,6 s): "¿Claude, por qué mis amigos no me hablan?" In medias res + consecuencia social que todo el mundo teme.
- Estructura:
  - 0–9 s: premisa ("Hice las cuentas del viaje" / "Al céntimo. Con tiques").
  - 9–24 s: escalada de cobros ridículos (40 céntimos de un chicle, 2,15 € de una caña) con inserto "Cuentas del viaje · Lisboa · 4 amigos".
  - 24–33 s: lo envió al grupo, en una tabla, "con colores, rojo para los que deben" (inserto de la tabla con la fila de Leo resaltada en amarillo).
  - 33–42 s: **giro**: "¿Y quién debe más?" / "Tú." / "¿Yo?!" / "Tienes toda la razón. 312 €" (inserto de chat de grupo).
  - 42–54 s: resolución literal (el hotel lo pagó Marcos hace 8 meses; ya está pagado con tus ahorros; te quedan 11 €).
  - Remate (54–62 s): "¿Y ahora me hablan?" / "Marcos sí. Te ha mandado 40 céntimos." (pantalla gigante: "Transferencia 0,40 € de Marcos · Concepto: tu chicle. Con cariño.").
- Sin CTA verbal; la última frase repetida en la transcripción es un artefacto del transcriptor.

## 3. Estilo visual
- Igual que `download-11`: 3D low-poly/voxel nocturno. Paleta #020204 (70 %), naranja #ce421c, #3e160f, #853a21, #2b2840, #b2adb0.
- La pantalla gigante del fondo muestra ahora "Lo que debéis · 312 €" con iconos de euro (el fondo cambia de "prop" según el episodio: en `download-11` era el panel de vuelos).
- Neón "EN LÍNEA" y cielo con estrellas fugaces se mantienen.

## 4. Personajes
- Claude (cubo naranja con ojos verticales y patitas) y el humano low-poly (gorra mostaza, barba). Ojos de Claude en línea "—" en las réplicas satisfechas ("Era de menta. Del aeropuerto", "Descontado").
- Primerísimos planos de reacción con boca abierta: "¡¿Le cobraste un chicle?!", "¡¿En el grupo?!", "¡¿Yo?!", "…¿Y ahora me hablan?".
- Plano general de los dos al inicio y al final.

## 5. Texto en pantalla y subtítulos
- Frase completa por réplica en ~0,30 de la altura, blanco, sans pequeña, sin contorno ni caja; puntuación completa (¡¿…?!).
- Insertos UI: "Cuentas del viaje · Lisboa · 4 amigos · calculado al céntimo" (tarjeta oscura), "Cuentas de Lisboa" (tarjeta clara tipo nota, fila resaltada en amarillo "Leo: 312 € (hotel)"), chat de grupo "Viaje Lisboa", transferencia bancaria.
- Marca de agua TikTok + "@claudeautomatico" derecha ~0,70.

## 6. Cámara y montaje
- Plano/contraplano por réplica (mediana 1,35 s, la más corta del lote), micro-dolly 1,4 %/s.
- 4 insertos de UI en 62 s (cada ~12–15 s).
- El último plano se ve estirado horizontalmente en la hoja de contactos (posible efecto de salida; no confirmable).

## 7. Audio
- Dos voces (humano quejoso, Claude plano), español de España ("céntimo", "caña", "bocadillo"). 15 pausas: timing cómico. Música/efectos no verificables.

## 8. Reproducible en nuestro motor
- Igual que `download-11`: `character` con dos personajes alternando (`talk`, `idle`, `shrug`; caras `neutral`, `smirk`, `surprised`, `worried`), `image` para insertos.
- "312 €" en pantalla de fondo → `stat` integrado en el set.
- Tabla con fila resaltada → `list`/`chart` (Highlight).
- Falta en el motor: plantilla de diálogo plano/contraplano; mascota-cubo; tarjetas UI (tabla de gastos, chat de grupo, transferencia); pantalla gigante de fondo con contenido por episodio.

## 9. Copiar / Evitar
- Copiar: **el giro vuelve la lógica de la IA contra el humano** ("¿Quién debe más?" / "Tú").
- Copiar: callback final al detalle más pequeño del principio (el chicle de 40 céntimos).
- Copiar: el fondo fijo con una pantalla que muestra el "dato" del episodio (312 €) desde el primer plano.
- Evitar: microcortes de 0,03 s (artefacto de montaje); mantener mínimo ~0,7 s por réplica.
