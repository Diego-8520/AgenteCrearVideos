# Referencia TikTok: `download-6` — "Formas poco éticas de ganar dinero, parte 4: torneo en la furgoneta" (@finanz_ia)

> Referencia visual y de estructura. No copiar contenido (tema explotador; solo interesa la forma). Misma cuenta y serie que `download-5`, `download-8`, `download-9`.

## 1. Datos
- Duración: 67,7 s · 576×1040 vertical (≈9:16,25) · 30 fps.
- Cortes: 21 (18,62/min) · toma media 3,08 s · mediana 3,5 s · mín 0,97 s · máx 6,43 s.
- Cámara en movimiento: **98,5 %** (24 tramos, media **2,78 s**, 75 % de tramos >2 s; zoom-in 72,3 %, zoom-out 26,9 %, pan 53,1 %; zoom 5,73 %/s; pan 0,036 alto/s). Cada imagen fija recibe un Ken Burns continuo.
- Voz: 227 palabras · 3,38 palabras/s · voz en el **98,9 %** · 0 pausas · arranca en 0,0 s.
- Luz: brillo 0,36, contraste 0,26, saturación 0,34, neutro (r−b 0,02).

## 2. Tema y fórmula del guion
- Fórmula de serie: **título-pregunta provocador + "Parte 4" → Paso 1/2/3 con gesto de dedos → resumen "Básicamente…" → lema "Sigue el rastro del dinero sucio"**.
- Gancho literal (0–2,4 s): "¿Formas poco éticas de ganar fucking dinero?" + "Parte 4". Engancha por tabú + serialización (quien vio las anteriores reconoce el formato).
- Bloques:
  - 0–3 s: título (personaje contando billetes frente a gráficos de bolsa).
  - 3–29 s: Paso 1 (personaje levanta 1 dedo): "etiqueta a tu compañero de crimen" (apretón de manos en parking), furgoneta blanca de noche, propuesta al sin techo (bocadillo de pensamiento con guantes de boxeo y hotel), banco bajo la lluvia, 16 personas dentro de la furgoneta.
  - 29–44 s: Paso 2 (2 dedos): parque, cuadro de torneo, cámara en trípode, ring.
  - 44–58 s: Paso 3 (3 dedos): monitor con "LIVE VIEWERS 1.254.389+", billetes; YouTube "AD REVENUE $10.500+".
  - 58–65 s: resumen "Básicamente convierten…" (ring con focos y símbolos $), plano oscuro con el personaje con capucha contando dinero.
  - 65–68 s: lema "Sigue el rastro del dinero sucio" (primer plano tocándose la sien).

## 3. Estilo visual
- Familia: **ilustración cómic/cartoon detallada (aspecto de imagen generada por IA)**, imágenes fijas animadas con cámara.
- Trazo: contorno negro grueso y variable (estilo cómic), sombreado con tramas y degradados.
- Paleta: #101015 y #32373f (noches, interiores oscuros), #b6b475 y #72684c (luz de farola amarilla), #e9eae3 (caras blancas), #566e89 (azul lluvia). Verde vivo para billetes, verde brillante en exteriores de día.
- Fondos: oficina con gráficos de bolsa, parking subterráneo con fluorescentes, calle urbana de noche con farolas, banco bajo la lluvia azul, interior de furgoneta, parque soleado, sala oscura con monitor, campamento nocturno con hogueras.
- Luz: claroscuro marcado, contraluces, conos de farola, brillo de pantalla; resplandor dorado en el plano "Básicamente".
- Textura: textura de ilustración pintada (granulado leve, detalle denso).

## 4. Personajes
- Protagonista: misma "marca" que `download-5` (cabeza blanca grande, gorro negro, sudadera negra) pero en estilo cómic: **guantes blancos** de dibujo animado, cejas marcadas, sonrisa ladeada.
- Cómplice: silueta negra total con ojos blancos y sonrisa (sombra).
- Secundarios: personas sin hogar con caras blancas tristes y ropa raída de colores, boxeadores con guantes rojos/marrones, público.
- Expresiones: malicia (ceja levantada), tristeza, enfado (boxeadores), euforia.
- Poses recurrentes: **contar dedos 1/2/3 a cámara**, apretón de manos, señalar pizarra, sentarse en banco, boxear, manos al teclado, tocarse la sien.
- Por toma: de 1 a ~20 personajes (planos de multitud).
- Movimiento: ninguno dentro de la imagen; todo el movimiento es de cámara (zoom/pan).

## 5. Texto en pantalla y subtítulos
- Subtítulos **1 palabra por página**, en **~0,50 de la altura**, **amarillo** itálico bold con **contorno negro**, minúsculas, tamaño menor que en `download-5` (~4 % de la altura).
- Sin títulos de paso: el número lo da el **gesto de la mano**.
- Texto diegético en imágenes ("LIVE VIEWERS", "SUBS", "AD REVENUE $10,500+").
- Marca de agua TikTok + "@finanz_ia" a la derecha en ~0,40–0,70.

## 6. Cámara y montaje
- **Ken Burns continuo en el 98,5 % de los frames**: push-in dominante (72 % de frames), a 5,7 %/s, con pan lateral simultáneo; tramos de ~2,8 s (cubren la toma entera).
- Dentro de una misma imagen se alterna zoom-in/zoom-out o se encadena un reencuadre (de plano general a detalle).
- Transiciones: corte seco; el plano del gesto de "paso" funciona como separador.
- Ritmo: imagen nueva cada ~3,1 s, palabra nueva cada ~0,3 s.

## 7. Audio
- Voz masculina, español neutro-peninsular ("furgoneta", "alquilen"), narrador cómplice, **sin pausas** (98,9 % de voz): muy probable TTS o edición sin silencios.
- Música/efectos: no verificables.

## 8. Reproducible en nuestro motor
- Título con personaje + billetes → `hook` + `character` (`talk`, cara `smirk`).
- Gesto 1/2/3 dedos → `character` (no hay pose "contar con dedos"; `point` es lo más cercano) o `list` (StepTag).
- Escenas narrativas → `character` + sets `night`, `street`, `city`, `room`; poses `sit` (banco, cara `sad`), `walk`, `point` (pizarra), `type` (teclado), `celebrate`; caras `smirk`, `sad`, `angry`, `happy`.
- Monitor con espectadores / ingresos → `stat` (Counter) dentro de `image`.
- Lema final → `quote` o `cta`.
- Falta en el motor: (1) pose de **contar con dedos (1, 2, 3)** y gesto de tocarse la sien; (2) guantes/manos con dedos (el stickman no tiene manos); (3) personaje silueta-sombra con ojos; (4) **multitudes** (10–20 personajes); (5) props: furgoneta, ring, trípode, monitor con chat, banco; (6) fondos nocturnos con lluvia y farolas; (7) Ken Burns continuo por escena con push-in ~5–6 %/s; (8) bocadillo de pensamiento con iconos.

## 9. Copiar / Evitar
- Copiar: **nunca dejar el plano quieto**: si la escena es estática, push-in ~5 %/s con algo de pan durante toda la toma.
- Copiar: numerar pasos con un **gesto del personaje a cámara** (1, 2, 3 dedos) en lugar de un rótulo.
- Copiar: serialización ("Parte 4") y lema fijo de cierre para crear reconocimiento de formato.
- Copiar: alternar plano general (contexto) → plano de detalle (acción) en cada paso.
- Evitar: el contenido (explotar a personas vulnerables). Evitar también depender de imágenes generadas: nuestro motor es 100 % código.
