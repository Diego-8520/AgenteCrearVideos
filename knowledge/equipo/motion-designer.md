# Bitácora — Motion designer

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Rótulos que acompañan a un objeto** (transcripciones, etiquetas): debajo o al lado del objeto, dentro de 0,3–0,78 H; aparecen con la palabra que los introduce (no con la última) para quedar ≥ 1 s en pantalla.
- **La ruta se integra al video** (Diego 2026-12-10): mini mapa (`RouteHud`, `props.journey` por escena) bajo los subtítulos en las escenas de detalle; en la ruta, `pull` (entra desde la estación) y `dive` (sale zambulléndose en ella) para una sola cámara continua; el estado inicial de cada tramo se coloca sin animar (nunca recorrer otra vez paradas ya pasadas).
- **Procesos por pasos = viaje, no lista** (Diego 2026-12-10: "mejora la representación de los 5 pasos, más dinamismo, más creatividad"). Plantilla `route`: vía de metro en zigzag con rieles y durmientes, estaciones ilustradas con ícono propio (`icon`), carteles que entran deslizándose, viajero que acelera, se inclina, deja estelas y frena con rebote; la estación se enciende con onda y chispas; la cámara sigue al viajero con vaivén. Nada de lista vertical estática.
- **Nunca hex en el storyboard** (principio de marca independiente): popups y `grade` usan tokens (`signal`, `ink`, `muted`, `highlight`…) o semánticos (`danger`, `ok`, `warn`), que la marca puede redefinir en `brand.color`. El lint lo marca como ERROR (2026-12-06: barbería y panadería traían `#ff5a4f` y `#2b3a78`).
- **Las plantillas siguen la variante visual** (`style`): usa `style.*` en vez de `color.*` de la marca, salvo en plantillas de marca (code, cta, title-card).
- **Popups nunca sobre los subtítulos** (feedback de Diego: "algunas animaciones se sobreponen con los subtítulos"): el motor los aparta con `captionBand`; varios popups seguidos con y distinta (≥ 0,06 H); texto largo centrado (x = 0,5).
- **Variedad:** ninguna plantilla > 40 % de las escenas y al menos 4 plantillas distintas por video; las explicaciones dentro de un narrativo pueden ir en `style: "marca-ui"`.
- **Explicativos con objetos** (2026-12-06): para temas técnicos usa la plantilla `objects` (piezas reales: router, servidor, nube, chip…, conexiones `cable/fibra/wifi/flecha/rayo/orbita` con flujo de paquetes o pulsos) antes que `icon`; muestra fallas con `cut` en la conexión; rótulos (`callouts`) cortos. En `diagram`, `item` por nodo en vez de ícono plano. Un `detalle` de la pieza clave por explicación.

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
