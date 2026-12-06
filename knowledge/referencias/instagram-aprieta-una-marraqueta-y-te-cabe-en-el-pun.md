# Referencia Instagram: `aprieta-una-marraqueta…` — "¿Por qué comer mucho pan engorda?"

> Referencia visual y de estructura. No copiar contenido. Mismo estilo/autor probable que `instagram-1-palta-al-dia…`.

## 1. Datos
- Duración: 48,0 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 3 (3,75/min) · toma media 11,98 s · mediana 13,98 s · mín 1,37 s · máx 18,6 s.
- Cámara en movimiento: 13,2 % (11 tramos, media 0,58 s; zoom-in 5,5 %, zoom-out 6,7 %, pan 7,9 %; zoom 1,2 %/s).
- Voz: 136 palabras · 2,91 palabras/s · voz en el 81 % · 6 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,29, contraste 0,24, saturación 0,67, cálido (r−b 0,19).
- Nota: el detector ve pocos cortes porque casi todo cambia **dentro** de la toma (objetos que entran, transformaciones, zoom continuo); en la práctica hay ~8 escenas.

## 2. Guion
- Fórmula: **pregunta paradójica → ingredientes "inocentes" → dato de consumo → dato calórico → demostración física ("apriétala") → explicación fisiológica → mecanismo real (lo que pones encima) → remate reencuadre → pregunta al espectador**.
- Gancho literal (0–3 s): "¿Por qué comer mucho pan engorda? Si una marraqueta es solo harina, agua, sal y levadura." Engancha porque contrapone simplicidad con un efecto que el espectador vive.
- Bloques: 0–2,5 s macro de la miga → pan se parte con destello · 2,5–6 s ingredientes aparecen uno a uno al nombrarlos · 6–11 s saco de pan en báscula (90 kg/año → 0,25 kg/día) · 11,5–15 s "250 kcal" con contador sobre el pan · 15–19 s el pan se comprime a una bola ("80 % aire") · 19–29,5 s esófago y estómago: bolita, línea "lleno" no alcanzada, "poca fibra", vaciado rápido, ondas de hambre · 30–39 s plato: mantequilla, palta, jamón, queso se apilan → dos panes → contador "+600 kcal" → se desvanecen · 40–46 s remate "engorda la tercera marraqueta y lo que le pones encima" (3 panes, el tercero con relleno).
- CTA (46–48 s): pregunta "¿Y tú? ¿Cuántas te comiste hoy?" (comentarios); vuelve al macro de miga del inicio (bucle).

## 3. Estilo visual
- Familia: **ilustración 2.5D semirrealista de comida/anatomía** con brillo, sin personajes.
- Trazo: sin contorno; volumen por degradado, sombra de contacto suave.
- Paleta: #170802, #3a190c, #643b1d (marrones), #e3dcd2 (plato/miga), #aa6e4f, #d9b17d (corteza). Estómago rosa translúcido sobre rojo oscuro.
- Fondos: mesa de madera oscura con viñeta, bokeh marrón cálido, interior corporal rojo con venas.
- Luz: foco cenital central, viñeta muy marcada, glow en la miga/pan "caliente".

## 4. Personajes
- No hay. Protagonista = marraqueta. Props: báscula digital (dígitos rojos), saco, vaso de agua, montones de harina/sal, cubo de levadura, plato, ingredientes, estómago translúcido.
- Movimiento: entradas con caída/escala, compresión del pan, la bola baja por el esófago, ondas concéntricas (hambre), nubecitas al desaparecer.

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,19 del alto**, pequeños, centrados; pasado gris, **activa blanco bold**, palabras clave en **caja azul oscuro con borde** ("harina", "noventa", "250", "aire", "bolita", "fibra", "encima", "600", "tercera", "hoy").
- 1–6 palabras por página, 1–2 líneas.
- Chips de dato en escena: rectángulo oscuro redondeado, número grande naranja + unidad pequeña ("250 kcal", "+600 kcal"), etiquetas blancas ("80 % aire", "lleno", "poca fibra" en verde). Contadores animados (18→178→250; +55→+599→+600).
- Texto "al día" / "al año" incrustado semitransparente en el objeto. Marca de agua: no visible.

## 6. Cámara y montaje
- Casi sin cortes; montaje **dentro del plano**: objetos que entran al nombrarse (sincronía palabra-objeto ≈ 0 s), zoom-out del plato para dar sitio a un segundo pan.
- Transiciones: destello blanco al partir el pan, nube de humo al comprimir, fundido a interior corporal, zoom a macro de miga al final.
- Cambio visual cada ~0,5–1 s.

## 7. Audio
- Voz masculina, español chileno ("marraqueta", "palta"), 2,91 p/s, didáctico. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Pregunta inicial → `hook`.
- Ingredientes que aparecen al nombrarlos → `list` con `items[].at` sincronizados a la voz + íconos.
- 90 kg/año → `stat` (`from` 0, `suffix` " kg").
- "250 kcal" / "+600 kcal" → `stat`.
- "80 % aire" → `stat` o `icon` con `sub`.
- Recorrido por el estómago → `diagram` (nodos: boca → estómago → "hambre") — muy por debajo del original.
- Pregunta final → `cta` con `text` pregunta, sin botón.
- Falta en el motor: (1) **props ilustrados con volumen** (comida, órganos) en vez de íconos planos; (2) transformación de objeto (pan → bola comprimida) / morph; (3) apilado de ingredientes sobre un objeto; (4) chip de dato anclado; (5) ondas concéntricas / partículas / humo como efectos; (6) zoom de cámara que "abre hueco" para un segundo objeto.

## 9. Copiar / Evitar
- Copiar: cada sustantivo que nombra la voz aparece en pantalla en ese mismo instante.
- Copiar: demostración física de la idea abstracta (comprimir el pan = "es casi todo aire").
- Copiar: cerrar con pregunta personal de recuento ("¿cuántas te comiste hoy?") para disparar comentarios, y volver al plano inicial.
- Copiar: contadores que suben hasta la cifra hablada.
- Evitar: tomas de 14–18 s sin novedad; aquí funcionan solo porque algo entra cada 0,5–1 s.
