# Referencia Instagram: `miras-por-la-rendija…` — "Ganó la B" (parte 2 del tren nocturno, @paralisisaldormir)

> Referencia visual y de estructura. No copiar contenido. **Continuación directa** de `instagram-el-revisor-solo-te-da-una-norma-en-el` (parte 1). Mismo formato que `instagram-coges-el-ultimo-taxi…` y `instagram-la-telecabina…`.

## 1. Datos
- Duración: 112,5 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 0 detectados. **Infra-conteo**: hay ~15 cambios de plano reales (rendija, pasillo, cara, móvil, mano, puerta, ventanilla) pero todos oscuros y similares, el detector no los separa.
- Cámara en movimiento: 8,4 % (tramos muy cortos, media 0,29 s): casi fija; pequeños temblores/ajustes.
- Voz: 2,91 palabras/s · **24 pausas >0,5 s** · arranca en ~0,5 s (frame negro inicial).
- Luz: brillo 0,14 (muy oscuro). Paleta #120c09, #291d19, #573227 (moqueta granate), #444653, #837c82, #cbc0af.

## 2. Guion
- Fórmula: **resultado de la votación anterior ("Ganó la B") sobre las mismas tarjetas-billete → ejecución de la opción (te tumbas y miras por la rendija) → detalle inquietante (dedos grises con hollín) → la amenaza se retira (pies se apartan) → falsa calma (pasillo vacío) → aparición a tu nivel (alguien se tumba como tú: cara de tu madre que no parpadea y sonríe demasiado; "ábreme, cariño") → giro por el móvil (vuelve la cobertura: 14 llamadas perdidas de mamá, "estoy en casa, despierta"; los mensajes anteriores desaparecen del chat → callback a la parte 1: "el revisor tenía razón") → llamada: mamá y la cara dicen "¿dónde estás?" a la vez; "¿quién está ahí contigo?" → la cara deja de sonreír, una mano entra por debajo de la puerta → escapas por poco → la puerta empuja el pestillo → mamá grita "¡sal de ahí!" → única salida: ventanilla a 90 km/h → "¿Qué haces? A / B" → CTA**.
- Gancho literal (0–5 s): "Ganó la B, te tumbas en la moqueta y pegas la cara a la rendija. Los dedos están ahí, a un palmo de tus ojos." Gancho de **serie**: premia a quien votó y abre en plena acción (sin re-presentar el contexto).
- Remate: dilema A "sales al estribo, como el revisor" / B "aguantas la puerta con todo tu peso". CTA: "Sígueme para ver cómo sigue."

## 3. Estilo visual
- Familia: **low-poly 3D de videojuego**, igual que la parte 1.
- Paleta: madera oscura, moqueta granate, luz cálida del pasillo filtrándose bajo la puerta; azul frío del móvil y de la ventanilla.
- Encuadre dominante: **POV a ras de suelo por la rendija** (franja horizontal de luz entre la puerta y la moqueta, con barras negras arriba): toda la primera mitad ocurre en esa franja.
- Mensaje "NO ES TU MADRE" escrito en el vaho de la ventanilla (texto diegético con trazo de dedo) como plano-motivo (55 s, 97–110 s).

## 4. Personajes
- Criatura: pies grises con uñas negras; luego **cara de "madre" gris-azulada de lado** (mejilla en la moqueta), ojo fijo, sonrisa que se ensancha hasta mostrar demasiados dientes, pendiente de aro; mano gris de dedos larguísimos.
- Tú en POV: mano propia (piel) en la moqueta, manos sujetando el móvil.
- Madre real: solo como avatar en la pantalla de llamada "Mamá".
- Expresiones: la sonrisa que crece / desaparece es todo el "acting".

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,17–0,19 del alto**, sans blanco; pasado gris, **activa blanca bold**, palabra clave en **caja negra con marquitas de esquina** ("rendija.", "palmo", "hollín,", "nada.", "apartan", "vacío.", "tumba", "cara,", "parpadea.", "demasiado.", "«Ábreme,", "cobertura.", "catorce", "están", "escribió", "razón.", "Descuelgas.", "contigo?»", "sonreír.", "palpando", "aire.", "pestillo.", "suelta", "«¡Sal", "ventanilla,", "haces?", "estribo,", "Sígueme"). 1–8 palabras, 1–2 líneas.
- Texto diegético: pantalla de bloqueo "1:46 → 1:47" con notificaciones que se apilan (llamadas perdidas, mensaje), chat que pierde burbujas, pantalla de llamada "Mamá" con onda de voz; "NO ES TU MADRE" en el vaho.
- **Tarjetas A/B como billetes** "COCHE CAMA · BILLETE Nº 3" (papel crema, sello rojo circular con la letra, miniatura de la escena a la derecha, subtítulo pequeño): al inicio muestran el resultado anterior (B con **borde verde** = ganadora, A atenuada); al final, nuevas opciones.
- Marca de agua "@PARALISISALDORMIR" en ~0,72 del alto todo el vídeo.

## 6. Cámara y montaje
- Cámara casi fija (8 %); la tensión viene de **lo que entra/sale del encuadre** (pies que se apartan, cara que aparece, mano que avanza).
- Planos largos (5–15 s) en la rendija y el móvil; cortes solo al cambiar de lugar.
- **Composición en capas**: el móvil en primer plano sobre la cara de la rendija en el fondo (60–74 s) = dos amenazas en un solo plano.
- Frame negro inicial (~0,5 s).

## 7. Audio
- Voz masculina, español de España ("moqueta", "descuelgas", "cariño"), 2,91 p/s, 24 pausas (silencios largos en "Y no se mueve nada. Ni un dedo."). TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Apertura "Ganó la B" → `versus` con `winner: right` (resaltado verde).
- POV rendija → falta; aprox. `image` o escena con máscara horizontal.
- Cara de la madre → `character` (`face: smirk` → `neutral`) en primer plano extremo; falta criatura.
- Móvil con notificaciones / llamada → `code` (`terminal`) o `list` como notificaciones; falta mockup de móvil.
- "NO ES TU MADRE" → `quote` o `kinetic` con estilo escrito a mano.
- Dilema final → `versus` (sin `winner`).
- CTA → `cta`.
- Falta en el motor: (1) **plantilla "resultado de votación"** (repite las tarjetas de la parte anterior marcando la ganadora); (2) encuadre POV con máscara/rendija; (3) mockup de móvil (bloqueo con notificaciones que se apilan, chat que borra burbujas, llamada entrante con onda); (4) composición en capas (objeto en primer plano + amenaza al fondo); (5) texto "escrito con el dedo" sobre una superficie; (6) tarjetas A/B temáticas con miniatura; (7) criatura; (8) caja negra en palabra clave; (9) marca de agua persistente.

## 9. Copiar / Evitar
- Copiar: **episodio 2 que empieza con "Ganó la B"** sobre las mismas tarjetas: recompensa al votante y engancha al nuevo sin recapitular.
- Copiar: **callback explícito a la parte anterior** ("el revisor tenía razón") para premiar a quien vio la serie.
- Copiar: giro por móvil (mensajes que desaparecen) y simultaneidad de voces ("lo dice a la vez, con la misma voz").
- Copiar: un **plano-motivo textual** ("NO ES TU MADRE") que vuelve en el clímax.
- Copiar: escalar con lo mínimo en encuadre fijo (pies → cara → mano).
- Evitar: brillo 0,14 y cámara casi fija durante 112 s; en 2D usar contraste alto y algún push lento para no perder retención.
