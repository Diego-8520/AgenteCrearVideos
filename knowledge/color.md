# Guía de color y contraste

Regla de todo el equipo (Diego, 2026-12-06): los colores se usan con intención y crean contraste en tres niveles a la vez: **cada elemento**, **cada cuadro** y **el video completo**. Dónde vive la marca (peso del acento, placas, firma): `knowledge/marca-firma.md`. Validación: `scripts/lint_color.py` antes del render (corre dentro de `lint_storyboard.py`) y la puerta `color_monochrome_check` después (`scripts/puertas.py`, ver `directiva-2026-12.md`).

## 0. Capas de color y quién pone cada una

| Capa | Fuente | Para qué | Peso en cuadro |
|---|---|---|---|
| **Lugar (color local)** | ambiente de la locación (`set.ambiente`; por defecto el de la receta) | Pared neutra o crema con temperatura, madera, piso real, metal, cielo | ~60 % |
| **Luz** | `luz`, `calido`, `frio` del ambiente | Temperatura del lugar: luz cálida + sombra fría (no pintura) | velo |
| **Utilería** | `utileria` del ambiente (rota por pieza) | Objetos con colores locales propios: el cuarto nunca queda de un solo tono | ~20 % |
| **Personajes** | `characters[].color` | Separar figura de fondo, contar quién es quién | ~10-15 % |
| **Acento de marca** | `signal`: letreros, avisos, pines, UI, placas `enfasis`/`llamada`, firma | Señalar lo que importa | ≤ 10 % |
| **Color script** | `grade` por acto | Emoción del tramo, tinte suave encima de todo | fuerza ≤ 0,4 |

Regla 60-30-10: si una capa invade a otra (acento en decoración, cuarto de un solo tono, personaje del color de la pared), el cuadro pierde lectura. **Prohibido el baño de un solo color.**

### Cómo lo hace el motor
- **Ambientes** (`engine/src/styles.ts` → `AMBIENTES`): pared neutra o crema con la temperatura del lugar, zócalo, piso y muebles de material real, luz de lámpara; mezclados al 68 % con el fondo de la marca (sigue dentro de la marca). La receta pone uno por defecto (`engine/src/sets/presets.ts` → `AMBIENTE_DE`); `set.ambiente` lo cambia para contar algo (noche → `tecno`, mañana → `dia`).
- **Utilería:** cada pieza sin `color` pedido toma el siguiente color de `utileria` (rotan). Letreros, avisos y pines de mapa siempre llevan el acento (son anclas). Para pintar una pieza con el acento a propósito: `items[].color: "signal"`.
- **Luz:** `warm`/`cold` del estilo son luz de contexto, no el acento; si la luz cálida cae en el tono del acento, el motor la gira 40°. Perspectiva atmosférica (velo sobre pared y fondo) y sombras de contacto frías.
- **Escenas sin locación** (phone, stat, kinetic…): dos luces de contexto en el fondo (fría arriba, cálida abajo); el cierre CTA, halo del acento.
- Una marca puede redefinir los ambientes en `brand.json` → `"ambientes"`.

## 1. Elemento: que cada cosa se lea sola

Contraste medido como en WCAG (luminancia relativa, de 1:1 a 21:1):

| Par | Mínimo | Cómo se arregla |
|---|---|---|
| Texto (subtítulos, placas sin caja) sobre fondo | **4,5:1** ideal, **3:1** mínimo (los subtítulos llevan contorno) | Placa con caja (`role: contexto`, `llamada`), mover la placa a zona limpia, otro ambiente |
| Texto dentro de caja o píldora | 4,5:1 | Lo resuelve el motor (`signalInk` sobre acento, `ink` sobre `bgTop`) |
| Personaje vs pared | Pared neutra: personaje con color saturado. Si comparten tono: luminancia **≥ 3:1** | `characters[].color` con temperatura opuesta a la luz del lugar (§4) |
| Acento vs pared | Tono a ≥ 25° o luminancia ≥ 3:1 | Otro ambiente para esa escena; el acento nunca se oscurece para "combinar" |
| Pieza clave (`subject` del plano) vs fondo | Que se distinga a 1/4 de tamaño (prueba de la miniatura) | `color` propio en la pieza, capa `frente` o luz (`fx`) |

- Nunca color solo para informar (sí/no, bien/mal): acompáñalo de ícono o palabra (daltonismo).
- Rojo `danger` y verde `ok` solo con significado (error/éxito), no como decoración.
- El acento no se usa en texto largo: solo palabras clave.

## 2. Cuadro: una sola jerarquía por imagen

1. **Valor primero, tono después.** Si el cuadro en escala de grises no se entiende, el color no lo salva.
2. **Un foco saturado** que coincide con lo que dice la voz. Dos focos igual de vivos = ninguno.
3. **Temperatura opuesta entre figura y luz:** personaje frío bajo luz cálida, cálido bajo luz fría (§4).
4. **Acento escaso:** 1-2 elementos con acento por cuadro (letrero, placa de énfasis, botón).
5. **Placas y fondo no compiten:** placa vívida sobre zona tranquila; sobre fondo cargado, caja sobria.
6. **Saturación por profundidad:** fondo con velo (lo pone el motor), plano medio con color, frente el más vivo o desenfocado.
7. **Ningún tono domina:** la puerta `color_monochrome_check` falla si una escena narrativa tiene > 85 % de los píxeles de color en un mismo tono.

## 3. Video: que el color cuente la historia

- **Color script (`grade`):** un color por acto que marca el cambio emocional; nunca dos actos seguidos del mismo color; fuerza 0,15-0,3 (más de 0,4 aplana todo).
- **El tinte nunca refuerza la luz del lugar.** Sobre paredes de color local, un `grade` cálido en un lugar cálido (o frío en uno frío) baña todo el cuadro en un tono y falla `color_monochrome_check` (medido en local-arrendado: 98 % → PASS al cambiar el tinte). En escenas con locación usa `muted`/`highlight` o el lado opuesto; los tintes de temperatura fuertes, en escenas sin locación (phone, kinetic, stat).
- **Alterna ambientes:** ninguno pasa del 60 % de las escenas con locación ni se repite 3 escenas seguidas. Si la historia vuelve al mismo lugar, cambia su luz (`set.ambiente`).
- **Contraste de temperatura:** con 3+ locaciones, al menos un tramo cálido y uno frío. El giro es el mejor lugar para cambiar.
- **Arco de saturación:** planteamiento más contenido; clímax el más vivo; un **respiro** (fondo limpio, menos color) antes del golpe.
- **Cierre en la marca:** firma y CTA son el único tramo donde el acento domina.
- **Entre videos:** no repitas el ambiente dominante ni el color script del video anterior (`knowledge/registro-creativo.md`).

| Tramo | Ambiente / luz | Grade |
|---|---|---|
| Gancho | El más contrastado del video | color del conflicto |
| Situación | Ambiente del lugar | `warm` o `cold` según el tono |
| Giro | Temperatura opuesta | cambia de color |
| Clímax | El más saturado | `highlight` o `danger` |
| Respiro | Fondo limpio, menos color | `muted` |
| Cierre | Marca (acento) | `signal` |

## 4. Ambientes y color del personaje

La temperatura del ambiente la pone su luz (el lint la calcula del color `luz` de cada ambiente); el personaje va del lado opuesto.

| Ambiente | Temperatura | Lugares por defecto | Personaje recomendado | Evitar |
|---|---|---|---|---|
| `calido` | cálido | panadería, cafetería, hamburguesería | `cold`, `ok` | `warm`, `danger` |
| `atardecer` | cálido | fachadas | `cold`, `ok` | `warm`, `danger` |
| `dia` | cálido | exterior o interior de día | `cold`, `ok` | `warm`, `warn` |
| `rosa` | cálido | salón de belleza | `ok`, `cold` | `danger` |
| `retro` | cálido | barbería, restaurante | `cold`, `ok` | `danger` |
| `fresco` | frío | consultorio, mapa | `warm`, `warn` | `cold` |
| `hogar` | cálido | hogar, tienda de ropa | `cold`, `ok` | `warm` |
| `taller` | cálido | taller | `cold`, `ok` | `warm` |
| `tecno` | frío | servidores, chip, ciudad-red | `warm`, `warn` | `cold` |
| `marca` | neutro | plano técnico, vacío | cualquiera | no usar en escenas narrativas |

Personajes secundarios: color distinto del protagonista y también legible; nunca dos personajes del mismo color en el mismo cuadro salvo que sea el punto (equipo, multitud).

## 5. Qué se mide

**Antes del render, `lint_color.py`** (dentro de `lint_storyboard.py projects/X --brand <slug>`):
- ERROR: ambiente desconocido.
- AVISO: escena narrativa sin ambiente; texto claro sobre pared < 3:1; acento que se funde con la pared; personaje que se funde con la pared (sugiere color); un ambiente > 60 %; el mismo 3 escenas seguidas; todas las locaciones de la misma temperatura; dos actos de `grade` seguidos del mismo color; `grade` con fuerza > 0,4; `grade` del mismo lado que la luz del lugar.

**Después del render, `puertas.py`** (`qa_todo.py` bloquea si falla): `color_monochrome_check`, `luminance` y demás puertas de `directiva-2026-12.md`.

**A ojo** (hoja de cuadros y juez visual): el foco coincide con la voz, piezas clave legibles en miniatura, saturación por profundidad, placas sobre zonas cargadas.

## 6. Checklist por rol
- **Director de arte:** en `look.md`, tabla de tramos con ambiente, color del protagonista y `grade`; justifica cada cambio de temperatura.
- **Animador de personajes / motion designer:** color del personaje según §4 en cada locación; piezas clave con color propio.
- **Editor de montaje:** el cambio de color cae en el corte o el giro, no a mitad de frase.
- **Revisor QA:** ¿se lee en escala de grises? ¿un solo foco? ¿cambia el color entre tramos? Avisos de `lint_color` y puertas resueltos o justificados.
