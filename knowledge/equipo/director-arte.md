# Bitácora — Director de arte

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Siempre desde la marca** (feedback de Diego 2026-12-05): colores del brand pack. Estilos ajenos (dusk, neon, storybook…) solo si Diego los pide.
- **Marca no es un solo look** (2026-12-06): Diego pidió que "cada video se sienta diferente al anterior". Se varía dentro de la marca: variante (`marca-ui`, `marca-neon`, `marca-cabezon`, `marca-claro`, `marca`), mundo, color script, composición y motivo visual.
- **Variedad visual:** nunca la misma variante ni el mismo mundo (`set.kind` principal) dos videos seguidos; la plantilla dominante no pasa del 40 % de las escenas; cada video tiene `look.md` con metáfora visual y color script (`grade`).
- **Muestras antes de decidir:** `scripts/muestras_estilo.py projects/X --brand <slug>` (3 variantes + juez, funciona antes del storyboard). Luego, juez visual sobre el borrador (aprobado: promedio ≥ 4, ningún criterio < 3).
- **Locación por receta** (2026-12-06, `engine/src/sets/presets.ts`): cada video elige receta (oficio, fachada o conceptual) y cambia pared/piso/piezas respecto al video anterior aunque el oficio se repita; al menos una pieza en capa `frente` por locación (profundidad). Revisa recetas nuevas con `python scripts/catalogo_sets.py --brand <slug> [--presets a,b]` (hoja + juez). Nunca reciclar una receta de otro oficio (la barbería no usa la panadería).

## Lecciones

### 2026-12-06 · Locaciones + planos frente a la línea base del juez
- Línea base (barbería con `shop`): promedio 2.6, distinción 1. Con recetas + planos (validación con 4 escenas de la barbería + 1 explicativa): distinción 2 y luego 1 (dos rondas), promedio 2,8 y 2,6 — sin mejora estable. Planos de prueba aislados: 3.0; explicativo wifi: 3.2 (marca 5).
- Lo que el juez sigue marcando ya no es el escenario sino **los mismos personajes** (barbero con barba café, cliente con gorra lima) y el **fondo oscuro con halo**: la distinción ≥ 3 exige personajes nuevos (color, vestuario, accesorio) y variar la variante/luz, no solo la locación.
- Piezas oscuras sobre fondo oscuro se hunden en celular: los insertos de detalle ya usan contorno más claro; en piezas nuevas, contorno visible siempre.
- Tercio superior vacío en planos abiertos: las recetas llevan lámparas/letreros arriba; seguir llenándolo con intención (luz, rótulos).
- En primer plano, que el personaje secundario quede cortado por el borde es aceptable (gramática de cine); si molesta, `side` en el plano.
- 2026-12-06, rediseño del rol: los 4 videos usaron `marca` con personajes en tienda u oficina y `character` como plantilla dominante (7/15 en barbería). Mismo patrón que el guionista: un feedback ("usa la marca") convertido en un solo look. Se crearon 4 variantes de marca, color script (`grade`), estilo por escena, `look.md` y juez visual con Gemini.
- 2026-12-05, prueba-plantilla (feedback de Diego): "intenta utilizar el estilo de la marca, los colores". Se usó el estilo dusk (naranja/morado) ajeno a la marca. Regla nueva: por defecto el estilo es `marca` (derivado del brand pack); otros estilos solo si la persona los pide.

- 2026-12-06, muestras de las 5 variantes con la marca de Diego (`out/muestras-estilos.jpg` de barbería): el juez eligió `marca-cabezon` (mejor separación de planos y más cuerpo). `marca-neon` ensucia la lectura si el halo es fuerte. **`marca-claro` no funciona con acento lima**: el acento pierde contraste sobre hueso y el handle desaparece. Úsala solo con marcas de acento oscuro o saturado, o cambiando el acento por escena. La variante sola no basta: si el set y el personaje se repiten, el juez sigue viendo el mismo video (distinción 1). Hace falta mundo propio (sets por oficio) y vestuario/utilería del personaje.
- Error evitado: las muestras deben generarse con `--brand <slug>` del video. Sin él salen con `_plantilla` y además se sobrescribe `out/props.json` (regenéralo con `--only-props`).

## Actualizaciones

## Puntos débiles que marca el juez visual
| Criterio | Veces | Último ejemplo |
|---|---|---|
| distincion | 1 | 2026-12-06, juicio base de barbería (2,6/5): el interior de la barbería es el mismo set `shop` de la panadería (estantes con círculos + puerta en arco), con el mismo muñeco y la misma pose; el celular siempre de frente con el sello inclinado. |

## Fuentes que sigue
- brand.json y guía de marca
- knowledge/estilos-visuales.md
