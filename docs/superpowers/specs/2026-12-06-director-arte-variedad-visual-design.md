# Director de arte → variedad visual dentro de la marca + juez Gemini (diseño)

Fecha: 2026-12-06 · Rol: `director-arte` · Enfoque C, elegido por Diego.

## Intención
Que cada video también **se vea** distinto al anterior sin salir de la marca. Lo pide Diego: "que cada video se sienta diferente al anterior, que la creatividad evolucione".

## Diagnóstico
- Los 4 videos usan `marca` con personajes en tienda u oficina, y `character` es la plantilla dominante (7/15 en la barbería).
- El feedback "usa la marca" se convirtió en un solo look.
- No hay concepto visual por video.
- Los estilos medidos en `estilos-visuales.md` nunca se construyeron.

## Enfoques
A. `look.md` + registro visual · B. A + variantes de marca en el motor · **C. B + juez visual Gemini (elegido)**.

## Diseño (implementado)
1. **Motor**:
   - `styles.ts`: 4 variantes derivadas del brand pack (`marca-ui`, `marca-neon`, `marca-cabezon`, `marca-claro`) con textura estática (`pattern`: grid/dots/lines).
   - `storyboard.ts`: `grade[]` (color script: tinte global por acto con fundido de 0,8 s; color en hex o token de marca) y `style` por escena.
   - `Video.tsx` aplica las dos cosas.
   - `build_project.py --style X --out` para generar muestras.
2. **`scripts/juez_visual.py`**: Gemini puntúa marca, distinción frente a los últimos 3 videos (sus `escenas.jpg`), legibilidad, composición y coherencia con `look.md`. Devuelve lo repetido y 3 mejoras, y elige muestra si se le pasan muestras. Escribe `out/qa/juez_visual.json`.
3. **`look.md` por video** (plantilla en `skills/director-video/references/look.md`): variante, metáfora visual, mundo, color script, composición y motivo.
4. **Registro creativo**: columnas Variante / Mundo / Plantilla dominante.
5. **Reglas** (bitácora): nunca la misma variante ni el mismo mundo dos videos seguidos; plantilla dominante ≤ 40 % de las escenas; muestras + juez antes de decidir; juez sobre el borrador.
6. **Mapa formato → variante** en `estilos-visuales.md`. Director, paso 4: look siempre con punto de control. Paso 7: juez visual sobre el borrador.

## Fuera de alcance (otras rondas)
Personaje cabezón con manos y mascota con estados (animador de personajes y motion designer); escenarios nuevos (`set.kind`).
