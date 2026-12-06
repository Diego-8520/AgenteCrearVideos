# Locaciones por oficio + gramática de planos — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Escenarios armados con piezas y recetas (negocios y explicativos), planos que encuadran a un sujeto, profundidad, cortes internos, plantilla `objects` para escenas sin personajes, y reglas que exigen variedad.

**Architecture:** `engine/src/sets.tsx` pasa a ser la carpeta `engine/src/sets/` (el import `../sets` no cambia). Las piezas son componentes SVG registrados por nombre y las recetas son datos. Un módulo puro, `framing.ts`, convierte un plano y la caja del sujeto en una transformación, que se compone con la `Camera` existente. Las escenas `character` y `objects` comparten locación y planos.

**Tech Stack:** Remotion 4.0.548, React 19, zod 4, TypeScript. Las pruebas unitarias de módulos puros usan `node --test` (Node 24 quita tipos de forma nativa; los módulos puros no importan nada en runtime). Los scripts son Python 3 y la crítica visual la hace Gemini vía `scripts/juez_visual.py`.

**Spec:** `docs/superpowers/specs/2026-12-06-locaciones-y-planos-design.md`

## Global Constraints
- Toda animación sale de `useCurrentFrame()` del kit (`engine/src/kit/primitives`). Están prohibidas las animaciones y transiciones CSS. Los filtros SVG estáticos (blur) sí se permiten.
- Nada de hex en piezas ni en recetas: solo `style.*`, o `resolveColor(token)` de `engine/src/styles.ts`.
- Compatibilidad: los storyboards existentes (`set.kind`, incluido `shop`) renderizan igual que antes; `shop` es alias de `preset: "panaderia"`.
- `npm run typecheck` (en `engine/`) sin errores al cerrar cada tarea.
- En Windows: `export PYTHONIOENCODING=utf-8`. Siempre `--brand diego-alejandro-munoz` en renders de prueba.
- Costo: agrupar comandos en una sola llamada. Claude abre imágenes solo para verificar hallazgos del juez.
- Commits con el trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No hacer push.

## Review Focus
1. **Sujeto inexistente** (`shot.subject` con un id que no está en la escena): debe caer a un plano `general` sin romper. Prueba en la Tarea 3.
2. **Pieza desconocida** (`item: "xyz"`): no se dibuja y se avisa en consola. El lint la marca como ERROR. Pruebas en las Tareas 1 y 6.
3. **Encuadre que choca con los subtítulos** (primer plano de un personaje bajo): el sujeto debe quedar por encima de la zona segura inferior. Prueba en la Tarea 3.
4. **Locación más angosta que el cuadro** (`width < 1`), o `x` fuera del rango 0..width: se acota (clamp) y no deja bordes vacíos. Prueba en la Tarea 3.
5. **Storyboards viejos**: barbería, internet y formulario deben seguir validando y renderizando un still sin cambios visibles. Verificación en la Tarea 2.

---

### Task 1: Biblioteca de piezas, paredes y pisos

**Files:**
- Move: `engine/src/sets.tsx` → `engine/src/sets/index.tsx` (mismo contenido; arreglar imports relativos `./` → `../`)
- Create: `engine/src/sets/items/types.ts`, `engine/src/sets/items/oficio.tsx`, `engine/src/sets/items/tecnologia.tsx`, `engine/src/sets/items/index.ts`, `engine/src/sets/walls.tsx`
- Test: `engine/test/items.test.ts`

**Interfaces:**
- Produces:
  - `type ItemProps = { style: VisualStyle; w: number; h: number; frame: number; fx?: ItemFx; color?: string }`. Dibuja la pieza en una caja `(0,0)–(w,h)` con la base apoyada en `y = h`.
  - `type ItemDef = { draw: React.FC<ItemProps>; aspect: number /* w/h */; height: number /* altura relativa al alto del cuadro */; layer: "fondo"|"medio"|"frente"; tags: ("oficio"|"tecnologia")[] }`
  - `const ITEMS: Record<ItemName, ItemDef>` y `type ItemName` (unión literal) en `items/index.ts`
  - `type ItemFx = "pulse"|"blink"|"spin"|"emit"|"shake"|"glow"|"off"`
  - `const ITEM_NAMES: readonly string[]` en `items/names.ts`: lista pura, sin React, para las pruebas y el lint.
  - `Wall: React.FC<{ kind: WallKind; style; W; H; horizon: number }>` y `Floor: React.FC<{ kind: FloorKind; ... }>` en `walls.tsx`. `WallKind = "liso"|"azulejo"|"madera"|"ladrillo"|"franja"`, `FloorKind = "liso"|"damero"|"tablas"`.
- Piezas de oficio: espejo, sillon-barbero, poste-barbero, mostrador, caja-registradora, vitrina, estante, horno, maquina-espresso, pizarra-menu, estante-tazas, mesa-cafe, camilla, escritorio, archivador, banco-herramientas, llanta, gato-hidraulico, perchero, maniqui, planta, reloj, cuadro, lampara, ventana, puerta, letrero.
- Piezas de tecnología: router, ondas-wifi, servidor, nube, laptop, telefono, monitor, torre-antena, satelite, cable-rollo, chip, base-datos, candado, llave, paquete-datos, sobre, globo-tierra, casa, edificio, engranaje, bombilla, bateria, lupa, persona.

- [ ] **Step 1: Write the failing test** `engine/test/items.test.ts`
  ```ts
  import { test } from "node:test"; import assert from "node:assert";
  import { ITEM_NAMES } from "../src/sets/items/names.ts";
  test("biblioteca completa", () => {
    for (const n of ["espejo","sillon-barbero","maquina-espresso","camilla","router","ondas-wifi","servidor","nube"]) assert.ok(ITEM_NAMES.includes(n), n);
    assert.ok(ITEM_NAMES.length >= 50);
    assert.equal(new Set(ITEM_NAMES).size, ITEM_NAMES.length);
  });
  ```
- [ ] **Step 2:** `cd engine && node --test test/` → FAIL (no existe `names.ts`)
- [ ] **Step 3:** Implementar `names.ts`, `types.ts`, las piezas y `walls.tsx`. Además, en `items/index.ts`, un `satisfies Record<(typeof ITEM_NAMES)[number], ItemDef>` para que el typecheck obligue a que todo nombre tenga dibujo. Las piezas usan `style.ground/groundLine/warm/cold/ink/palette` y `style.lineWidth * 0.7`. Los `fx` se calculan con `frame` (por ejemplo `pulse`: escala `1 + 0.05·sin(frame/6)`).
- [ ] **Step 4:** `node --test test/ && npm run typecheck` → PASS
- [ ] **Step 5:** Commit `feat(engine): biblioteca de piezas de oficio y tecnología, paredes y pisos`

### Task 2: Recetas y locación componible

**Files:**
- Create: `engine/src/sets/presets.ts` (puro), `engine/src/sets/Location.tsx`
- Modify: `engine/src/storyboard.ts:93` (esquema `set`), `engine/src/sets/index.tsx` (`SetBackground` delega en `Location` cuando hay `preset`, o cuando `kind === "shop"`)
- Test: `engine/test/presets.test.ts`

**Interfaces:**
- Consumes: `ITEMS`, `ITEM_NAMES`, `Wall`, `Floor` (Tarea 1)
- Produces:
  - `type PlacedItem = { id?: string; item: string; x: number; y?: number /* 0..1, default 0.8 (piso) */; scale?: number; flip?: boolean; layer?: Layer; at?: number; fx?: ItemFx; color?: string }`
  - `type Preset = { wall: WallKind; floor: FloorKind; width: number; items: PlacedItem[]; outdoor?: boolean }`
  - `const PRESETS: Record<string, Preset>` con `panaderia, barberia, cafeteria, consultorio, taller, restaurante, salon-belleza, tienda-ropa`, más `fachada-<cada oficio>` y las conceptuales `vacio, plano-tecnico, mapa, interior-chip, sala-servidores, hogar, ciudad-red`
  - `resolveSet(set: SetSpec): { wall; floor; width; items: PlacedItem[]; conceptual: boolean }`: aplica el preset, luego `wall/floor/width` propios, quita `remove[]` (por `item` o `id`) y agrega `items[]`. Un `kind` legado sin preset devuelve `null` (sigue la ruta antigua).
  - `Location: React.FC<{ spec: ResolvedSet; style; frame; layerOffset?: (layer: Layer) => {x: number; y: number} }>`: dibuja pared, piso y piezas por capa, en coordenadas de locación (ancho = `width·W`).
  - Esquema zod: `set: { kind?, preset?: string, wall?, floor?, width?: number (min 1, max 3), items?: PlacedItem[], remove?: string[], tint?, dim? }`
- [ ] **Step 1: Write the failing test**
  ```ts
  test("receta + overrides", () => {
    const r = resolveSet({ preset: "barberia", wall: "madera", remove: ["reloj"], items: [{ item: "planta", x: 1.7, layer: "frente" }] })!;
    assert.equal(r.wall, "madera");
    assert.ok(r.items.some(i => i.item === "sillon-barbero"));
    assert.ok(!r.items.some(i => i.item === "reloj"));
    assert.ok(r.items.some(i => i.item === "planta" && i.layer === "frente"));
  });
  test("shop es panadería", () => assert.ok(resolveSet({ kind: "shop" })!.items.some(i => i.item === "horno")));
  test("kind legado sin receta", () => assert.equal(resolveSet({ kind: "room" }), null));
  test("toda pieza de receta existe", () => { for (const p of Object.values(PRESETS)) for (const i of p.items) assert.ok(ITEM_NAMES.includes(i.item), i.item); });
  ```
- [ ] **Step 2:** `node --test test/` → FAIL
- [ ] **Step 3:** Implementar `presets.ts`, `Location.tsx` y el cambio de esquema. Cada receta de oficio tiene `width: 2`, con el puesto de trabajo cerca de `x ≈ 0.6` y una pieza `frente`.
- [ ] **Step 4:** `node --test test/ && npm run typecheck` → PASS. Validar los 3 storyboards viejos y sacar un still de cada uno (`python scripts/build_project.py projects/<p> --brand diego-alejandro-munoz --still 5 --out out/qa/compat.png`, en una sola llamada) → render sin errores.
- [ ] **Step 5:** Commit `feat(engine): recetas por oficio y conceptuales, locación componible (shop → panadería)`

### Task 3: Encuadre puro (`framing.ts`)

**Files:**
- Create: `engine/src/framing.ts` (puro)
- Test: `engine/test/framing.test.ts`

**Interfaces:**
- Produces:
  - `type ShotType = "general"|"conjunto"|"entero"|"americano"|"medio"|"primer-plano"|"detalle"|"sobre-hombro"|"pov"`
  - `type Box = { x: number; y: number; w: number; h: number }` en píxeles de locación
  - `frameShot(shot: { type: ShotType; angle?: "normal"|"picado"|"contrapicado"; side?: "izq"|"der" }, subject: Box | null, view: { W: number; H: number; locW: number; safeBottom: number; safeTop: number }): { scale: number; x: number; y: number; horizonShift: number }`. Devuelve la transformación que se aplica a la locación (translate en px y luego scale, con origen arriba a la izquierda).
  - Fracción del alto del cuadro que ocupa el alto del sujeto: `entero 0.55, americano 0.75, medio 1.1, primer-plano 2.2, detalle 1.0` (sobre la caja de la pieza). `general` encaja toda la locación; `conjunto` encaja la unión de las cajas. `picado`: `horizonShift = -0.08·H` y escala ×0.92. `contrapicado`: `+0.08·H` y ×1.08.
- [ ] **Step 1: Write the failing tests**
  ```ts
  const view = { W: 1080, H: 1920, locW: 2160, safeBottom: 1500, safeTop: 250 };
  const andres = { x: 1200, y: 1000, w: 300, h: 540 };
  test("primer plano agranda más que medio", () => assert.ok(frameShot({ type: "primer-plano" }, andres, view).scale > frameShot({ type: "medio" }, andres, view).scale));
  test("general encaja la locación", () => assert.equal(frameShot({ type: "general" }, null, view).scale, view.W / view.locW));
  test("sujeto nulo → general", () => assert.deepEqual(frameShot({ type: "medio" }, null, view), frameShot({ type: "general" }, null, view)));
  test("no tapa subtítulos", () => { const t = frameShot({ type: "primer-plano" }, andres, view); assert.ok((andres.y + andres.h * 0.35) * t.scale + t.y <= view.safeBottom); });
  test("sin bordes vacíos", () => { const t = frameShot({ type: "medio" }, { ...andres, x: 0 }, view); assert.ok(t.x <= 0 && t.x + view.locW * t.scale >= view.W); });
  ```
- [ ] **Step 2:** `node --test test/` → FAIL
- [ ] **Step 3:** Implementar. Para el ancla vertical de `primer-plano`, el ojo del sujeto (35 % superior de su caja) va al 38 % del alto del cuadro. Acotar x/y para no dejar bordes vacíos.
- [ ] **Step 4:** `node --test test/` → PASS
- [ ] **Step 5:** Commit `feat(engine): encuadre por tipo de plano y sujeto`

### Task 4: Planos, cortes internos y profundidad en escenas

**Files:**
- Create: `engine/src/Stage.tsx`
- Modify: `engine/src/storyboard.ts` (`shot`, `shots` en SceneSchema), `engine/src/scenes/index.tsx` (`CharacterScene` usa `Stage`)

**Interfaces:**
- Consumes: `frameShot` (Tarea 3), `Location`/`resolveSet` (Tarea 2)
- Produces:
  - Esquema: `shot?: { type, subject?, angle?, side? }` y `shots?: { at: number; type; subject?; angle?; change?: "corte"|"barrido"|"zoom" }[]`
  - `Stage: React.FC<{ scene: Scene; style; frames; subjects: Record<string, Box>; children: (t: StageTransform) => React.ReactNode }>`: resuelve el plano activo según `frame`. Interpola durante 0.4 s en `barrido`/`zoom`; `corte` salta. Aplica parallax por capa (`fondo` ×0.85 del desplazamiento, `frente` ×1.2, con blur SVG `stdDeviation 6` en `frente`) y pasa la transformación a los hijos (personajes). La `Camera` existente sigue envolviendo todo.
  - Caja de personaje: `{ x: c.x·locW − size·0.3, y: c.y·H − size·1.1, w: size·0.6, h: size·1.1 }`. Caja de pieza: según `ITEMS[item].aspect/height`.
  - `detalle` sobre una pieza: inserto que redibuja la pieza con `w,h` grandes y fondo `Sky` (sin escalar el trazo).
  - `sobre-hombro`: el personaje que no es sujeto se dibuja en `frente`, de espaldas (`facing` opuesto) y a escala ×1.6. `pov`: igual, pero solo con sus manos/objeto (`hold`) abajo.
- [ ] **Step 1:** Escribir `projects/_prueba-planos/storyboard.json`: 1 escena `character`, `preset: "barberia"`, 2 personajes (barbero `cut`, cliente con `cape`) y `shots` general → medio(barbero) → primer-plano(cliente) → detalle(sillon-barbero) → sobre-hombro(cliente), a 1.5 s cada uno.
- [ ] **Step 2:** `npm run typecheck` → FAIL (campos `shots` desconocidos)
- [ ] **Step 3:** Implementar `Stage` y los esquemas. Sin `shot`/`shots`, la escena se ve igual que antes (plano `entero` implícito, transformación identidad).
- [ ] **Step 4:** `npm run typecheck` y un still por plano (`--still 0.7, 2.2, 3.7, 5.2, 6.7`), cosidos con ffmpeg en `out/qa/planos.jpg`, más `python scripts/juez_visual.py projects/_prueba-planos --brand diego-alejandro-munoz --imagen out/qa/planos.jpg` → 5 encuadres distintos, nadie fuera de cuadro, sin bordes vacíos.
- [ ] **Step 5:** Commit `feat(engine): planos por sujeto, cortes internos y profundidad por capas`

### Task 5: Plantilla `objects` y `diagram` con piezas

**Files:**
- Create: `engine/src/scenes/objects.tsx`, `engine/src/links.ts` (puro: geometría de conexiones)
- Modify: `engine/src/storyboard.ts` (enum `template` + `"objects"`), `engine/src/scenes/index.tsx` (registro; `Diagram` usa `ITEMS[nd.item]` si existe, si no `Icon`)
- Test: `engine/test/links.test.ts`

**Interfaces:**
- Consumes: `Stage` (Tarea 4), `ITEMS` (Tarea 1)
- Produces:
  - props de `objects`: `{ items: PlacedItem[] (con id), links?: { from; to; kind: "cable"|"fibra"|"wifi"|"flecha"|"rayo"|"orbita"; flow?: "paquetes"|"pulso"|"none"; at?: number; cut?: number }[], callouts?: { target; text; at?: number; side?: "izq"|"der" }[] }`
  - `linkPath(a: Box, b: Box, kind): string`: path SVG entre los bordes de las cajas (curva suave para `cable`/`fibra`, recta para `flecha`, zigzag para `rayo`, elipse para `orbita`).
  - `wifiArcs(a: Box, b: Box, t: number, n = 3): { cx: number; cy: number; r: number; opacity: number }[]`: arcos que viajan de a a b.
  - Los paquetes se mueven por el path con `getPointAtLength` de `@remotion/paths`. `cut`: desde ese segundo el tramo se vuelve `danger` (resolveColor) y el flujo se detiene.
  - Los rótulos usan una línea guía hacia la caja del objetivo y se acotan a `safeTop..safeBottom`.
- [ ] **Step 1: Write the failing tests**
  ```ts
  test("path une bordes", () => { const d = linkPath({x:0,y:0,w:100,h:100},{x:500,y:0,w:100,h:100},"flecha"); assert.match(d, /^M100,50/); assert.match(d, /500,50$/); });
  test("wifi avanza", () => { const a = wifiArcs(A, B, 0.2), b = wifiArcs(A, B, 0.8); assert.ok(b[0].r > a[0].r); });
  ```
- [ ] **Step 2:** `node --test test/` → FAIL
- [ ] **Step 3:** Implementar `links.ts`, `objects.tsx` y el cambio en `Diagram`.
- [ ] **Step 4:** `node --test test/ && npm run typecheck` → PASS. Crear `projects/_prueba-wifi/storyboard.json`: `objects` con `preset: "hogar"`, router→teléfono por wifi con paquetes, `cut` a los 4 s, rótulo "2,4 GHz", y `shots` general → detalle(router) → medio(teléfono). Sacar stills y pasar el juez → piezas legibles, flujo visible y corte en `danger`.
- [ ] **Step 5:** Commit `feat(engine): plantilla objects (piezas, conexiones, flujo, rótulos) y diagram con piezas`

### Task 6: Transiciones `iris`/`match`, catálogo, lint y reglas del equipo

**Files:**
- Modify: `engine/src/Video.tsx` (`TransitionIn`: `iris` = clipPath circular centrado en el sujeto del primer plano de la escena; `match` = escala y posición de entrada que igualan las del sujeto del plano anterior), `engine/src/storyboard.ts` (enum `transitionIn`)
- Create: `scripts/catalogo_sets.py`
- Modify: `scripts/lint_storyboard.py`, `scripts/muestras_estilo.py`, `skills/storyboard/SKILL.md`, `skills/director-video/references/look.md`, `knowledge/estilos-visuales.md`, `knowledge/brechas-motor.md` (#13 ✅), `knowledge/equipo/{editor-montaje,motion-designer,director-arte}.md` (reglas vigentes), `CLAUDE.md` (mapa + comando)
- Test: `scripts/test_lint_planos.py`

**Interfaces:**
- Consumes: `ITEM_NAMES`/`PRESETS`. El lint de Python los lee con regex de `engine/src/sets/items/names.ts` y `presets.ts` (claves de primer nivel); no se duplican listas.
- Produces:
  - `catalogo_sets.py [--presets a,b] [--brand]`: storyboard temporal en `projects/_catalogo/`, una escena `objects` sin piezas extra por receta, con `shots` general y detalle de su pieza principal. Stills cosidos en `out/catalogo-sets.jpg` y luego el juez.
  - Avisos del lint: `plano repetido >2 seguidos`; `<4 tipos de plano en el video`; `locación nueva sin plano general`; `preset igual al video anterior sin cambiar wall/floor/items`; `escena >3.2 s sin shots ni movimiento de cámara`. ERROR: `pieza desconocida`, `preset desconocido`, `shot.subject inexistente`.
  - `look.md`: línea `Locación: <preset> · <pared> · <piso> · <piezas propias>`. `muestras_estilo.py` la lee y usa ese preset en vez de `room`.
  - Reglas vigentes:
    - Editor: gramática de planos (plano de ubicación al cambiar de locación; alternar escala de plano; corte interno cada 1,5–3 s; sobre-hombro para diálogo).
    - Motion: explicativos con `objects` antes que `icon`; conexiones con flujo; mostrar fallas con `cut`.
    - Director de arte: receta + pared/piso distintos a los del video anterior; una pieza `frente` por locación.
- [ ] **Step 1: Write the failing test** `scripts/test_lint_planos.py`: arma storyboards en memoria con `lint_storyboard.revisar(sb, prev=None) -> list[tuple[str, str]]` (extraer la función si hoy no existe) y comprueba: 3 `shots` iguales seguidos → AVISO "plano repetido"; `item: "xyz"` → ERROR "pieza desconocida"; `subject: "nadie"` → ERROR.
- [ ] **Step 2:** `python scripts/test_lint_planos.py` → FAIL
- [ ] **Step 3:** Implementar el lint, las transiciones, el catálogo y la documentación.
- [ ] **Step 4:** `python scripts/test_lint_planos.py && cd engine && npm run typecheck && cd .. && python scripts/catalogo_sets.py --brand diego-alejandro-munoz && python scripts/lint_storyboard.py projects/2026-12-06-barberia-agenda-sola` → tests en PASS, hoja de catálogo generada con veredicto del juez, y la barbería sin errores nuevos (aparte del hex `#ff5a4f` que ya existía).
- [ ] **Step 5:** Commit `feat: transiciones iris/match, catálogo de locaciones, lint de planos y reglas del equipo`

### Task 7: Validación contra la línea base

**Files:**
- Create: `projects/_validacion-planos/` (copia de 4 escenas de la barbería con `preset: "barberia"`, `shots` y `match`/`iris`) y una escena de `_prueba-wifi`
- Modify: `knowledge/equipo/director-arte.md` (Lecciones: puntaje antes/después)

- [ ] **Step 1:** Renderizar el borrador 540p de `_validacion-planos` (`build_project.py --draft`) y correr `python scripts/qa_todo.py projects/_validacion-planos --brand diego-alejandro-munoz`.
- [ ] **Step 2:** Comparar `distincion` de `out/qa/juez_visual.json` con la línea base 2.6 (promedio) / 1 (distinción). Éxito: distinción ≥ 3 y sin defectos de qa_gemini en encuadres.
- [ ] **Step 3:** Si no se cumple, anotar en Lecciones lo que marcó el juez, corregir la receta o el encuadre y repetir una vez.
- [ ] **Step 4:** Borrar `projects/_prueba-*`, `_catalogo` y `_validacion-planos` (son temporales), dejando el resultado anotado en la bitácora.
- [ ] **Step 5:** Commit `docs: validación de locaciones y planos frente a la línea base del juez`
