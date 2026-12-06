# Referencia TikTok: `download-2` — "¿Hackear? OverTheWire / Bandit" (@learneando)

> Referencia visual y de estructura. No copiar contenido. A partir de 67,1 s es la cortinilla "TikTok Lite" de la descarga (no cuenta).

## 1. Datos
- Duración: 71,1 s (≈64 s de contenido + 3 s de logo animado + cortinilla) · 576×1024 vertical · 30 fps.
- Cortes: 5 (4,22/min) · toma media 11,86 s · mediana 8,33 s · mín 3,0 s · máx 30,8 s. El detector solo ve cortes grandes: el layout es fijo y lo que cambia es el contenido dentro de los paneles.
- Cámara en movimiento: 0 %. Diferencia media entre frames 0,0015 (el más estático del lote).
- Voz: 146 palabras · 2,31 palabras/s · voz en el 58 % · 17 pausas >0,5 s (ritmo de tutorial, deja tiempo para leer la terminal).
- Luz: brillo 0,15, contraste 0,28, saturación 0,13: negro casi puro con verde terminal.

## 2. Tema y fórmula del guion
- Tema: un juego legal para aprender a hackear (OverTheWire, mundo Bandit, nivel 0 → 1). Fórmula: **pregunta tentadora → solución legal → tutorial paso a paso → reto abierto**.
- Gancho literal (0–3,5 s): "¿Quieres aprender a hackear sin que te caiga la policía?" Engancha por lo prohibido + la promesa de seguridad (aparece un escudo de policía junto al stickman).
- Bloques:
  - 0–5 s: pregunta ("¿HACKEAR?" + terminal llena de hex verde).
  - 5–11 s: "Hay un juego para eso" (LEGAL ✓, OVERTHEWIRE, BANDIT).
  - 11–34 s: nivel 0: ssh usuario@servidor -p puerto (diagrama ordenador ─●─●─ servidor), contraseña que no se ve.
  - 34–50 s: "ADENTRO" → `ls` → `readme` → `cat` → aparece la contraseña tapada (CENSURADO).
  - 50–55 s: **giro**: "No te la voy a pasar. Sácala tú. Esa es la gracia del juego."
  - 55–62 s: teaser del siguiente nivel ("un archivo que se llama guion… cat no lo abre tan fácil").
  - CTA (62–64 s): "¿Lo jugamos juntos?" con texto "te leo en los comentarios" y sello circular.
  - 64–67 s: logo de marca (cubo de alambre "LEARNEANDO").

## 3. Estilo visual
- Familia: **UI de terminal + stickman minimalista** en layout fijo de tres franjas: título (arriba) / ventana de terminal (centro) / viñeta de ilustración crema (abajo).
- Trazo: stickman con líneas finas negras (~2 px a 576 px); iconos planos con contorno oscuro fino.
- Paleta: #000000 (59 %) y #18171e (terminal) de fondo, #f0ebe0 crema para la viñeta inferior, verde terminal #60e07e para títulos y prompt, rojo coral para "¿HACKEAR?", gris #49524e, acentos azul (escudo), amarillo (llave, estrella), rosa/rojo para etiquetas.
- Fondos: negro liso; la viñeta inferior es una tarjeta crema con esquinas redondeadas y sombra dura desplazada (estilo "neo-brutal" suave).
- Luz/sombra: sin gradientes; solo sombra plana bajo la tarjeta y bajo el personaje (elipse).
- Textura: ninguna.

## 4. Personajes
- Tipo: **stickman con torso relleno**: cabeza redonda blanca con contorno, ojos grandes redondos (tipo gafas/ojos saltones) y boca de línea; torso ovalado azul marino; brazos y piernas de línea fina.
- Proporción: cabeza ≈ 1/4 de la altura total; personaje pequeño (≈1/3 de la altura de la viñeta).
- Expresiones: neutra, sonrisa (al "entrar"), boca abierta.
- Poses: de pie idle, señalar/brazo extendido hacia la derecha ("¡sácala tú!"), sostener un cartel ("bandit0"), aparece/desaparece.
- 1 personaje por toma, a veces ninguno (solo iconos).
- Movimiento: poco; cambios de pose por sustitución y pequeños desplazamientos.
- Props/iconos: escudo de policía, check verde con cinta "LEGAL", monitor de ordenador, servidor/rack, cintas tipo banner ("OVERTHEWIRE", "BANDIT", "NIVEL 0"), llave, portapapeles/archivo, sello rojo "????", signo "?" morado, "¿?" rojo, sello circular de comentarios.

## 5. Texto en pantalla y subtítulos
- **No hay subtítulos de la voz.** El texto es un **título por bloque** en fuente pixel/bitmap grande (verde o rojo) en **~0,18 de la altura**, con un subtítulo pequeño en minúscula debajo ("• mundo 1, desde la terminal", "usuario + servidor + puerto", "• no se ve, pero sí escribe").
- Mayúsculas para títulos (BANDIT, PASSWORD, ADENTRO, NIVEL 1) salvo comandos en minúscula (ssh, ls, cat, ¡sácala tú!).
- Terminal: monoespaciada verde/blanca; el texto clave del comando se resalta con fondo de color (amarillo = usuario, cian = servidor, rosa = puerto) y debajo aparece un comentario "# …" que lo explica.
- Marca de agua: TikTok + "@learneando" abajo a la derecha (~0,88 de alto); al inicio a la izquierda (~0,5).

## 6. Cámara y montaje
- Cámara totalmente fija y layout fijo: el cambio de "toma" es solo el cambio de título.
- Ritmo interno: el terminal se escribe carácter a carácter, los resaltes de color aparecen sincronizados con la voz, los iconos de la viñeta entran con pop. Cambio visual cada 0,5–2 s.
- Transiciones: el título hace fundido/cambio directo; la viñeta inferior se vacía y se rellena.
- Cierre: logo animado en 3D de alambre girando sobre negro.

## 7. Audio
- Voz masculina, español latino (México por "compu", "adentro"), tono de profesor cercano, con pausas largas (2,3 p/s).
- Música/efectos: no verificables; el ritmo con pausas sugiere sonido de tecleo, pero no se puede confirmar.

## 8. Reproducible en nuestro motor
- Layout de tres franjas → plantilla nueva (no existe): `title-card` arriba + `code` (Terminal) centro + `character`/`icon` en tarjeta abajo.
- "¿HACKEAR?" con hex verde → `hook` + `code`.
- ssh con resaltes por parte → `code` con resaltado por token y comentario.
- Ordenador ─●─●─ servidor → `diagram` (FlowLine + Icon).
- Stickman señalando → `character` pose `point`, cara `happy`; idle `neutral`; "sostener cartel" no existe.
- CTA "¿JUGAMOS?" → `cta` (CommentPrompt).
- Falta en el motor: (1) layout compuesto fijo (título + terminal + viñeta) que persiste entre escenas; (2) fuente pixel para títulos; (3) resaltado de tokens por color en Terminal con línea de comentario; (4) props: escudo de policía, servidor, llave, portapapeles, sello, banner-cinta; (5) pose "sostener cartel"; (6) barra de "CENSURADO" sobre texto.

## 9. Copiar / Evitar
- Copiar: un **título por paso** grande arriba + subtítulo pequeño explicativo; reemplaza a los subtítulos en tutoriales.
- Copiar: cada parte de un comando con un color y una línea "# qué significa" debajo.
- Copiar: no regalar la respuesta final ("Sácala tú") para provocar comentarios + teaser del siguiente nivel.
- Copiar: viñeta-ilustración abajo que traduce el concepto técnico a un dibujo (ordenador → servidor, llave → contraseña).
- Evitar: 0 % de cámara y 58 % de voz con pausas largas funciona solo para tutoriales; en vídeos narrativos se siente lento.
