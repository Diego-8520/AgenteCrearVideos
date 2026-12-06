# Referencia Instagram: `coges-el-ultimo-taxi…` — "El taxímetro marca una cuenta atrás" (@paralisisaldormir)

> Referencia visual y de estructura. No copiar contenido. Serie de terror interactivo "¿Qué haces? A/B"; mismo canal que `instagram-el-revisor…`, `instagram-la-telecabina…`, `instagram-miras-por-la-rendija…`.

## 1. Datos
- Duración: 118,8 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 25 (12,6/min) · toma media 4,57 s · mediana 3,23 s · mín 0,83 s · máx 15,67 s.
- Cámara en movimiento: 30,1 % (34 tramos, media 1,05 s, 15 % >2 s; zoom-in 16,1 %, zoom-out 4,7 %, pan 17,5 %; zoom 1,1 %/s, pan 0,010 alto/s).
- Voz: 327 palabras · 2,78 palabras/s · voz en el 73 % · **29 pausas >0,5 s** · arranca en 0,0 s.
- Luz: brillo 0,15 (muy oscuro), contraste 0,12, saturación 0,36, neutro-cálido (r−b 0,03).

## 2. Guion
- Fórmula: **"Coges X…" (2.ª persona) + regla extraña de un personaje ("no mires por la ventanilla de la izquierda") → ambientación con hora y detalles → cuenta atrás visible → escalada en 3 golpes (algo corre al lado, radio dice tu nombre, golpes en la ventanilla) → mensaje falso de "tu madre" → prueba imposible (foto desde tu izquierda) → regla rota inminente → "¿Qué haces? A / B" → "Sígueme para ver cómo sigue"**.
- Gancho literal (0–3 s): "Coges el último taxi del aeropuerto y el taxímetro no marca euros. Marca una cuenta atrás." Objeto cotidiano que funciona mal + segunda persona + reloj.
- Bloques: 0–12 s gancho + regla · 12–20 s contexto (03:00, aeropuerto vacío, un taxi) · 20–34 s taxímetro 40:00 bajando ("lo que tenemos para llegar a tu casa") · 34–49 s autovía, ventanilla derecha normal / izquierda: criatura corre a 120 · 49–62 s radio con ruido dice tu nombre, tres golpes con nudillos · 62–70 s no miras, uñas en las rodillas, 20:00 · 70–90 s móvil: "Estoy aquí fuera, a tu izquierda. Mírame, cariño", madre a 600 km, foto tuya desde la izquierda · 90–107 s 05:00, GPS 12 km, para en la misma gasolinera, el taxista se gira por primera vez · 107–116 s A/B.
- Remate: dilema sin resolver. CTA (116–119 s): "Sígueme para ver cómo sigue."

## 3. Estilo visual
- Familia: **low-poly 3D tipo videojuego indie** (personajes y escenarios de polígonos simples con texturas planas) — no es 2D.
- Trazo: sin contorno; sombreado plano y luces puntuales.
- Paleta: #0b080c, #1f171a, #352f32 (negros-granate), #614c45, #917e71, #dac7c1. Acentos: rojo de los dígitos del taxímetro, naranja sodio de farolas, azul del GPS.
- Fondos: autovía nocturna con farolas, interior de taxi (POV), terminal de aeropuerto, gasolinera "24H".
- Luz: nocturna, halos de farolas, viñeta; ligera neblina. Textura: grano leve.

## 4. Personajes
- Tipo: humanos low-poly (taxista calvo, protagonista con chaqueta verde) y **criatura pálida esquelética a cuatro patas** de cabeza calva redonda.
- Expresiones: mínimas (rostro casi neutro); el miedo se cuenta con POV de manos (uñas en rodillas, manos con el móvil).
- Poses: conducir, caminar con maleta, sentado encogido; criatura corre, golpea la ventanilla, de pie inmóvil.
- Por toma: 1–2. Muchas tomas POV sin personaje visible.

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,19 del alto**, sans pequeño centrado; pasado gris, **activa blanco bold**, palabra clave en **caja negra con texto blanco** y marcas de esquina ("espejo…", "casa»", "farolas", "nombre", "nudillos", "frente", "seiscientos", "doce", "misma"). 1–6 palabras, 1–2 líneas. Comillas « » para diálogos.
- Datos diegéticos: dígitos rojos del taxímetro (40:00 → 20:00 → 05:00 → 01:09) que bajan en tiempo real, hora "03:00" naranja gigante, chips "600 km" y "12 km".
- **Tarjetas de elección**: dos paneles apilados en el centro (~0,45–0,65 del alto) con miniatura + círculo "A" verde / "B" rojo + texto corto; se ilumina el borde (verde/rojo) del que se está leyendo.
- Marca de agua: "@PARALISISALDORMIR" centrada en ~0,72 del alto, blanca semitransparente, todo el vídeo.

## 6. Cámara y montaje
- Cortes cada ~3 s; mezcla de POV, plano desde el asiento trasero, cenital de la autovía y primeros planos del taxímetro.
- Zoom-in lento sobre el taxímetro y la criatura (1,1 %/s); paneo/barrido hacia la ventanilla izquierda (giro de cabeza simulado).
- Transiciones: cortes secos; golpe de zoom a "03:00" y "TARIFA 2".
- Cambio sin corte: el taxímetro descuenta cada segundo (reloj vivo = tensión constante).

## 7. Audio
- Voz masculina, español de España ("coges", "vais", "arcén"), 2,78 p/s con muchas pausas dramáticas (29). TTS no confirmable.
- Música / efectos: no verificable (por la imagen, probable ambiente de carretera, radio con estática; no confirmado).

## 8. Reproducible en el motor
- Gancho → `hook` (texto "El taxímetro marca una cuenta atrás").
- Taxímetro 40:00 → 0 → `stat` con formato mm:ss (no existe: `stat` solo cuenta números) — usar `stat` `from` 40 `value` 0 `suffix` " min".
- Escenas de coche → `character` con `set.kind: night`/`street`; poses `sit`, `surprised`, `idle`; cara `worried`.
- Mensaje de "mamá" → `code` (`terminal`) reutilizado como chat, o `image`.
- Dilema A/B → `versus` (`left` A, `right` B, sin `winner`).
- CTA → `cta` ("Sígueme para ver cómo sigue").
- Falta en el motor: (1) estética oscura de terror (criatura, POV, linterna) — el estilo `midnight` es lo más cercano; (2) **reloj/cuenta atrás mm:ss persistente** como HUD; (3) **tarjetas de elección A/B** con resaltado sincronizado; (4) mockup de chat de móvil sostenido por manos; (5) planos POV (manos en primer plano); (6) caja negra en palabra clave del subtítulo; (7) marca de agua del canal persistente.

## 9. Copiar / Evitar
- Copiar: gancho "objeto cotidiano + regla rara + segunda persona" en la primera frase.
- Copiar: un **contador regresivo visible** que reaparece cada 15–20 s (40 → 20 → 5 → 1) para marcar la escalada.
- Copiar: final interactivo "¿Qué haces? La A… o la B…" con tarjetas que se iluminan al leerlas → comentarios + seguimiento.
- Copiar: pausas largas (≈1 cada 4 s) en la voz para tensión.
- Evitar: 2 minutos de vídeo con brillo 0,15; en 2D plano, subir algo el brillo de los fondos para que se lea la escena en móvil.
