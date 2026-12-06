# Referencia Instagram: `la-telecabina-se-para…` — "No abráis la ventanilla" (@paralisisaldormir)

> Referencia visual y de estructura. No copiar contenido. Mismo formato de terror interactivo A/B que `instagram-coges-el-ultimo-taxi…`, `instagram-el-revisor…` y `instagram-miras-por-la-rendija…`.

## 1. Datos
- Duración: 116 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 17 (8,79/min) · toma media 6,44 s · mediana 2,78 s.
- Cámara en movimiento: 30,4 % (1,62 %/s): push-in y paneos lentos, sobre todo en planos exteriores.
- Voz: 3,0 palabras/s · **28 pausas >0,5 s** (≈1 cada 4 s) · arranca en 0,0 s (precedido de ~0,4 s en negro).
- Luz: brillo 0,19 (noche), frío. Paleta #1b2131, #0e0e15, #2c3859 (azul nieve nocturna), #4a3933, #5e6275, #babfca. Acentos: rojo de las cabinas, naranja del plumífero de Dani, ámbar del marcador digital.

## 2. Guion
- Fórmula: **flash-forward del monstruo + situación ("la telecabina se para… algo viene corriendo por el cable a cuatro patas") + regla de la autoridad ("pase lo que pase, no abráis la ventanilla") → ambientación (última bajada, noche, tú y Dani frente a frente, cabinas vacías) → incidente (golpe seco, colgando a 80 m) → **cuenta atrás en pantalla 30:00** ("lo que tardamos en llegar a vosotros") → amigo despreocupado (fotos) → aparición (pálido, brazos larguísimos, corre por el cable, apaga la luz de cada pilón) → se para sobre la cabina de delante mirando → 20:00 → **giro por el móvil** (mensaje del verdadero Dani: "me he quedado en la cola") → el Dani de dentro no tiene móvil y no te mira → golpe en el techo, la voz de Dani desde fuera ("ábreme, que me congelo, el de dentro no soy yo") vs Dani de dentro ("ni se te ocurra") → 01:00 → "¿Qué haces? A / B" → CTA**.
- Gancho literal (0–7 s): "La telecabina se para a mitad de la montaña y por el cable viene algo corriendo hacia vosotros, a cuatro patas." Visual: primer plano del ser esquelético pálido de ojos negros sobre el cable (monstruo mostrado en el segundo 0,5).
- Remate: dilema entre dos "Dani". CTA: "Sígueme para ver cómo sigue." sobre plano del monstruo encima de la cabina.

## 3. Estilo visual
- Familia: **low-poly 3D de videojuego** (personajes con pocas caras, sombreado plano).
- Paleta: azul noche dominante, pinos nevados, cabinas rojas, luces cálidas de los pilones; interior de la cabina gris.
- Fondos: ladera nevada con pinos y pistas iluminadas, pilones metálicos con focos, estación con cartel "ÚLTIMA BAJADA 18:3x", interior de la cabina con interfono y ventanilla abatible.
- Criatura: humanoide esquelético blanco, brazos larguísimos, ojos negros grandes (único elemento "brillante" del plano).
- Luz: focos de pilón que se apagan; flash de la cámara del móvil (46 s) como golpe de luz.

## 4. Personajes
- Dani: hombre low-poly con barba, plumífero naranja, pantalón negro; tú en POV (manos sujetando el móvil).
- Criatura pálida (ver arriba).
- Expresiones: mínimas; el miedo lo da el **comportamiento** (Dani mira por la ventana y no te mira; cabeza ladeada).
- Poses: sentado, pulsar interfono, hacer foto con el móvil, mirar por la ventana; criatura a cuatro patas / agachada sobre el cable / pegada a la ventanilla.
- Por toma: 0–1 (muchos planos sin personaje).

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,20 del alto**, sans blanco; palabras pasadas gris tenue, palabra activa **blanca bold**; palabra clave en **caja negra con texto blanco** y marquitas de esquina ("ventanilla»", "interfono:", "fotos", "Mirándoos.", "mensaje", "solo»", "móvil", "broma", "balancea.", "techo,", "voz", "«Ábreme,", "ocurra»", "minuto.", "haces?", "abres", "fías", "Sígueme"). 1–8 palabras, 1–2 líneas.
- Texto diegético: **marcador digital ámbar** de 7 segmentos "--:--" → "30:00" → "29:59" → "20:01" → "20:00" → "19:59" → "01:01" → "01:00" (reloj del relato); pantalla de bloqueo "18:52" con notificación y chat de "Dani" (3 burbujas que aparecen una a una); cartel de estación.
- **Tarjetas A/B**: dos filas apiladas con **miniatura de la escena** a la izquierda (criatura en la ventanilla / Dani de dentro), círculo con letra (A naranja, B azul) y texto corto; se **resalta el borde** (naranja / azul) al leer cada opción.
- Marca de agua "@PARALISISALDORMIR" en ~0,72 del alto todo el vídeo.

## 6. Cámara y montaje
- Alterna 3 capas: exterior amplio (ladera, pilones, cabinas diminutas) / interior (Dani, pantalla) / POV (móvil). Corte cada ~2,8 s de mediana, con tomas largas en el marcador y el chat.
- Push-in lento al marcador y a la criatura; paneo vertical hacia el techo al "golpe" (90 s).
- **Plano-motivo recurrente: el marcador** (4 apariciones) como reloj de tensión.
- Primer frame negro (0–0,4 s) antes del monstruo.

## 7. Audio
- Voz masculina, español de España ("vosotros", "tío", "abráis"), 3,0 p/s, 28 pausas: lectura tensa con silencios. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho con criatura → `character` (no hay criatura; aprox. stickman `face: dead`) o `image`; `set.kind: night`.
- Regla del altavoz → `quote` ("Pase lo que pase, no abráis la ventanilla").
- Dani → `character` (`accessory: beard`), poses `sit`, `type` (móvil), `think`.
- Cuenta atrás 30:00 → 01:00 → `stat` (formato mm:ss no soportado; usar `value` 30 `suffix` " min").
- Chat de Dani → `code` (`terminal`) como chat o `list`.
- A/B → `versus` (sin `winner`) con `left`/`right` + íconos; **falta el resaltado secuencial**.
- CTA → `cta`.
- Falta en el motor: (1) **marcador digital de 7 segmentos con cuenta atrás** como plano-motivo; (2) mockup de móvil (bloqueo + chat con burbujas que entran); (3) tarjetas A/B con miniatura de escena y resaltado al leer; (4) criatura/monstruo; (5) escenario nocturno nevado con pilones y luces que se apagan; (6) planos POV; (7) caja negra en palabra clave del subtítulo; (8) marca de agua persistente; (9) frame negro inicial / flash de luz.

## 9. Copiar / Evitar
- Copiar: **mostrar la amenaza en el primer segundo** y luego retroceder a la ambientación (flash-forward).
- Copiar: **cuenta atrás diegética** que reaparece (30 → 20 → 1 min) como reloj de tensión.
- Copiar: giro por **mensaje de móvil** que cambia el significado de un personaje presente.
- Copiar: dilema A/B **simétrico** (dos versiones del mismo personaje, ambas plausibles) y tarjetas con miniatura.
- Evitar: 116 s con brillo 0,19; en 2D, mantener la silueta del sujeto contrastada y no pasar de ~90 s.
