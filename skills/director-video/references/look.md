# Plantilla: look del video (`projects/X/look.md`)

Lo entrega el **director de arte** una vez que Diego aprobó el ángulo y el guion, antes del storyboard.

Antes de escribirlo:
1. Lee las columnas visuales de las últimas 3 filas de `knowledge/registro-creativo.md`.
2. Base: `marca-cine` (noche) / `marca-cine-dia` (día). Lo que cambia entre videos es el color script (`grade`, día/noche por acto), el mundo, los personajes y la metáfora; otra variante solo en escenas puntuales (mapa en `knowledge/estilos-visuales.md`).

Reglas de variedad visual: `knowledge/equipo/director-arte.md`.

```markdown
# Look — <slug>

Formato: Fxx · Tono: ... · Últimos 3 looks: <variante · mundo · plantilla dominante>

## Variante de marca
`marca-ui` | `marca-neon` | `marca-cabezon` | `marca-claro` | `marca` → por qué encaja con el formato y en qué se distingue de los anteriores.
Escenas con otra variante (campo `style` de la escena): ...

## Protagonista
Protagonista: <color token> · <accessory> · <outfit> · <hold>   ← línea exacta que lee muestras_estilo.py (tabla de oficios en knowledge/animacion-personajes.md)

## Metáfora visual central
Una imagen que resume el video y vuelve 2-3 veces (p. ej. "el negocio como reloj que se detiene").

## Mundo
Locación: <receta> · <pared> · <piso> · <piezas propias>   ← línea exacta que lee muestras_estilo.py (recetas en engine/src/sets/presets.ts)
Por qué no repite los anteriores y qué hay en pantalla que nunca hemos mostrado. Catálogo: `python scripts/catalogo_sets.py --brand <slug>`.

## Color script (campo `grade` del storyboard)
| Acto | Desde (s) | Color (token: signal, muted, highlight, danger, ok, warn… nunca hex) | Fuerza | Emoción |
|---|---|---|---|---|
| Gancho | 0 | ... | ... | ... |
| Problema | ... | ... | ... | ... |
| Giro | ... | ... | ... | ... |
| Cierre | ... | ... | ... | ... |

## Composición y cámara
Plantilla dominante (máx. 40 % de las escenas), encuadres y gramática de cámara según el formato.

## Motivo visual
Objeto, forma o color que conecta inicio, punto bajo y final.

## Muestras
`python scripts/muestras_estilo.py projects/X --brand <slug>`: 3 variantes en `out/muestras-estilos.jpg` + veredicto del juez visual. Funciona antes del storyboard.
```
