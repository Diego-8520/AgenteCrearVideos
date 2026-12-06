# Referencia Instagram: `nunca-dejes-que-claude-revise-su-propio-trabajo-se-trague-20` — "Nunca dejes que Claude revise su propio trabajo"

> Referencia visual y de estructura. No copiar contenido.

## 1. Datos
- Duración: 72,3 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 27 (22,4/min) · toma media 2,58 s · mediana 2,6 s · mín 0,6 s · máx 4,6 s.
- Cámara en movimiento: 6,1 % (20 tramos, media 0,22 s; zoom-in 3,1 %, zoom-out 2,7 %, pan 4,2 %): prácticamente estática; los "movimientos" son pops de escala de la tarjeta al entrar.
- Voz: 248 palabras · 3,44 palabras/s · voz en el 85 % · 0 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,20, contraste 0,26, saturación 0,46, neutro (r−b 0,01). Paleta: #08070a (62 %), #231e1c, #edf0ed, #265b4d, #c16834, #75a2a2.

## 2. Guion
- Fórmula: **"Nunca hagas X" ×3 errores → "hay un arreglo y no es otro prompt" → 3 soluciones numeradas (Primero/Segundo/Tercero) → cómo se activan → CTA "te dejo el prompt en la descripción, guárdatelo"**.
- Gancho literal (0–7 s): "Nunca dejes que Claude revise su propio trabajo. Ni que se trague 20 PDF en tu chat. Ni que te dé un precio sin comprobarlo." Engancha por la triple prohibición con ejemplos concretos y reconocibles.
- Bloques: 0–7 tres errores (una tarjeta por error, con tachado rojo); 7–17 promesa ("tres agentes… sí, aunque no programes… en otra sala"); 17–28 agente 1 @lector; 28–39 agente 2 @verificador; 39–45,8 **CTA de seguir a mitad de vídeo** ("si quieres pertenecer al 1 %… sígueme") con tarjeta de perfil y cursor que pulsa "Seguir" → "Siguiendo"; 45,8–63 agente 3 @auditor; 63–68 activación con "@"; 68–72 CTA final.
- Giro: "Y no es otro prompt" (tachado sobre un prompt de ejemplo).
- Remate/CTA: "Te dejo en la descripción el prompt exacto… Guárdatelo."

## 3. Estilo visual
- Familia: **UI-cards / infografía de interfaz** (motion design de tarjetas tipo app, sin ilustración).
- Fondo: casi negro (#08070a) con retícula sutil y viñeta; cada tarjeta proyecta un **glow de color** del tema (naranja = errores/marca, azul = @lector, verde = @verificador, rojo = @auditor, amarillo = aviso).
- Tarjetas: esquinas redondeadas, borde fino de 2 px con brillo, variantes oscura y clara (blanca). Dentro: chips de etiqueta ("AGENTE 1 DE 3", "ERROR 2 · CHAT SATURADO"), bloques monoespaciados ("tools: Read, Grep, Glob"), listas con ✓ verde y ✗ roja, tachados rojos en X sobre opciones incorrectas.
- Barra de progreso superior con 3 pestañas (@lector · @verificador · @auditor) que se rellenan y marcan ✓ al completarse.
- Logo de marca (cuadro naranja con mascota pixel) y foto real del autor en tarjeta de perfil (única imagen no vectorial).
- Textura: no visible.

## 4. Personajes
- No hay personajes ilustrados. Única figura humana: avatar fotográfico circular del creador en la tarjeta de perfil.
- "Personajes" conceptuales = agentes representados como handles "@nombre" en tipografía monoespaciada grande.

## 5. Texto y subtítulos
- Subtítulos arriba, **~0,04–0,05 del alto** (parte superior, sobre la tarjeta), alineados a la izquierda en muchas páginas, sans bold blanco; palabras futuras/pasadas en gris.
- Énfasis: **caja naranja sólida (#d9731f aprox.) detrás de la palabra clave** ("20 PDF", "prompt.", "agentes", "Claude", "memoria", "oficiales,", "1 %", "autoconvence", "listo", "arroba", "Guárdatelo."). Aproximadamente 1 énfasis por frase.
- Páginas de 1–5 palabras, con puntuación.
- **Pie de tarjeta**: pill con contorno del color del tema, en mayúsculas, centrado en ~0,85 del alto, que resume la toma en ≤6 palabras ("PRECIO SIN COMPROBAR = INVENTO", "MISMO CHAT = SE AUTOCONVENCE"). Funciona como segundo subtítulo-resumen.
- Marca de agua: no visible (solo tarjeta de perfil @handle).

## 6. Cámara y montaje
- Cámara fija. Cada corte = cambio de tarjeta (pop/escala ~95→100 % con glow que se enciende). 22 cortes/min.
- Cambios sin corte dentro de la tarjeta cada 0,5–1,5 s: aparece una sub-tarjeta, se tacha algo con X roja, una fila pasa de gris a verde con ✓, se escribe texto en un input ("@auditor revisa este presupuesto"), un ✓ marca un archivo.
- Microinteracción: cursor de ratón que hace clic en "Seguir" y el botón cambia a "✓ Siguiendo" con onda.
- Transiciones: cortes secos con flash de glow.

## 7. Audio
- Voz masculina, español de España, ritmo rápido y continuo (3,44 p/s, sin pausas). Probablemente voz real del creador o clon; no confirmable.
- Música/efectos: no verificable (probables "pop"/"click" en entradas de tarjeta y clic del botón Seguir).

## 8. Reproducible en el motor
- Tres errores con tachado → `list` o `versus` con `winner` + overlay de X roja (falta "tachado").
- "3 agentes de Claude Code" → `title-card` o `icon` con tres chips.
- "Trabajan en otra sala" (tu chat | otra sala) → `versus` (left/right) o `diagram` con 2 nodos.
- Cada agente → `code` (title "@lector", `lines` = tools) + `list` con ✓/✗.
- Activación con @ → `code` con `terminal[]` (texto que se teclea).
- Tarjeta de perfil + botón Seguir → `cta` (`handle`, `button`) a mitad de vídeo.
- CTA final → `cta` ("Guárdatelo", sub "prompt en la descripción").
- Poses: no aplica.
- Falta en el motor: (1) **sistema de tarjetas UI** con temas de color por sección y glow; (2) barra de progreso de pasos (1/3, 2/3, 3/3) persistente; (3) pill-resumen inferior por escena; (4) tachado animado (X roja) sobre un elemento; (5) cursor que hace clic y cambia estado de botón; (6) CTA "sígueme" insertado a mitad de vídeo; (7) caja de énfasis sólida detrás de la palabra en subtítulos superiores.

## 9. Copiar / Evitar
- Copiar: gancho de triple "Nunca… Ni… Ni…" con una tarjeta-error por frase (2–2,5 s cada una).
- Copiar: color fijo por sección (azul/verde/rojo) + barra de progreso 1-2-3 arriba para que el espectador sepa cuánto falta.
- Copiar: pill-resumen inferior de ≤6 palabras que repite la idea de la toma (sirve sin audio).
- Copiar: un cambio dentro de la tarjeta cada ≤1,5 s aunque la cámara no se mueva.
- Evitar: el CTA "sígueme" a mitad corta el flujo; si se usa, que dure ≤6 s y con microinteracción (clic) como aquí.
