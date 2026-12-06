# Guía de color y contraste

> **Directiva 2026-12-06:** prohibido el baño de un solo color. Los ambientes ya no tiñen la pared: pared neutra o crema con temperatura, madera, piso real, metal acero, cielo; la utilería rota colores locales (`utileria`). La temperatura del lugar la ponen la luz cálida y la sombra fría, no la pintura. Validación: `color_monochrome_check` (`directiva-2026-12.md`).

Regla de todo el equipo (Diego, 2026-12-06): los colores deben usarse con intención y crear contraste en tres niveles a la vez: **cada elemento**, **cada cuadro** y **el video completo**. Va de la mano con `knowledge/marca-firma.md` (dónde vive la marca). `scripts/lint_color.py` mide lo medible; corre solo dentro de `lint_storyboard.py` y `qa_todo.py`.

## 0. Las capas de color (quién pone cada una)

| Capa | Fuente | Para qué | Peso en cuadro |
|---|---|---|---|
| **Ambiente** | `set.ambiente` (por defecto, el de la receta; `engine/src/styles.ts` → `AMBIENTES`) | Pared, zócalo, piso, muebles y luz del lugar | ~60 % |
| **Personajes y objetos** | `characters[].color`, `items[].color` (`warm`, `cold`, `ok`, `warn`, `danger`) | Separar figura de fondo, contar quién es quién | ~30 % |
| **Acento de marca** | `signal` (`palette[0]`): letreros, UI, placas `enfasis`/`llamada`, firma | Señalar lo que importa | ≤ 10 % |
| **Color script** | `grade` por acto | Emoción del tramo (tinte suave encima de todo) | velo, fuerza ≤ 0,4 |

Con ambiente, la decoración sin color pedido toma la **utilería** del lugar (la luz cálida o fría más lejana en tono a la pared: secadores cian en salón rosa); letreros, avisos y pines de mapa siempre llevan el acento (son anclas). Para pintar una pieza con el acento a propósito: `items[].color: "signal"`.

Regla 60-30-10: si una capa invade a otra (acento en paredes, ambiente igual al personaje), el cuadro pierde lectura.

## 1. Elemento: que cada cosa se lea sola

Contraste medido como en WCAG (luminancia relativa, 1:1 a 21:1):

| Par | Mínimo | Cómo se arregla |
|---|---|---|
| Texto (subtítulos, placas sin caja) sobre fondo | **4,5:1** ideal, **3:1** mínimo (los subtítulos llevan contorno) | Placa con caja (`role: contexto`, `llamada`), mover la placa a zona limpia, otro ambiente |
| Texto dentro de caja/píldora | 4,5:1 | Lo resuelve el motor (`signalInk` sobre acento, `ink` sobre `bgTop`) |
| Personaje vs pared | Tono a **≥ 35°** o, si comparten tono, luminancia **≥ 3:1** | Cambia `characters[].color` al complementario del ambiente (tabla §4) |
| Acento vs pared | Tono a ≥ 25° o luminancia ≥ 3:1 | Otro ambiente para esa escena; el acento nunca se oscurece para "combinar" |
| Pieza clave (`subject` del plano) vs fondo | Que se distinga a 1/4 de tamaño (prueba de la miniatura) | `color` propio en la pieza, capa `frente`, o luz (`fx`) |

- Nunca color solo para informar (sí/no, bien/mal): acompáñalo de ícono o palabra (daltonismo).
- Rojo `danger` y verde `ok` solo con significado (error/éxito), no como decoración.
- El acento no se usa en texto largo: solo palabras clave.

## 2. Cuadro: una sola jerarquía por imagen

1. **Valor primero, tono después.** Si el cuadro en escala de grises no se entiende, el color no lo va a salvar. Figura clara sobre fondo medio u oscuro, o al revés; nunca todo en el mismo valor.
2. **Un foco saturado.** Lo más vivo y con más contraste es lo que el ojo mira primero: debe coincidir con lo que dice la voz en ese momento. Dos focos igual de vivos = ninguno.
3. **Temperatura opuesta entre figura y fondo:** personaje frío en lugar cálido, cálido en lugar frío (§4).
4. **Acento escaso:** 1-2 elementos con acento por cuadro (letrero, placa de énfasis, botón). Si la luz cálida del ambiente cae en el mismo tono del acento, el motor la gira 40° (`conAmbiente`) para que el acento conserve su significado.
5. **Placas y fondo no compiten:** una placa vívida va sobre zona tranquila; sobre fondo cargado, usa caja sobria.
6. **Saturación por profundidad:** fondo más apagado, plano medio con color, frente con el más vivo (o desenfocado).

## 3. Video: que el color cuente la historia

- **Color script (`grade`):** un color por acto que marca el cambio emocional. Nunca dos actos seguidos con el mismo color. Fuerza 0,15-0,3 (más de 0,4 aplana todo).
- **Alterna ambientes:** el mismo ambiente no pasa del 60 % de las escenas con locación ni se repite 3 escenas seguidas. Si la historia vuelve al mismo lugar, cambia su luz (`set.ambiente`: mañana `dia`, noche `tecno`, crisis `fresco`).
- **Contraste de temperatura:** en todo video con 3+ locaciones hay al menos un tramo cálido y uno frío. El giro de la historia es el mejor lugar para cambiar de temperatura.
- **Arco de saturación:** el planteamiento puede ir más contenido; el clímax es el tramo más vivo; un **respiro** (fondo limpio, menos color) antes del golpe hace que pegue.
- **Cierre en la marca:** la firma y el CTA son el único tramo donde el acento domina.
- **Entre videos:** no repitas el mismo ambiente dominante ni el mismo color script del video anterior (`knowledge/registro-creativo.md`).

Arco sugerido (adáptalo a la historia):

| Tramo | Ambiente / luz | Grade |
|---|---|---|
| Gancho | El más contrastado del video | color del conflicto |
| Situación | Ambiente del lugar | `warm` o `cold` según el tono |
| Giro | Temperatura opuesta | cambia de color |
| Clímax | El más saturado | `highlight` o `danger` |
| Respiro | Fondo limpio, menos color | `muted` |
| Cierre | Marca (acento) | `signal` |

## 4. Ambientes y color del personaje (complementario)

| Ambiente | Temperatura | Lugares por defecto | Personaje recomendado | Evitar en personaje |
|---|---|---|---|---|
| `calido` | cálido | panadería, cafetería, hamburguesería | `cold`, `ok` | `warm`, `danger` |
| `atardecer` | cálido | fachadas | `cold`, `ok` | `danger`, `warm` |
| `dia` | cálido | (exterior de día) | `cold`, `ok` | `warn`, `warm` |
| `rosa` | cálido | salón de belleza | `ok`, `warn` | `danger` |
| `retro` | cálido | barbería, restaurante | `warn`, `warm` | `ok`, `cold`, `danger` |
| `fresco` | frío | consultorio, mapa | `warm`, `warn` | `cold`, `danger` |
| `hogar` | frío | hogar, tienda de ropa | `warm`, `warn` | `cold` |
| `taller` | frío | taller | `warn`, `warm` | `cold` |
| `tecno` | frío | servidores, chip, ciudad-red | `warm`, `warn` | `cold` |
| `marca` | neutro | plano técnico, vacío | cualquiera | — (no usar en escenas narrativas) |

Personajes secundarios: un color distinto del protagonista y también legible sobre el ambiente; nunca dos personajes del mismo color en el mismo cuadro salvo que sea el punto (equipo, multitud).

## 5. Qué mide el lint (`scripts/lint_color.py`)
- ERROR: ambiente desconocido.
- AVISO: escena narrativa sin ambiente; texto claro sobre pared < 3:1; acento que se funde con la pared; personaje que se funde con la pared (con color sugerido); un ambiente > 60 %; mismo ambiente 3 escenas seguidas; todas las locaciones de la misma temperatura; dos actos de `grade` seguidos del mismo color; `grade` con fuerza > 0,4.
- Lo que el lint no ve (lo revisan la hoja de cuadros y el juez visual): el foco del cuadro coincide con la voz, piezas clave legibles en miniatura, saturación por profundidad, placas sobre zonas cargadas.

## 6. Checklist por rol
- **Director de arte:** en `look.md`, tabla de tramos con ambiente, color del protagonista y `grade`; justifica cada cambio de temperatura.
- **Animador de personajes / motion designer:** color del personaje según §4 en cada locación; piezas clave con color propio.
- **Editor de montaje:** el cambio de color cae en el corte o el giro, no a mitad de frase.
- **Revisor QA:** hoja de cuadros en escala de grises mentalmente: ¿se lee? ¿un solo foco? ¿cambia el color entre tramos? Avisos de `lint_color` resueltos o justificados.
