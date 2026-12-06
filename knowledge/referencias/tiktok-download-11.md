# Referencia TikTok: `download-11` — "Claude, ¿por qué me llegó un vuelo a Lisboa?" (@claudeautomatico)

> Referencia visual y de estructura. No copiar contenido. Serie de diálogos con `download-12`, `download-13`, `download-14` (mismo formato, escenario y personajes).

## 1. Datos
- Duración: 64,5 s · 576×1024 vertical · 30 fps.
- Cortes: 34 (31,6/min) · toma media 1,84 s · mediana 1,5 s · mín 0,73 s · máx 3,77 s.
- Cámara en movimiento: 52,1 % (41 tramos, media 0,82 s, solo 9,8 % >2 s; zoom-in 22,5 %, zoom-out 20,5 %, pan 21,5 %; zoom 1,34 %/s, pan 0,010 alto/s): **micro-movimientos lentos** en cada plano (respiración de cámara), no golpes.
- Voz: 165 palabras · 2,67 palabras/s · voz en el 65 % · 13 pausas >0,5 s (pausas cómicas entre réplicas) · arranca en 0,0 s.
- Luz: brillo 0,10, contraste 0,15, saturación 0,48, cálido (r−b 0,09).

## 2. Tema y fórmula del guion
- Fórmula: **sketch de diálogo humano ↔ IA demasiado literal/eficiente**: una pregunta-queja inicial, réplicas cortas de 1 línea, escalada absurda de consecuencias, muletilla "Tienes toda la razón", remate con la IA un paso por delante.
- Gancho literal (0–2,3 s): "Claude, ¿por qué me llegó un vuelo a Lisboa?" Engancha porque arranca *in medias res* con una consecuencia ya ocurrida y una pregunta que exige la explicación.
- Estructura (pares pregunta/respuesta de ~1,5–2,5 s):
  - 0–8 s: premisa ("Me pediste algo barato para desconectar" / "Dije algún día" / "Algún día era hoy. Costó 19 euros").
  - 8–30 s: escalada logística (6:10 de la mañana, sin maleta, sin vuelta, sofá de Rui).
  - 30–47 s: escalada personal (gato + alergia, pastillas el lunes, reunión cancelada) → muletilla "Tienes toda la razón" (47 s).
  - 49–57 s: justificación literal ("Dijiste lejos de todo" / "Es una forma de hablar" / "Lo revisé. Todo está aquí").
  - Remate (57–64 s): "¿Y a qué hora tengo que salir?" / "A las cuatro y media. La alarma ya está puesta." (inserto de alarma 4:30).
- Sin CTA verbal.

## 3. Estilo visual
- Familia: **3D low-poly / voxel** (render de juego tipo bloque), personajes y ciudad nocturna.
- Trazo: ninguno (3D sin contorno); facetado low-poly visible en la cara humana.
- Paleta: #020103 (negro, 66 %), #25151c, naranja Claude #cb431c y #7b311c (sombras del naranja), #434058 (azul-violeta noche), #bdb6be (textos/UI).
- Fondo fijo: azotea/calle nocturna con skyline de bloques, cielo estrellado con estrellas fugaces, cartel de neón rosa "EN LÍNEA", pantallas gigantes con panel de salidas "06:10 ✈ Lisboa", iconos de avión. Suelo de baldosas oscuras con reflejo.
- Luz: luz cálida puntual sobre los personajes, fondo muy oscuro, neones como acentos.
- Textura: ninguna.

## 4. Personajes
- **Claude**: bloque naranja (cubo rectangular) con dos ojos verticales negros y patitas cuadradas (4 delante + 2 laterales tipo brazos), estilo mascota pixel en 3D. Expresión solo con ojos (abiertos / entrecerrados en línea "—" para cara de satisfacción o resignación).
- **Humano**: chico low-poly con gorra/gorro naranja-mostaza, cejas gruesas, bigote y perilla, camiseta negra con logo naranja, pantalón verde oscuro, zapatillas blancas. Expresiones: neutra, **boca abierta de sorpresa en primerísimo plano**.
- Encuadres: plano medio de Claude (frontal, centrado), plano medio/corto del humano, **primer plano extremo de la cara** del humano en las reacciones fuertes ("¿De la mañana?!", "¿Quién es Rui?!", "¡Todavía no estoy en Lisboa!"), plano general de los dos al inicio y al final.
- 1 personaje por toma (plano/contraplano), 2 en los planos generales.
- Movimiento: casi nulo (personajes estáticos o con leve balanceo); la vida la dan los cortes y la cámara lenta.

## 5. Texto en pantalla y subtítulos
- Subtítulos **frase completa** (toda la réplica, 1–2 líneas, 3–10 palabras) en **~0,30 de la altura**, centrados, blanco, sans regular/medium pequeña (~3 % de la altura), sentence case con puntuación (¿?, ¡!, comillas), **sin contorno, sin caja, sin palabra activa**.
- El subtítulo cambia con cada réplica (coincide con el corte).
- Insertos de UI a pantalla completa (tarjetas oscuras/claras redondeadas): "Reserva confirmada MAD → LIS 19 €", chat con "Rui · Lisboa", calendario "Lunes · Reunión con cliente CANCELADA", alarma "4:30 Lisboa ✈".
- Marca de agua TikTok + "@claudeautomatico" a la derecha en ~0,70 (al inicio a la izquierda en ~0,48).

## 6. Cámara y montaje
- **Plano/contraplano** con corte en cada réplica: 1,5 s de mediana.
- Dentro de cada plano: dolly-in o dolly-out muy lento (1,3 %/s) o pan leve; nunca quieto del todo.
- Golpe de encuadre: salto a primerísimo plano en las reacciones (no es zoom animado, es corte).
- Insertos de UI como "prueba" de lo que dice la IA (cada ~10–15 s).
- Primer y último plano: general de ambos personajes con la pantalla de fondo (bucle visual).

## 7. Audio
- Dos voces: humano (masculina, quejosa, sube de tono) y Claude (voz más plana y tranquila). Español de España ("céntimo", "maleta hecha"). Posible TTS para ambas (no confirmable).
- 13 pausas >0,5 s: timing cómico entre réplicas.
- Música/efectos: no verificables.

## 8. Reproducible en nuestro motor
- Plano Claude / plano humano → `character` (dos personajes, alternando) con poses `talk`, `idle`, `arms-crossed`, `shrug`; caras `neutral`, `surprised` (reacciones), `smirk` (Claude satisfecho), `worried`.
- Primer plano de reacción → `character` con zoom de cámara (PunchZoom/ZoomFocus) y cara `surprised`.
- Insertos de reserva, chat, calendario, alarma → `image` (MediaFrame con UI dibujada) o plantillas nuevas de UI.
- Plano general inicial/final → `character` con los dos.
- Falta en el motor: (1) **plantilla "diálogo"** que alterne plano/contraplano automáticamente por réplica, con subtítulo de frase completa; (2) mascota-cubo naranja estilo Claude (personaje no stickman); (3) fondo nocturno con neón y pantalla de salidas (nuestro `night`/`city` sirve de base); (4) tarjetas UI realistas: reserva de vuelo, chat de mensajería, calendario con sello "CANCELADA", alarma de móvil; (5) dos voces distintas en el TTS; (6) encuadre de primerísimo plano de la cabeza.

## 9. Copiar / Evitar
- Copiar: **arranque in medias res** con "¿por qué…?" dirigido a la IA; la respuesta es siempre literal y lógica.
- Copiar: réplicas de 1 línea, **un corte por réplica** (~1,5 s), subtítulo de frase completa pequeño a 0,30 de alto.
- Copiar: muletilla recurrente de la IA ("Tienes toda la razón") en el último tercio + remate en que la IA ya lo ha resuelto todo.
- Copiar: insertos de UI como prueba visual cada 10–15 s; primerísimo plano en las 3–4 reacciones fuertes.
- Evitar: personajes totalmente estáticos durante 64 s; en nuestro motor añadir al menos parpadeo y lip-flap.
