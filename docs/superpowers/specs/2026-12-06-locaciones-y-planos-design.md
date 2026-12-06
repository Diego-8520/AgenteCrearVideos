# Locaciones por oficio + gramática de planos (diseño)

Fecha: 2026-12-06. Brecha #13 ampliada a pedido de Diego: "opción B, pero también cambios de escena, enfoques, diferentes planos, para videos más ricos visualmente".

## Por qué
- El juez visual puntúa "distinción" 1-2: la barbería usó el set `shop` (panadería, con panes y horno) 6 veces; los dos videos de negocio usan los mismos 4 sets.
- La cámara actual (`camera.tsx`) transforma el cuadro entero (push, pan, keys) pero no sabe **a quién** encuadra: no hay plano general / medio / primer plano / detalle, ni profundidad, ni cortes dentro de una misma locación. Todo se ve como "plano entero frontal con zoom lento".
- Cada oficio nuevo hoy exige dibujar código SVG nuevo.

## Objetivos
1. Un oficio nuevo se arma con datos (receta), sin código.
2. El mismo oficio puede verse distinto (pared, piezas, disposición).
3. Gramática de planos: el storyboard pide "primer plano de Andrés" o "detalle de la caja" y el motor encuadra solo.
4. Profundidad: capas fondo / medio / frente con parallax y objetos en primer término.
5. Varios planos dentro de una escena (cortes internos) sin repetir el set.
7. **Sirve igual para videos explicativos sin personajes** (Diego, al aprobar: "también se van a crear videos explicando temas complejos, probablemente de tecnología, donde solo será animación de elementos, cosas y representaciones de cosas que tienen forma física, como diagramas, redes o wifi"). Piezas, locaciones y planos son comunes a los dos tipos de video.
6. Las reglas (lint, skills, bitácoras) piden variedad de planos y plano de ubicación al cambiar de locación.

No objetivos: 3D, perspectiva real, imágenes generadas por IA. Anti-objetivo: que cada video necesite tocar código del motor.

## Enfoques considerados (encuadre)
| Enfoque | Cómo | Trade-off |
|---|---|---|
| A. Cámara virtual sobre una locación ancha | La locación mide más que el cuadro; el plano calcula escala y desplazamiento hacia el sujeto | Barato, coherente (mismo lugar desde varios planos). En acercamientos fuertes el trazo engorda |
| B. Composiciones dibujadas por tipo de plano | Cada plano se dibuja aparte | Máximo control, pero multiplica el código por oficio: contradice el objetivo 1 |
| **C. Híbrido (elegido, mi decisión)** | A para general → primer plano; el **detalle** usa un "inserto" que dibuja la pieza en grande con su propio trazo | Coherencia de A + detalles nítidos. Diego eligió B (piezas + recetas) para las locaciones |

## Diseño

### 1. Locaciones componibles (`engine/src/sets/`)
- `items/*.tsx`: unas 25 piezas SVG que respetan `style.*` (colores por token, `lineWidth`). Primera tanda: espejo, sillón-barbero, poste-barbero, mostrador, caja-registradora, vitrina, estante, horno, máquina-espresso, pizarra-menú, estante-tazas, mesa-café, camilla, escritorio, archivador, banco-herramientas, llanta, gato-hidráulico, perchero, maniquí, planta, reloj, cuadro, lámpara colgante, ventana, puerta, letrero.
- Cada pieza declara su caja (ancho/alto relativos) para poder encuadrarla y apoyarla en el piso.
- `presets.ts` (datos): `panaderia`, `barberia`, `cafeteria`, `consultorio`, `taller`, `restaurante`, `salon-belleza`, `tienda-ropa`, más fachadas de cada uno (`fachada-<oficio>`: toldo, vitrina, letrero con token de color).
- Pared (`liso`, `azulejo`, `madera`, `ladrillo`, `franja`) y piso (`liso`, `damero`, `tablas`).
- Esquema de storyboard (compatible hacia atrás):
  ```json
  "set": { "preset": "barberia", "wall": "azulejo", "floor": "damero", "width": 2,
           "items": [{ "item": "planta", "x": 1.7, "layer": "frente" }], "remove": ["reloj"],
           "tint": "...", "dim": 0.2 }
  ```
  `width` = ancho de la locación en cuadros (1–3). `x` en coordenadas de la locación. `kind` sigue funcionando; `shop` es alias de `preset: "panaderia"`.

- **Piezas de tecnología y objetos** (misma biblioteca, mismas reglas): router, ondas-wifi, servidor/rack, nube, laptop, teléfono, monitor, torre-antena, satélite, cable, fibra, chip, base-datos, candado, llave, paquete-datos, sobre/correo, globo-tierra, casa, edificio, engranaje, bombilla, batería, reloj, lupa, persona-ícono.
- **Locaciones conceptuales** (recetas sin oficio): `vacio` (fondo de marca con patrón), `plano-tecnico` (retícula tipo plano), `mapa` (calles/regiones vistas desde arriba), `interior-chip` (pistas de circuito), `sala-servidores`, `hogar` (sala con router y dispositivos), `ciudad-red` (edificios conectados).

### 2. Planos (`shot`)
- Campo de escena:
  ```json
  "shot": { "type": "medio", "subject": "andres", "angle": "normal", "side": "izq" }
  ```
- Tipos: `general` (locación completa, plano de ubicación), `conjunto` (2+ personajes), `entero`, `americano`, `medio`, `primer-plano`, `detalle` (inserto), `sobre-hombro` (personaje A de espaldas al frente, B al fondo), `pov` (lo que ve el personaje: manos/pantalla en primer término).
- `subject`: id de personaje o de pieza. El motor calcula escala + desplazamiento desde su caja; respeta zonas seguras de subtítulos.
- `angle`: `normal`, `picado` (horizonte alto, sujeto algo menor), `contrapicado` (horizonte bajo, sujeto mayor). Aproximación 2D, no perspectiva real.
- La `camera` actual se aplica **encima** del plano (push lento, paneo, golpes), así no se pierde nada de lo medido.

### 3. Profundidad
- Capas `fondo` (pared, piezas lejanas), `medio` (personajes y piezas de trabajo), `frente` (piezas que tapan parte del cuadro, desenfocadas con filtro SVG estático).
- Con paneo o cambio de plano, cada capa se mueve a distinta velocidad (parallax), siempre desde `useCurrentFrame()`.

### 4. Cortes internos
- `shots: [{ "at": 0, "type": "general" }, { "at": 1.8, "type": "primer-plano", "subject": "cliente" }]` en una escena: cambia de plano en la misma locación. Transición entre planos: `corte` (por defecto), `barrido` o `zoom` (vuela hacia el sujeto).
- Esto permite cortar cada 1,5–3 s (regla de ritmo del editor) sin crear escenas nuevas ni repetir el set.

### 5. Transiciones nuevas
- `iris` (círculo que cierra sobre un sujeto) y `match` (el sujeto del plano anterior queda en el mismo punto y escala al entrar el siguiente). Sirven para cambios de escena con intención.

### 6. Explicativos: plantilla `objects` (escenas sin personajes)
- Escena con locación + piezas colocadas + conexiones animadas + rótulos, encuadrable con los mismos planos (p. ej. general de la casa → detalle del router → seguir el paquete por el cable).
  ```json
  { "template": "objects", "set": { "preset": "hogar" },
    "props": {
      "items": [{ "id": "r", "item": "router", "x": 0.3, "y": 0.6, "at": 0, "fx": "pulse" },
                { "id": "t", "item": "telefono", "x": 0.75, "y": 0.55, "at": 0.8 }],
      "links": [{ "from": "r", "to": "t", "kind": "wifi", "flow": "paquetes", "at": 1.2 }],
      "callouts": [{ "target": "r", "text": "2,4 GHz", "at": 2 }] },
    "shots": [{ "at": 0, "type": "general" }, { "at": 2, "type": "detalle", "subject": "r" }] }
  ```
- Conexiones (`kind`): `cable`, `fibra`, `wifi` (ondas concéntricas que viajan), `flecha`, `rayo`, `orbita`. Flujo (`flow`): `paquetes` (puntos o sobres que viajan), `pulso`, `none`; se pueden cortar (`cut: at`) para mostrar fallas.
- Efectos de pieza (`fx`): `pulse`, `blink`, `spin`, `emit` (ondas), `shake`, `glow`, `off` (apagada/gris). Entrada con rebote en `at`.
- Rótulos con línea guía (`callouts`) que respetan zonas seguras de subtítulos.
- La plantilla `diagram` actual acepta `item` por nodo (pieza ilustrada en vez de ícono plano), para diagramas más físicos sin cambiar su uso.

### 7. Herramientas y reglas
- `scripts/catalogo_sets.py`: renderiza cada receta en plano general + 3 planos en una hoja de contacto (`out/catalogo-sets.jpg`) y la pasa por el juez visual. Sirve para QA de piezas nuevas y para que el director de arte elija.
- `lint_storyboard.py` (avisos): mismo plano más de 2 veces seguidas; menos de 4 tipos de plano en el video; locación nueva sin plano general o de ubicación; `preset` igual al del video anterior sin cambiar pared o piezas; escena de más de 3,2 s sin corte interno ni movimiento.
- Skills y bitácoras: `skills/storyboard` (gramática de planos y cuándo usar cada uno), `knowledge/estilos-visuales.md` (receta por oficio), plantilla `look.md` (línea `Locación: preset · pared · piso · piezas propias`), bitácoras de editor, motion y director de arte. `muestras_estilo.py` usa el preset del look.

## Fases
1. Locaciones: piezas (oficio + tecnología), recetas de oficio y conceptuales, paredes, alias `shop`, catálogo. Typecheck + hoja de contacto revisada por el juez.
2. Planos y profundidad: `shot`, `shots`, capas, parallax, inserto de detalle (sujeto = personaje o pieza).
3. Explicativos: plantilla `objects` (piezas, conexiones, flujo, efectos, rótulos) + `item` en `diagram`.
4. Transiciones, lint, skills, bitácoras, `look.md`, `muestras_estilo`.
5. Validación: (a) 3-4 escenas de la barbería con locación propia + planos; (b) una muestra explicativa ("cómo llega el wifi a tu teléfono"); comparar "distinción" del juez contra el 2.6 base.

## Lo que queda al constructor
- El dibujo exacto de cada pieza (siempre con tokens de estilo).
- La fórmula de encuadre por tipo de plano y cómo compensar el grosor del trazo al acercar.
- Cómo se resuelve "sobre-hombro" con los rigs actuales (Toon de espaldas).

## Decisiones mías (revisables)
- Enfoque híbrido para encuadres.
- Las 8 recetas de oficio, 7 conceptuales y la lista de ~50 piezas.
- Una sola biblioteca de piezas para negocios y explicativos (en vez de dos sistemas).
- No hice revisión con subagente constructor: la regla de costo del repo (CLAUDE.md) pide evitar agentes en frío. Revisé el diseño yo mismo contra `sets.tsx`, `camera.tsx`, `storyboard.ts` y `scenes/index.tsx`.
