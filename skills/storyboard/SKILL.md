---
name: storyboard
description: "Convierte un guion con voz ya generada en storyboard.json (escenas, plantillas, personajes, cámara, transiciones, efectos) alineado a los tiempos reales de cada palabra, listo para el motor Remotion. Úsala cuando haya que planear tomas, dividir un guion en escenas, retemporizar tras cambiar la voz o decidir qué se ve en cada momento del video."
---

# Storyboard

`storyboard.json` es el contrato entre lo creativo y el motor (`engine/src/storyboard.ts`, validado con zod). Cada escena = una idea visual sincronizada con lo que dice la voz en ese momento.

## Entradas
`guion.txt`, `voz.json` (palabras con `startMs`), `brief.md`, estilo elegido. Catálogo de plantillas y props: `references/plantillas.md`. Reglas medidas: `knowledge/referencias/_resumen-*.md`.

## Cómo cortar
1. Divide por frases/ideas usando los tiempos de `voz.json`: `start` = inicio de la primera palabra de la idea (en s, redondeado a 0,05), `end` = inicio de la siguiente escena. La primera escena empieza en 0; la última termina en `durationSeconds`.
2. Duración de toma: en shorts 1,5–4 s (las referencias cambian algo visual cada ~3 s aunque no haya corte). Si una frase dura > 4 s, divídela o añade cambio interno (pose nueva, `punches`, lista que aparece).
3. Elige plantilla por intención:
   - gancho → `hook` (texto grande) o `character` con situación absurda
   - situación/historia → `character` (personajes con poses y bocadillo)
   - "cómo funciona" → `diagram`
   - comparar → `versus`; pasos/consejos → `list`; cifra → `stat`; concepto → `icon`; tendencia → `chart`
   - capítulo (largo) → `title-card`; cierre → `cta`
4. Varía: no más de 2 escenas seguidas con la misma plantilla. Abre y cierra con personaje cuando el estilo los tenga — los personajes crean continuidad y hacen el video reconocible (y "auténtico" para YouTube).
5. Sincroniza dentro de la escena: tiempos de poses, `say` y `punches` son relativos al inicio de la escena; colócalos sobre la palabra clave (de `voz.json`).
6. Cámara: por defecto `push` suave (0,04–0,08). Las referencias tienen la cámara moviéndose la mayor parte del tiempo con movimientos largos y suaves; usa `punches` solo en palabras de impacto (1 cada 2–3 escenas como máximo).
7. Transiciones: `cut` es lo normal; `fade/slide/whip/zoom/wipe` solo en cambios de bloque.
8. Subtítulos: activos por defecto; el motor los oculta en `hook`, `kinetic`, `cta`, `title-card`, `quote` (el texto ya está en pantalla). Fuerza con `props.captions: true/false`.

## Variedad y look (2026-12-06)
- **Montaje:** escenas de ≥ 1,8 s (salvo un golpe cinético de ~1 s); sin `crossfade` entre escenas distintas (usa `match`, `iris`, `zoom`); si una escena queda corta, únela a la siguiente con un rótulo o alárgala hasta la frase que sigue.
- **Foco cerca del texto:** rótulos en x 0,12–0,88 e y ≤ 0,8, piezas con y ≤ 0,82, chips junto a la cabeza y nunca sobre la cara; si algo debe ir lejos, mueve la cámara (`shot`/`shots`), no lo encojas.
- **Pasos o procesos numerados:** plantilla `route` (vía con estaciones e ícono; `steps` anclados a palabras, `pull` al entrar, `dive` al salir) y `props.journey: {station, word}` en las escenas intermedias para el mini mapa `RouteHud`; no partas cada paso en una escena aparte.
- Sigue el `look.md` del director de arte: `meta.style`, `grade` (color script por acto) y `style` por escena si cambia de variante.
- Colores solo con tokens (`signal`, `muted`, `danger`, `ok`, `warn`…), nunca hex.
- Ninguna plantilla > 40 % de las escenas; ≥ 4 plantillas; algo cambia cada ≤ 3 s (pose, popup, cámara o corte); alterna transiciones.
- Personajes con `outfit` y `hold` del oficio (`knowledge/animacion-personajes.md`).

## Color y contraste (`knowledge/color.md`)
- Cada escena con locación tiene ambiente (de la receta o `set.ambiente`); alterna ambientes y temperatura entre tramos.
- `characters[].color` complementario al ambiente (tabla §4 de la guía); el lint sugiere el color si el personaje se funde.
- `grade`: un color distinto por acto, fuerza 0,15-0,3.

## Marca como firma y variedad interna (2026-12-06, `knowledge/marca-firma.md`)
- **Acento escaso:** el acento vive en UI, señalización, énfasis, llamadas, transiciones y firma; datos, contexto y escenas narrativas respiran (luz de contexto en `grade`: `warm`, `cold`, `muted`; no todo `signal`).
- **Placas por función:** cada popup de texto lleva `role` (`enfasis` escaso, `dato`, `contexto`, `llamada`, `transicion`); ningún molde > 50 %; sellos inclinados máx. 2 (o `rotate` distinto); nunca dos escenas seguidas de palabra centrada.
- **Poses y ángulos:** ≤ 50 % de poses `facing: front`; nunca la misma pose + orientación 3 escenas seguidas; 1-2 planos en `picado`/`contrapicado`.
- **Exteriores abiertos:** `fachada-*`/calle entran en general o conjunto, sin `dim` > 0,35.
- **Tensión e intriga:** escalones por acto (densidad, escala y luz suben hacia el clímax), un respiro antes del giro; ninguna placa ni imagen adelanta la respuesta de una comparación antes de la voz.

## Locaciones y planos (2026-12-06)
- **Locación:** `set: { "preset": "<receta>", "wall": ..., "floor": ..., "width": 1-3, "items": [...], "remove": [...] }`. Recetas: oficios (`panaderia, barberia, cafeteria, consultorio, taller, restaurante, salon-belleza, tienda-ropa`), `fachada-<oficio>` y conceptuales (`vacio, plano-tecnico, mapa, interior-chip, sala-servidores, hogar, ciudad-red`). En una locación con receta, `x` de personajes y piezas va en anchos de cuadro (0..width).
- **Planos:** `shot: { type, subject, angle?, side? }` o cortes internos `shots: [{ at, type, subject, change: corte|barrido|zoom }]`. Tipos: `general, conjunto, entero, americano, medio, primer-plano, detalle` (sobre una pieza = inserto nítido), `sobre-hombro, pov`. `angle`: `picado`/`contrapicado`. El sujeto es un id de personaje, un id de pieza o el nombre de una pieza de la receta.
- **Explicativos sin personajes:** plantilla `objects` con `props.items` (piezas con id, `fx`: pulse/blink/spin/emit/shake/glow/off), `props.links` y `props.callouts`. Ver `engine/src/scenes/objects.tsx`.
- **Objeto 3D (plantilla `three`):** celular narrador en 3D con look toon de la marca (`engine/src/scenes/three.tsx`). Úsala para momentos de volumen (giro que revela la espalda, caída, órbita de cámara), no como fondo de todo el video. `props.keys` = poses `[{at|word, dur, ease, rx, ry, rz, x, y, z, s}]` (grados; x/y/z en alturas del celular; cada llave parte de la anterior), `props.cam` = cámara `[{at|word, dur, dist, az, el}]`, más `faces`, `talk`, `glow`, `shakes`, `screen: "off"`. Sin `keys` entra girando desde abajo. Con gancho arriba (`overlay` top) el celular baja solo.
```json
{ "id": "s2", "template": "three", "props": { "faces": [{"word": "nadie", "face": "sad"}],
  "keys": [{"at": 0, "dur": 0, "ry": -10}, {"word": "espalda", "dur": 0.5, "ry": 180}],
  "cam": [{"at": 0, "dur": 4, "dist": 0.95, "az": 20, "ease": "sine.inOut"}] } }
```
- **Transiciones:** `iris` y `match` usan `focus: {x, y}` (fracción del cuadro donde está el sujeto).
- Reglas de gramática: bitácora del editor; el lint avisa planos repetidos, < 4 tipos, locación sin general, y los avisos de firma (poses frontales, placas idénticas, acento saturado, exteriores cerrados).

```json
{ "id": "s4", "template": "objects", "set": { "preset": "hogar", "remove": ["router"] },
  "props": { "items": [{ "id": "r", "item": "router", "x": 0.5, "y": 0.66, "fx": "pulse" }, { "id": "t", "item": "telefono", "x": 1.4, "y": 0.62 }],
             "links": [{ "from": "r", "to": "t", "kind": "wifi", "at": 0.5, "cut": 4 }],
             "callouts": [{ "target": "r", "text": "2,4 GHz", "at": 1 }] },
  "shots": [{ "at": 0, "type": "general" }, { "at": 2.2, "type": "detalle", "subject": "r" }, { "at": 3.3, "type": "medio", "subject": "t", "change": "zoom" }] }
```

## Directiva 2026-12-06 (`knowledge/directiva-2026-12.md`)
- **Escena 1:** animada (character/objects/phone…) con `overlay: {"text": "3-7 palabras con *clave*"}`; nunca hook/kinetic/title-card sobre fondo plano. Entra por corte (el motor lo fuerza).
- **Sin negros:** cualquier transición sirve (todas dejan la escena anterior debajo); `set.dim` ≤ 0,5.
- **Color local:** nada de `set.tint` en escenas narrativas, `grade` ≤ 0,25 en soft-light (0,4 es el tope duro, nunca `blend: color`). Si un plano queda todo de un material (madera, ladrillo), cambia el ambiente o el plano.
- **Subtítulos:** el motor los pone debajo del torso; no muevas personajes a la banda baja ni pongas popups sobre el gancho (y ≥ 0,3 si hay overlay arriba).
- **Cierre:** `cta` con `keyword` (Comenta X) o una pregunta en `text`; sin "sígueme", sin `button`.

## Validar
Antes de renderizar: `python scripts/lint_storyboard.py projects/X` (sin IA, gratis). Corrige los ERROR; los AVISO se corrigen o se justifican en una línea.

`python scripts/build_project.py projects/X --brand <slug> --only-props` y luego `npx remotion still` de 2–3 escenas clave para revisar composición antes del render completo.

## Ejemplo de escena con personajes
```json
{ "id": "s2", "start": 2.55, "end": 7.2, "template": "character", "set": { "kind": "night" }, "transitionIn": "fade",
  "characters": [
    { "id": "cliente", "x": 0.3, "poses": [{ "at": 0, "pose": "type", "face": "worried", "facing": "right" }, { "at": 2.2, "pose": "shrug", "face": "sad" }],
      "say": { "text": "¿No hay nada?", "at": 1.9, "until": 3.6 } },
    { "id": "rival", "x": 0.75, "accessory": "tie", "poses": [{ "at": 0, "pose": "idle", "facing": "left" }, { "at": 3.4, "pose": "celebrate", "face": "happy", "facing": "left" }], "label": "la competencia" }
  ],
  "camera": { "move": "push", "amount": 0.08, "punches": [3.4] } }
```
