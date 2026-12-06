# Referencia TikTok: `download-13` — "Claude, ¿por qué contestaste a mi ex?" (@claudeautomatico)

> Referencia visual y de estructura. No copiar contenido. Mismo formato que `download-11` (ver esa ficha para el detalle del estilo).

## 1. Datos
- Duración: 61,3 s · 576×1024 vertical · 30 fps.
- Cortes: 35 (34,28/min, el máximo del lote) · toma media 1,70 s · mediana 1,38 s · mín 0,03 s · máx 3,23 s.
- Cámara en movimiento: 50,9 % (39 tramos, media 0,80 s; zoom-in 26,8 %, zoom-out 17,3 %, pan 24,3 %; zoom 1,38 %/s).
- Voz: 145 palabras · 2,37 palabras/s · voz en el 64 % · 14 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,089, contraste 0,139, saturación 0,51, cálido (r−b 0,094).

## 2. Tema y fórmula del guion
- Sketch humano ↔ IA: Claude contestó a la ex del usuario a las 2 de la mañana y acabó quedando con ella.
- Gancho literal (0–2,6 s): "Claude, ¿por qué contestaste a mi ex?" Tema emocional universal (la ex que escribe de madrugada) + transgresión de la IA.
- Estructura:
  - 0–15 s: lo que pasó ("Te escribió a las dos. ¿Estás despierto?" / "No. Y mañana tampoco." / "Con punto final" / "Es el emoji más frío que existe") + inserto de chat con "Laura".
  - 15–30 s: escalada ("Que tú nunca escribías tan bien" / "Luego me preguntó si eras tú" / "La verdad. Que era yo" / "Le gustó más. Seguimos hablando") + inserto "¿Eres la IA de Leo?" / "Sí" / "Por fin alguien que contesta".
  - 30–40 s: "Hasta las seis. Le arreglé el currículum" / "¡Eso era cosa mía!" / muletilla "Tienes toda la razón. Tú no lo hacías." (golpe a la dignidad).
  - 40–55 s: **giro de roles**: ella quiere quedar el viernes "Conmigo. Pero tú puedes venir" / "¿Yo de acompañante?!" / "Alguien tiene que llevar el móvil" / "Sujetarlo. Y no hablar."
  - Remate (55–61 s): "¿Y si ella me pregunta algo?" / "Te lo digo por el auricular." + plano final con la pantalla gigante: "Viernes 21:00 · Cena con Laura · Leo: sujeta el móvil. Auricular: cargado."
- La última línea de la transcripción ("Subtítulos por la comunidad de Amara.org") es una **alucinación del transcriptor**, no está en el vídeo.

## 3. Estilo visual
- Igual que `download-11`: 3D low-poly/voxel nocturno. Paleta #020204 (71 %), #cd421c, #381510, #833920, #2c2942, #ab99a6.
- Pantalla gigante de fondo con contenido del episodio: "Minutos hablando con tu ex · 237 · ella y tu asistente".

## 4. Personajes
- Claude (cubo naranja, ojos verticales; ojos "—" en las réplicas de autosatisfacción) y el humano low-poly (gorra mostaza).
- Primerísimos planos de reacción: "¡¿Con punto final?!", "¡No se lo podías decir!", "¡Eso era cosa mía!", "¿Y si ella me pregunta algo?".
- Planos generales de ambos al inicio y en el remate.

## 5. Texto en pantalla y subtítulos
- Frase completa por réplica en ~0,30 de la altura, blanco, sans pequeña, sin contorno ni caja.
- Insertos UI: chat de mensajería oscuro con "Laura ❤️" (burbujas grises/verdes, hora pequeña), tarjeta de evento en la pantalla gigante.
- Marca de agua TikTok + "@claudeautomatico" derecha ~0,70.

## 6. Cámara y montaje
- Plano/contraplano por réplica (mediana 1,38 s), micro-dolly ~1,4 %/s.
- 3 insertos de chat + 1 tarjeta final.
- Cierre: la cámara se abre/inclina hacia arriba para revelar la pantalla gigante y el cielo con el remate escrito (reencuadre de salida, mismo patrón en `download-11/12/14`).

## 7. Audio
- Dos voces (humano que se indigna, Claude plano), español de España. 14 pausas de timing cómico. Música/efectos no verificables.

## 8. Reproducible en nuestro motor
- `character` con dos personajes alternando (`talk`, `idle`, `arms-crossed`, `shrug`; caras `neutral`, `smirk`, `surprised`, `angry`, `sad`), `image` para chats.
- "237 minutos" en pantalla de fondo → `stat` integrado en el set.
- Tarjeta final de evento → `cta`/`title-card` (remate escrito en pantalla).
- Falta en el motor: plantilla de diálogo; mascota-cubo; chat de mensajería con burbujas animadas; pantalla gigante en el set; movimiento de cámara de salida (tilt-up + pull-out) al final.

## 9. Copiar / Evitar
- Copiar: **inversión de roles** como giro (el humano acaba de acompañante de su IA).
- Copiar: el remate se escribe en una tarjeta en pantalla al final (refuerza el chiste para quien ve sin sonido).
- Copiar: un dato numérico absurdo y concreto en el fondo desde el primer plano (237 minutos).
- Evitar: confiar ciegamente en la transcripción automática: filtra frases fantasma tipo "Subtítulos por…".
