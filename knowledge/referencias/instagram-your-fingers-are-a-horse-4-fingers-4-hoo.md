# Referencia Instagram: `your-fingers-are-a-horse-4-fingers-4-hooves-4-gaits-walk-tro` — "Your fingers are a horse – 4 fingers, 4 hooves, 4 gaits"

> Referencia visual y de estructura. No copiar contenido. Vídeo en inglés, **sin voz**: demo de un juego de ritmo (los 4 dedos = 4 patas del caballo) que funciona como reto/tutorial. Útil como modelo de "explicación visual sin narración" y de bucle corto.

## 1. Datos
- Duración: 22,7 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 0 (un único plano/composición fija de principio a fin).
- Cámara en movimiento: 0 %.
- Voz: 0 palabras (sin narración; el audio no está transcrito — probable música/percusión al ritmo de las pisadas, no verificable).
- Luz: brillo 0,16, contraste 0,26. Paleta: #0b0908, #212019, #ece5de, #5e6153, #95afa5, #d59c2d (negro cálido, crema de las manos, verde agua y ámbar como dos colores de carril).

## 2. Guion
- Fórmula: **título-premisa fijo ("YOUR FINGERS ARE A HORSE.") → 4 niveles de dificultad creciente mostrados en tiempo real (Walk → Trot → Canter → Gallop), cada uno ~5 s → pantalla final de reto "WHICH GAIT THREW YOU?" + "Play the game · [url]"**.
- Gancho literal (0 s): texto en pantalla "YOUR FINGERS ARE A HORSE." con "HORSE." en ámbar + subtítulo "4 GAITS · 4 FINGERS" y estado "READY". Engancha por metáfora absurda + invitación implícita a imitarlo con la mano.
- Bloques: 0–1,5 READY (indicador 1-2-3-4); 1,5–7 "LEVEL 1 · WALK — 4 beats · one hoof at a time" (un dedo cada vez, orden 1-2-3-4 con número resaltado arriba); 7–12 "LEVEL 2 · TROT — 2 beats · diagonal pairs" (dos dedos a la vez en diagonal); 12–17,5 "LEVEL 3 · CANTER — 3 beats · then all four in the air"; 17,5–20 "LEVEL 4 · GALLOP — 4 beats · then all four in the air" (más rápido); 20–22,7 cambia el título a "WHICH GAIT THREW YOU?" (ámbar) + "Play the game · …/tap-the-beat" mientras el galope sigue.
- Giro: no hay giro narrativo; la escalada es de velocidad/complejidad.
- Remate: pregunta-reto "WHICH GAIT THREW YOU?" (invita a comentar en qué nivel fallaste).
- CTA: "Play the game" + URL del juego en pantalla; logo de marca abajo.

## 3. Estilo visual
- Familia: **UI de juego de ritmo flat (tipo "Guitar Hero" vertical) + manos ilustradas planas**.
- Composición: 4 carriles verticales (2 ámbar = patas traseras "LEFT HIND / RIGHT HIND", 2 verde agua = delanteras "LEFT FRONT / RIGHT FRONT"), notas en pastilla que bajan por el carril, anillos-objetivo en la base, y dos manos crema en "V" cuyos dedos índice y corazón se pliegan para "pisar" el anillo, que brilla al acertar.
- Trazo: formas planas sin contorno; sombras mínimas; glow en el anillo activo.
- Paleta: fondo negro cálido con textura de puntos muy sutil; ámbar y verde agua como código de 2 colores (traseras / delanteras); crema para las manos; blanco para títulos.
- Tipografía: display condensada bold en mayúsculas para el título; mono/sans pequeña para etiquetas.

## 4. Personajes
- No hay personajes; las **manos** son el actor (dedo que baja = pisada). Estados: dedo extendido, dedo plegado coloreado con el color del carril.

## 5. Texto y subtítulos
- Sin subtítulos (no hay voz). Todo el texto es **rótulo fijo superior** (~0,03–0,09 del alto): título 2 líneas, línea de descripción del nivel ("4 BEATS · ONE HOOF AT A TIME"), pill de nivel ("LEVEL 2 · TROT") + 4 puntos numerados que se iluminan con el pulso.
- Etiquetas sobre cada carril (número 1–4 que se resalta al pisar + nombre de la pata).
- Marca: logo pequeño centrado abajo (~0,90 del alto).

## 6. Cámara y montaje
- Plano único fijo 22,7 s; el ritmo lo dan las notas que caen y los dedos (≈2–4 eventos por segundo, acelerando en Gallop).
- Cambios de sección solo por texto (nivel) y por densidad de notas; sin transiciones.
- Bucle natural: el final ("WHICH GAIT THREW YOU?") enlaza con volver a verlo para intentarlo.

## 7. Audio
- Sin narración. Música/efectos: no verificable (muy probable percusión sincronizada con las pisadas).

## 8. Reproducible en el motor
- Título-premisa con palabra en color → `hook` o `kinetic` (`lines: ["YOUR FINGERS", "ARE A HORSE."]`, palabra resaltada).
- Niveles 1–4 → `list` (`numbered: true`) o `title-card` por nivel (`index: "LEVEL 2"`, título "TROT", `sub: "2 beats · diagonal pairs"`).
- Carriles con notas que caen → falta template `rhythm-lanes` (carriles + notas con tiempos + objetivo que brilla).
- Manos que pisan → falta (no hay manos ni dedos animables; el stickman no sirve).
- Pantalla final de reto → `cta` (`button: "Play the game"`, `sub: url`) o `kinetic` "WHICH GAIT THREW YOU?".
- Sin voz → el motor debería permitir `audio` solo música y escenas guiadas por beat (falta sincronía a BPM).
- Poses: no aplica.
- Falta en el motor: (1) template de carriles/notas sincronizadas a beat; (2) manos ilustradas con dedos animables; (3) indicador de pasos 1–4 que se ilumina por pulso; (4) modo "sin narración" con timing por BPM; (5) rótulo superior fijo persistente que cambia de texto por sección.

## 9. Copiar / Evitar
- Copiar: **metáfora corporal que el espectador puede imitar** con su mano mientras mira (participación física = rewatch).
- Copiar: escalada de dificultad en 4 niveles con nombre y regla de una línea cada uno.
- Copiar: cerrar con pregunta-reto ("¿en cuál fallaste?") que genera comentarios.
- Copiar: código de 2 colores constante (traseras/delanteras) para que la regla se lea sin explicarla.
- Evitar: depender solo de rótulos en inglés y sin voz para público hispano; añadir locución corta o subtítulo por nivel.
