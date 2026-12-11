# Bitácora — Motion designer

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Un solo CTA, prohibido "sígueme"** (Diego, directiva 2026-12-06): error detectado "SÍGUEME PARA más + SEGUIR > + COMENTA". La plantilla `cta` ya no tiene botón de seguir. Texto del gancho legible en móvil, sin micro-etiquetas. Puerta `cta_single_action_check`.
- **Guía de color** (Diego, 2026-12-06): colores con intención y contraste en elemento, cuadro y video según `knowledge/color.md`; `lint_color` sin avisos o con justificación.
- **Rótulos que acompañan a un objeto** (transcripciones, etiquetas): debajo o al lado del objeto, dentro de 0,3–0,78 H; aparecen con la palabra que los introduce (no con la última) para quedar ≥ 1 s en pantalla.
- **La ruta se integra al video** (Diego 2026-12-10): mini mapa (`RouteHud`, `props.journey` por escena) bajo los subtítulos en las escenas de detalle; en la ruta, `pull` (entra desde la estación) y `dive` (sale zambulléndose en ella) para una sola cámara continua; el estado inicial de cada tramo se coloca sin animar (nunca recorrer otra vez paradas ya pasadas).
- **Procesos por pasos = viaje, no lista** (Diego 2026-12-10: "mejora la representación de los 5 pasos, más dinamismo, más creatividad"). Plantilla `route`: vía de metro en zigzag con rieles y durmientes, estaciones ilustradas con ícono propio (`icon`), carteles que entran deslizándose, viajero que acelera, se inclina, deja estelas y frena con rebote; la estación se enciende con onda y chispas; la cámara sigue al viajero con vaivén. Nada de lista vertical estática.
- **Nunca hex en el storyboard** (principio de marca independiente): popups y `grade` usan tokens (`signal`, `ink`, `muted`, `highlight`…) o semánticos (`danger`, `ok`, `warn`), que la marca puede redefinir en `brand.color`. El lint lo marca como ERROR (2026-12-06: barbería y panadería traían `#ff5a4f` y `#2b3a78`).
- **Las plantillas siguen la variante visual** (`style`): usa `style.*` en vez de `color.*` de la marca, salvo en plantillas de marca (code, cta, title-card).
- **Popups nunca sobre los subtítulos** (feedback de Diego: "algunas animaciones se sobreponen con los subtítulos"): el motor los aparta con `captionBand`; varios popups seguidos con y distinta (≥ 0,06 H); texto largo centrado (x = 0,5).
- **Variedad:** ninguna plantilla > 40 % de las escenas y al menos 4 plantillas distintas por video; las explicaciones dentro de un narrativo pueden ir en `style: "marca-ui"`.
- **Explicativos con objetos** (2026-12-06): para temas técnicos usa la plantilla `objects` (piezas reales: router, servidor, nube, chip…, conexiones `cable/fibra/wifi/flecha/rayo/orbita` con flujo de paquetes o pulsos) antes que `icon`; muestra fallas con `cut` en la conexión; rótulos (`callouts`) cortos. En `diagram`, `item` por nodo en vez de ícono plano. Un `detalle` de la pieza clave por explicación.
- **El cierre no es siempre la tarjeta CTA** (Diego, 2026-12-06: "es la misma escena que los demás videos; existen otras formas de cerrar y agregar la marca"): rotar cierres; la marca puede firmar dentro del mundo con `signature` (sticker o firma con logo + handle de brand.json) sobre la palabra que la nombra ("yo"), y las piezas pueden decir el remate (`aviso-luminoso` con `text`). La plantilla `cta` no dos videos seguidos.
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? Placas con jerarquía por función (`role`: enfasis, dato, contexto, llamada, transicion); el acento es escaso (énfasis y llamadas), los datos y el contexto respiran en ink/muted; la etiqueta inclinada máx. 2 por video; contraste y lectura rápida siempre.

## Lecciones

### 2026-12-10 · plantilla route y mini mapa
- v1 (lista vertical) → Diego: "más dinamismo, más creatividad". v2 (vía en zigzag, estaciones con ícono, viajero con inercia) → "me encanta", pero "se podría incorporar mejor" y "pasa por dos paradas de manera antinatural" (el estado inicial se animaba desde el principio de la línea). v3: estado inicial sin animar, `pull`/`dive`, `RouteHud`, cámara que sigue la estación activa y máscara bajo los subtítulos → aprobado.
- `@remotion/paths` (getPointAtLength/getTangentAtLength) y `@remotion/noise` ya están en el motor: úsalos para recorridos y vaivén de cámara.

- 2026-12-06, rediseño: `resolveColor` en `styles.ts` (tokens + semánticos), popups y grade ya los usan. Brechas abiertas: #3 pill de cifra, #4 chips/tachado, #7 tarjetas A/B (F11), #8 mockups UI, #12 gráficas; #13 sets por oficio; #14 revisar `phone` chat en `marca-claro`.

### 2026-12-05 — Plantilla phone y escenarios shop/storefront
- Nueva plantilla "phone" (search / map / chat) para contar búsquedas en celular; texto mínimo 42 px a 1080 y celular dentro de 0,29–0,95 H.
- Popups con texto largo: x = 0,5 (centrados); en bordes se cortan.

### 2026-12-06 — Feedback: "algunas animaciones se sobreponen con los subtítulos"
- El motor ahora calcula la franja de subtítulos (`captionBand` en Captions.tsx) y aparta los popups automáticamente (contando la inclinación de los sellos). Aun así: varios popups seguidos → dar y distinta (separados ≥ 0,06 H).
- Pose celebrate tapa la cara incluso de frente; usar proud hasta corregir el rig.

## Actualizaciones

## Fuentes que sigue
- remotion.dev/docs y Remotion Elements
- School of Motion

- **Interfaces creíbles** (Diego, 2026-12-09: "mejora el diseño de las interfaces y disposición de los menús"): el chat del celular lleva barra de estado (la hora va ahí, no en una placa aparte), cabecera con avatar y estado ("escribiendo…"), burbujas con hora y checks, barra de escritura y menús como tarjeta (platos con precios, línea punteada y botón). Las notificaciones son banners con ícono de app, remitente y hora, y apartan la cara del celular. En escenas de chat el celular termina encima de la banda de subtítulos (`phoneScale` 0,7, `phoneTop` 0,185). Placas y énfasis legibles también en variantes claras (`darker()` en el motor). Props nuevas en `phone`: `contact`, `clock`, `maxVisible`; en mensajes: `time`, `typing`, `read`, `kind: "menu"` (`title`, `items`, `button`).
- 2026-12-09 · hugo-no-vuelve: nueva pieza `codigo-qr` (placa con QR, `fx: "pulse"`, `text` opcional) y modo `scan` en `phone` (`scanAt`/`savedAt` anclables a palabra, `contact`); la hoja del contacto va bajo el código, fuera de la banda de subtítulos.

- 2026-12-09 · Diego (celular-narrador v2): pidió GSAP en las animaciones. Usar `useGsap` (engine/src/anim/gsap.ts) para entradas con carácter (back.out, elastic.out, stagger); el cuadro manda: timeline pausado + seek.
- 2026-12-09 · hugo-no-vuelve · Diego: "mejora el nivel de detalle de los diagramas de flujo explicativos, me gustan pero quiero que se vean de mayor calidad". → `diagram` ahora es `scenes/diagram.tsx`: tarjetas con volumen y número de paso, `sub` por nodo, nodo activo que late, conexiones curvas con flujo, flecha, pulso con estela y etiqueta por conexión (`edges: [[a, b, "21 días"]]`); los nodos se anclan a la voz con `word`. Usa siempre `sub` y etiquetas: el diagrama explica, no decora. Sobre superficie (`espejo`, `agenda`) las placas de acento usan tinta de contraste (`onBadge`).
- 2026-12-09 · Diego pidió Three.js. Nueva plantilla `three` (@remotion/three): celular 3D toon (MeshToonMaterial 3 tonos + contorno de casco invertido, `flat` sin tone mapping para no alterar colores de marca), cara en CanvasTexture con la misma boca sincronizada (`useMouth`). → Regla: todo sale del cuadro: poses/cámara con `trackAt` (anim/track.ts) calculadas fuera del canvas; prohibido `useFrame`/reloj de three. Render con GL `angle` (remotion.config.ts) o salen cuadros negros. El canvas termina sobre la banda de subtítulos; con overlay arriba baja (`aim`) y se achica (`fill` 0,5). Sobre fondo oscuro, el cuerpo va un punto más claro que la pantalla y con luz de borde de acento, o la silueta se pierde.
- 2026-12-09 · mensaje-diez: un sello en y 0,2 tapó el módulo de cámara del celular 3D. → Regla: la plantilla `three` baja y achica el objeto también con popups en el tercio superior (y < 0,3), no solo con overlay; deja los sellos arriba, no los pongas sobre el objeto.
- 2026-12-09 · Diego (textual): "recuerda que todo objeto principal en pantalla debe tener un alto nivel de detalle y buena calidad". → Regla: el objeto principal de cada escena (personaje, celular, fachada, pieza héroe, diagrama) nunca es un bloque plano: volumen, materiales, partes secundarias (botones, bordes, texturas, brillos, sombra de contacto) y contorno limpio. El juez visual lo puntúa (`detalle_objeto`, mínimo 4/5 para aprobar). En 3D: geometría con partes reales (lentes con anillo y vidrio, botones, puertos, bisel), no una caja con textura.
- 2026-12-09 · celular 3D con detalle (pedido de Diego): canto de metal, vidrio frontal y trasero, módulo de 3 lentes (anillo, vidrio, iris, brillo), flash, micrófono, botones a ambos lados, puerto USB-C, rejillas, logo con el handle del brand pack y reflejo de vidrio que se desliza con el giro. Hoja de revisión: `projects/_pruebas/celular-3d-detalle` (4 vistas fijas). → Regla: lo que se dibuja en canvas (pantalla, espalda) se pinta en cada cuadro dentro del render; planos transparentes van fuera de la geometría que cubren (si quedan dentro, no se ven).
- 2026-12-09 · detalle en objetos principales 2D: el celular de `phone` ahora tiene canto de metal con degradado y bisel negro, botones laterales, isla con cámara frontal, reflejo que sigue la inclinación y sombra de contacto. El cierre con `keyword` es un hilo de comentarios (`scenes/cta.tsx`: cabecera, comentarios previos con avatares y líneas grises sin texto inventado, la palabra clave se teclea, enviar late, se publica con corazón; `classic: true` vuelve al texto simple; `typeAt`, `count` opcionales). → Regla: el bloque del cierre empieza bajo la marca de agua (0,17 H en vertical).
