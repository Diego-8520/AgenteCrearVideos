# Plantillas del motor y sus props

Fuente de verdad: `engine/src/scenes/index.tsx`. `*texto*` = énfasis en color de acento. Íconos: nombres Lucide en kebab o Pascal ("shopping-cart", "UserCheck"); lista en https://lucide.dev/icons.

| plantilla | props | notas |
|---|---|---|
| hook | `text`, `icon?`, `perWord?` (cuadros entre palabras, 4), `size?` | palabra a palabra, sin subtítulos |
| kinetic | `lines[]` o `text`, `align?` (left/center), `size?` | líneas entran escalonadas |
| character | `charScale?`; usa `characters[]` y `set.kind` | ver personajes abajo |
| versus | `left`/`right`: `{title, icon, items[]}`, `winner?` (left/right) | vertical: arriba/abajo |
| list | `title?`, `items[]` (string o `{text, icon?, at?}`), `numbered?` | ítems repartidos en 80 % de la escena, o en `at` (s) |
| stat | `value`, `from?`, `prefix?`, `suffix?`, `decimals?`, `label`, `icon?`, `source?`, `duration?` | contador animado; pon `source` si es dato real |
| icon | `icon`, `label?`, `sub?`, `color?` | concepto con ícono grande |
| diagram | `nodes[]` `{id,label,icon}`, `edges?` `[[a,b]]` (por defecto en cadena), `layout?` row/column, `title?` | flechas se dibujan y circula un punto de datos |
| code | `lines[]`, `highlight?[]` o `terminal[]`, `title?` | pantalla de marca |
| quote | `text`, `author?` | |
| chart | `title?`, `bars[]` `{label,value}`, `suffix?` | barras animadas |
| cta | `text`, `handle?`, `button?`, `sub?`, `endscreen?` (16:9 → pantalla final YouTube), `url?` | colores de marca |
| title-card | `index?` ("Capítulo 02"), `title` | colores de marca, videos largos |
| image | `src` (ruta dentro del proyecto), `fit?` contain/cover | |

## Campos comunes de escena
`id, start, end, template, props, characters?, set? {kind}, camera?, transitionIn?, popups?, sfx? [{src, at, volume}], overlay? {text, position}`
- `set.kind`: none, ground, room, street, office, night, space, desk, city
- `camera.move`: push, pull, pan-left/right/up/down, static, keys (from/to {x,y,scale,rotate}), shake; `amount` (total) o `rate` (por segundo: 0,03–0,05 personajes; 0,06–0,10 imágenes fijas); `punches[]` (s)
- `transitionIn`: cut, fade, crossfade (la escena anterior sigue debajo 12 cuadros; lo normal entre tomas con personaje), slide, wipe, curtain, zoom, whip
- `popups[]`: `{at, until?, icon?, text?, x, y, color?, size?, kind: chip|icon|stamp}` — salta con rebote sobre la palabra (tiempos relativos a la escena; toma `at` de voz.json). No los pongas sobre caras ni en la banda de subtítulos.

## Subtítulos (`storyboard.captions`)
`style`: karaoke (marca) | keyword (A: arriba ~0,18, gris→blanco, `*palabra*` del guion en caja de acento) | word (B: una palabra MAYÚS con contorno ~0,62) | phrase (C: frase acumulada ~0,62) | block | none. Sin `style` usa el del brand pack. `position`: top, upper-middle, middle, body, lower.

## Personajes (`characters[]`)
`id, x (0–1), y (0–1, pie; 0.78 por defecto), scale, color?, accessory, poses[], say?, label?`
- `accessory`: none, cap, glasses, tie, laptop, helmet, bow, beard, hair-long, hair-bun
- `poses[]`: `{at, pose, face, facing, toX?}`
  - pose: idle, talk, point, wave, think, shrug, celebrate, walk, run, sit, fall, surprised, type, facepalm, arms-crossed
  - face: neutral, happy, sad, angry, surprised, worried, smirk, dead, sleep
  - facing: left, right, front; `toX` desplaza durante walk/run
- `say`: `{text, at, until?}` bocadillo (máx. ~6 palabras)
- Máx. 3 personajes por toma en vertical; sepáralos ≥ 0,25 en x.
- `type` y `sit` se ven mejor con `set.kind` desk/office.

## Estilos (`meta.style`)
flat-ink (colores de marca), dusk (atardecer cálido), midnight (azul noche), storybook (papel crema), neon (oscuro saturado). Fuente: `engine/src/styles.ts`.
