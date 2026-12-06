# Referencia TikTok: `download-3` — "Lo que gasta tu límite de Claude" (@carlosai_, serie "De cero a experto")

> Referencia visual y de estructura. No copiar contenido. Mismo creador que `download`.

## 1. Datos
- Duración: 63,3 s · 576×1024 vertical · 30 fps.
- Cortes: 27 (25,6/min) · toma media 2,26 s · mediana 1,7 s · mín 0,5 s · máx 6,67 s.
- Cámara en movimiento: 12 % (11 tramos, media 0,69 s; casi todo pan 12,2 %, zoom-out 0,7 %; zoom 0,82 %/s). Cámara prácticamente fija.
- Voz: 212 palabras · 3,42 palabras/s · voz en el 79 % · 5 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,14, contraste 0,16, saturación 0,49, cálido (r−b 0,06).

## 2. Tema y fórmula del guion
- Tema: qué consume el límite de uso de Claude. Fórmula: **contraintuitivo con dato propio ("He medido un mes") → mito desmontado → CTA follow → lista de 3 hábitos → antítesis final**.
- Gancho literal (0–3,8 s): "Para que Claude gaste menos, todo el mundo te dice que instales plugins." Engancha porque enuncia la creencia común para romperla después ("lo que se come tu límite no son sus respuestas").
- Bloques:
  - 0–7 s: creencia común (barra de "LÍMITE DE USO" que se llena; etiquetas "PLUGIN MILAGRO" cayendo).
  - 7–15 s: dato: 17 % escribe / 83 % relee (barra dividida).
  - 15–23 s: explicación: "Lo lee todo otra vez" (ventana de chat que se ilumina; contador "RELEÍDO N VECES").
  - 23–29 s: los plugins "casi no ahorran" → sello "< 10 %" ("PRUEBA INDEPENDIENTE").
  - 29–33 s: CTA intermedio: "Por cierto, sígueme, que ahora vienen los tres hábitos que sí funcionan" (botón "+ SÍGUEME").
  - 33–56 s: lista 1-2-3 (una tarea, un chat / no retomes la de ayer / elige Opus o Sonnet al empezar) + extra "/usage".
  - 56–60 s: remate en antítesis: "No gastas por lo que le pides. Gastas por lo que arrastras."
  - CTA final (60–63 s): "Los tres hábitos en la descripción." + chip "@carlosai_".

## 3. Estilo visual
- Familia: **motion graphics tipográfico oscuro con avatar pixel-art** (sin stickman).
- Trazo: tarjetas con borde fino naranja o gris; barras de progreso rayadas con borde luminoso.
- Paleta: #0f0b0b y #2b211d (fondo), #62402c (halos), acento naranja #d57026, texto #ebe5e0, gris #978a85. Cada bloque **tiñe el fondo** de un color (naranja, azul noche, verde, rojo) para separar secciones.
- Fondos: negro con **haces de foco desde arriba** (spotlights en V), partículas tenues y **suelo de retícula en perspectiva** (estilo synthwave) en el tercio inferior.
- Luz: glow naranja en barras, botones y palabra clave; halo radial detrás del titular.
- Textura: partículas/polvo suave, sin grano visible.

## 4. Personajes
- Único personaje: **avatar pixel-art del creador** (busto, pelo rizado, barba, camiseta azul marino), abajo en ~0,85–0,95 de la altura, a izquierda/centro/derecha según el layout.
- Expresión: abre y cierra la boca al hablar (lip-flap de 2 estados); parpadeo/variantes leves.
- Se desplaza de posición entre bloques (centro → esquina inferior izquierda → derecha junto a la lista) y al final aparece con chip "@carlosai_".
- No hay poses corporales (solo busto).

## 5. Texto en pantalla y subtítulos
- Tres capas de texto:
  - **Subtítulo pequeño** en ~0,17 de la altura, blanco, sans bold, karaoke acumulativo palabra a palabra (2–6 palabras), la palabra clave con caja naranja ("entero", "síguéme", "relee", "descripción").
  - **Titular grande** en ~0,33–0,40 de la altura, 2 líneas, sans bold blanca + **palabra clave en serif itálica naranja** ("gaste *menos*", "Lo lee *todo* otra vez", "Gastas por lo que *arrastras*"). Es la "idea" de la toma; cambia con cada corte.
  - **Chip de serie** "DE CERO A EXPERTO" arriba a la izquierda (~0,12), borde naranja, siempre visible.
- Lista persistente: píldoras numeradas pequeñas (①②③) que quedan arriba a la izquierda mientras se explica cada punto.
- Etiquetas en MAYÚSCULAS pequeñas tipo chip ("A MEDIAS", "¡LLENO!", "SIN MEMORIA", "RELEÍDO 6 VECES", "PRUEBA INDEPENDIENTE").
- Marca de agua TikTok + "@carlosai_" a la derecha (~0,55–0,75 de alto).

## 6. Cámara y montaje
- Cámara casi fija; el ritmo viene de **cortes cada 1,7 s (mediana)**, cada uno con un titular nuevo.
- Animaciones internas: barra que se llena, etiquetas que caen y se apilan, sello "< 10 %" que entra rotado, flecha Opus → Sonnet, terminal "/usage" que se escribe, botón "+ SÍGUEME" con glow pulsante.
- Transiciones: corte seco + cambio de tinte de fondo por sección; fundido del titular anterior a gris cuando entra el nuevo (antítesis final apilada).

## 7. Audio
- Voz masculina joven, español de España, ritmo rápido y continuo (3,42 p/s, 5 pausas). No se puede confirmar si es TTS.
- Música y efectos: no verificables.

## 8. Reproducible en nuestro motor
- Barra "LÍMITE DE USO" → `stat`/`chart` (ProgressBar).
- 17 % vs 83 % → `chart` (barra dividida) o `versus`.
- "PLUGIN MILAGRO" cayendo → `kinetic` con etiquetas.
- Chat que se relee → `diagram`/`image` de UI con barrido de luz.
- Sello "< 10 %" → `stat`.
- Lista de 3 hábitos persistente → `list`.
- Opus vs Sonnet → `versus`.
- "/usage" → `code` (Terminal).
- Antítesis final → `quote`/`kinetic` (SerifSwap encaja con la palabra serif itálica).
- CTA → `cta` (FollowCTA).
- Personaje: avatar pixel con `talk`; no usa poses de stickman.
- Falta en el motor: (1) **avatar-mascota fijo con lip-flap** que se reubica entre escenas; (2) fondo con haces de foco + suelo de retícula en perspectiva; (3) tinte de fondo por sección; (4) chip de serie persistente; (5) lista mini persistente en esquina; (6) etiqueta/sello rotado que "golpea".

## 9. Copiar / Evitar
- Copiar: **titular grande con una palabra en serif itálica de acento** + subtítulo pequeño arriba; son dos niveles de lectura.
- Copiar: un corte cada ~1,7 s con titular nuevo cuando no hay personaje animado.
- Copiar: dato propio ("He medido un mes") para dar autoridad al gancho.
- Copiar: cambiar el tinte del fondo en cada sección (problema / explicación / solución).
- Evitar: tres capas de texto a la vez más lista en esquina satura; limitar a 2 capas cuando el titular es largo.
