# Referencia TikTok: `download-8` — "Formas poco éticas en las que las empresas te roban el dinero: el descuento por financiar" (@finanz_ia)

> Referencia visual y de estructura. No copiar contenido. Misma cuenta que `download-5/6/9`; aquí el villano es la empresa y el espectador es la víctima (enfoque "defensivo").

## 1. Datos
- Duración: 76,7 s · 576×1024 vertical · 30 fps.
- Cortes: 18 (14,07/min) · toma media 4,04 s · mediana 4,0 s · mín 0,8 s · máx 7,27 s.
- Cámara en movimiento: **99,2 %** (19 tramos, media **4,01 s**, 84 % >2 s; zoom-in 39,7 %, zoom-out 3,4 %, pan 84,2 %; zoom 8,23 %/s; pan 0,057 alto/s). Ken Burns permanente con mucho paneo.
- Voz: 278 palabras · **3,66 palabras/s** (la más rápida del lote) · voz en el 91 % · 0 pausas · arranca en 0,0 s.
- Luz: brillo **0,51** (el más luminoso), contraste 0,26, saturación 0,27, neutro-cálido (r−b 0,05).

## 2. Tema y fórmula del guion
- Fórmula: **título de serie (versión "te roban") + afirmación contraintuitiva ("no es un regalo, es el anzuelo") → "te explico" → Paso 1/2/3 → cifra final → frase-remate en antítesis → consejo de defensa → pregunta a comentarios**.
- Gancho literal (0–3,6 s): "Formas poco éticas en las que las empresas te roban el fucking dinero." + (3,6–7,4 s) "Si el concesionario te hace descuento por financiar con ellos, no es un regalo." Engancha por indignación + algo que el espectador cree que le beneficia.
- Bloques:
  - 0–9 s: gancho (personaje encendiendo puro con un billete; vendedor "pescando" al cliente con caña y llaves).
  - 9–22 s: Paso 1 (gesto 1 dedo): oferta 25.000 vs 22.000, firma encantado.
  - 22–42 s: Paso 2 (2 dedos): el concesionario lo recupera con la financiera (bolsa de dinero), interés del 9–10 %, torre de papeles, comisiones servidas en bandeja, sudor del cliente.
  - 42–56 s: Paso 3 (3 dedos): comisión del vendedor (abanico de billetes), penalización por cancelar; gesto de "silencio" con el dedo.
  - 56–62 s: cifra final: balanza coche vs montaña de billetes: "$22.000 → $31.000" (cliente llevándose las manos a la cabeza).
  - 62–65 s: remate: "No te hicieron un descuento, te vendieron un préstamo con un coche de regalo" (cliente arrodillado recibiendo el coche envuelto sobre una pila de papeles).
  - 65–73 s: consejo (cliente con lupa revisando el contrato).
  - CTA (73–77 s): "A ti también te colaron el descuento por financiar. Te leo en comentarios." (villano con taza de café, guiño).

## 3. Estilo visual
- Familia: **ilustración cartoon tipo cómic limpio (aspecto de imagen generada por IA)**, más luminosa que `download-6`.
- Trazo: contorno negro medio-grueso uniforme, sombreado de celda suave.
- Paleta: #edf0f0 y #bfc0bb (concesionario blanco/gris), #879496, #60514f y #241f24 (oscuros del villano), rojo del abrigo del cliente y del coche #b9644f / rojo saturado, verde billete con brillo.
- Fondos: despacho con monitores de bolsa de noche, concesionario acristalado con coche rojo, puerta de cristal, oficina con archivadores, cocina, sala con balanza gigante.
- Luz: luz de día difusa en concesionario; brillo verde emisivo en los billetes; foco cenital en la balanza.
- Textura: limpia, sin grano.

## 4. Personajes
- Villano: cabeza blanca grande, gorro negro, americana/sudadera negra, guantes blancos, reloj dorado, puro. Expresiones: ceja levantada, sonrisa ladeada, guiño, gesto de silencio, preocupación fingida.
- Víctima: cabeza blanca, **abrigo acolchado rojo**, vaqueros; ojos grandes ingenuos, sonrisa, sudor (gota azul), pánico (manos en la cabeza), suspicacia (lupa).
- Secundario: financiero calvo con gafas y traje gris.
- Poses: contar dedos 1/2/3, pescar con caña, entrar por la puerta (caminar), firmar en mesa, entregar bolsa de dinero, abanico de billetes, manos en la cabeza, arrodillarse, examinar con lupa, sentado con café piernas cruzadas.
- 1–3 personajes por toma.
- Movimiento: imagen fija; todo el movimiento es de cámara.

## 5. Texto en pantalla y subtítulos
- Subtítulos **1 palabra por página**, en **~0,50 de la altura**, color **cian/turquesa** bold con **contorno oscuro**, minúsculas; cifras con formato ("$3 000", "$22 000", "$31 000").
- No hay títulos ni rótulos de paso (el número lo hace la mano del personaje).
- Marca de agua TikTok + "@finanz_ia" a la derecha en ~0,45–0,70.

## 6. Cámara y montaje
- Ken Burns permanente: pan dominante (84 % de frames) + push-in (40 %), tramos de ~4 s que cubren la toma.
- Algunos cortes con **desenfoque de movimiento (motion blur / whip)** entre escenas.
- Imagen nueva cada ~4 s; palabra nueva cada ~0,27 s.

## 7. Audio
- Voz masculina, español de España ("coche", "concesionario", "colaron"), narrador indignado-cómplice, **3,66 p/s sin pausas**: probable TTS o locución sin silencios.
- Música/efectos: no verificables.

## 8. Reproducible en nuestro motor
- Gancho con villano → `hook` + `character` (`talk`, cara `smirk`).
- Pasos con dedos → `character` (falta pose) o `list` (StepTag).
- 25.000 vs 22.000 → `versus` / `stat`.
- Interés 9–10 %, comisiones → `stat` / `list`.
- Balanza coche vs billetes → `versus` o `diagram`.
- "$22.000 → $31.000" → `stat` (Counter, BeforeAfter).
- Remate en antítesis → `quote`.
- Consejo con lupa → `character` pose `think`, cara `smirk`.
- CTA comentarios → `cta` (CommentPrompt).
- Poses del motor útiles: `walk` (entrar), `sit` + `type` (firmar), `surprised`/`worried` (manos en la cabeza → no existe "manos en la cabeza"; usar `facepalm`), `shrug`.
- Falta en el motor: (1) dos personajes **diferenciados por vestuario** (gorro negro vs abrigo rojo) y accesorios (puro, reloj, gafas); (2) props: caña de pescar, balanza, coche, bolsa de dinero, pila de papeles, regalo, lupa, bandeja; (3) pose "manos en la cabeza", "arrodillarse", "gesto de silencio", "contar dedos"; (4) gota de sudor; (5) transición whip con desenfoque; (6) subtítulo 1 palabra cian con contorno.

## 9. Copiar / Evitar
- Copiar: **dar color de marca al subtítulo** de 1 palabra (aquí cian; en otros de la cuenta, amarillo) y mantenerlo en toda la serie.
- Copiar: estructura "lo que crees que es un regalo es el anzuelo" + cifra final que muestra el coste real.
- Copiar: personaje víctima con vestuario fijo y reconocible (abrigo rojo) frente al villano.
- Copiar: cerrar con consejo práctico + pregunta personal a comentarios ("¿a ti también…?").
- Evitar: 3,66 p/s sin respirar en 77 s puede fatigar; en nuestro motor dejar micro-pausas de 0,2–0,3 s entre pasos.
