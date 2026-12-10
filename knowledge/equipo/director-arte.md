# Bitácora — Director de arte

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **El tinte no refuerza el lugar** (2026-12-06, local-arrendado bloqueado por `color_monochrome_check`): con paredes de color local, `grade` cálido sobre lugar cálido (o frío sobre frío) baña la escena; en escenas con locación usa `muted`/`highlight` o el lado opuesto.
- **Color local, no baños** (Diego, directiva 2026-12-06): "teñir toda una habitación bajo una sola escala de rojos, rosas o morados aplana la imagen". Cada material con su color natural; storytelling = contorno fino, sombra fría, luz cálida, perspectiva atmosférica; explicativo = tarjetas claras sobre fondo profundo. Puerta `color_monochrome_check`.
- **Decoración no es ancla** (2026-12-06, video local-arrendado): la utilería toma color del ambiente (`prop`); el acento solo en letreros, avisos, placas de énfasis/llamada y firma.
- **Guía de color** (Diego, 2026-12-06): colores con intención y contraste en elemento, cuadro y video según `knowledge/color.md`; `lint_color` sin avisos o con justificación.
- **Siempre desde la marca** (feedback de Diego 2026-12-05): colores del brand pack. Estilos ajenos (dusk, neon, storybook…) solo si Diego los pide. Desde la marca ≠ todo en el acento (2026-12-06): las escenas narrativas usan luz de contexto con tokens (`warm`, `cold`, `muted`) y el acento queda en las anclas.
- **Escenas con color propio** (2026-12-06, "se ve muy muerto"): cada locación con ambiente (`set.ambiente`: calido, retro, rosa, fresco, taller, hogar, tecno, atardecer, dia). Nunca escena narrativa en ambiente `marca` (solo grises); alterna ambientes entre tramos.
- **Marca no es un solo look** (2026-12-06): Diego pidió que "cada video se sienta diferente al anterior". Se varía dentro de la marca: variante (`marca-ui`, `marca-neon`, `marca-cabezon`, `marca-claro`, `marca`), mundo, color script, composición y motivo visual.
- **Variedad visual:** nunca la misma variante ni el mismo mundo (`set.kind` principal) dos videos seguidos; la plantilla dominante no pasa del 40 % de las escenas; cada video tiene `look.md` con metáfora visual y color script (`grade`).
- **Muestras antes de decidir:** `scripts/muestras_estilo.py projects/X --brand <slug>` (3 variantes + juez, funciona antes del storyboard). Luego, juez visual sobre el borrador (aprobado: promedio ≥ 4, ningún criterio < 3).
- **Locación por receta** (2026-12-06, `engine/src/sets/presets.ts`): cada video elige receta (oficio, fachada o conceptual) y cambia pared/piso/piezas respecto al video anterior aunque el oficio se repita; al menos una pieza en capa `frente` por locación (profundidad). Revisa recetas nuevas con `python scripts/catalogo_sets.py --brand <slug> [--presets a,b]` (hoja + juez). Nunca reciclar una receta de otro oficio (la barbería no usa la panadería).
- **Lo que el guion nombra se ve y se reconoce** (Diego, 2026-12-06, local-o-google: "mejora el anuncio para que sí parezca un anuncio luminoso, las sillas no se ven"): si la voz dice "aviso de luz", la pieza brilla y titila (`aviso-luminoso`); si dice "sillas patas arriba", hay sillas volteadas en cuadro (`mesa-sillas`). Revisar cada sustantivo visual del guion contra un cuadro antes del preview.
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? Define en look.md el peso del color de marca por elemento (alto en UI/señalización/firma, medido en escenas narrativas), la luz de contexto de cada acto (warm/cold/muted, no todo signal), al menos un tramo de respiro visual y cómo se leen los exteriores (cielo, aire, plano abierto).

## Lecciones

### 2026-12-06 · Marca como firma (feedback de Diego: identidad vs. saturación)
- Diego pidió tratar la marca como firma y anclaje, no como cobertura total. El lint nuevo, corrido sobre los videos ya hechos, confirma el patrón: local-o-google tenía el acento en 16/17 placas y 8 sellos inclinados idénticos; la barbería, 20/25 placas en acento, 14/25 con el mismo molde de chip y el mismo molde dominante que el video anterior.
- Cambios: `knowledge/marca-firma.md` (peso del acento por elemento), `role` en popups (jerarquía tipográfica), cielo y aire en exteriores (`fachada-*`), criterios `equilibrio_marca` y `variedad_interna` en el juez visual.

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

- 2026-12-06 · Diego: "se sigue viendo muy muerto". Causa raíz: todos los estilos `marca-*` salían de grises + lima (warm = acento), así que paredes, piso y muebles eran grises y los props lima. Arreglo: ambientes por locación (`set.ambiente`, ver knowledge/marca-firma.md §1) y warm/cold como luz de contexto. Regla: ninguna escena narrativa en ambiente `marca`; alterna ambientes entre tramos.

- 2026-12-06 · celular-narrador: `color_monochrome_check` falló en la fachada con `fresco`, `calido`, `dia`, `atardecer` y `taller` (83-93 % en un tono: el cielo y el ladrillo toman el mismo tinte); `retro` dio 51 % y pasó. Para medir sin render completo: `build_project.py --still <s>` + `tono_dominante` de `puertas.py`. En la empanadería (azulejo crema + madera) `dia` bañó la escena (97-99 %); `fresco` pasó.
- `marca-claro`: el acento lima sobre fondo claro no se leía (énfasis y gancho). El motor ahora contornea el énfasis con el papel de la marca y el gancho usa la tinta más oscura; revisar de cerca el primer video que use otra variante clara.

- 2026-12-09 · Diego (celular-narrador v2): "Quiero que cada escena sea completamente diferente a la del video anterior. Esto es una regla sumamente importante e infalible… reutilizaste la fachada de las hamburguesas en el segundo 19. En el segundo 52 reutilizaste el fondo difuminado." Regla: nada de locación (preset), fondo degradado (Backdrop), superficie ni personaje (color+accesorio+vestuario) de los 3 videos anteriores; lo bloquea `distinto_anterior_check` (puertas.py) y el lint. Escenas de texto van sobre superficie física (`props.surface`: pizarra, cuaderno, kraft, tiquete) y el celular sobre una locación, nunca sobre degradado.
- 2026-12-09 · Diego (celular-narrador v2): "Quiero que cada escena tenga profundidad. Los elementos tengan disposiciones medianamente reales." Motor: piso en perspectiva de un punto, sombra de contacto en piezas apoyadas, oclusión pared-piso; superficies con mesa en perspectiva, sombra proyectada y objeto en primer plano.
- 2026-12-09 · Diego (celular-narrador v2): "Ten cuidado en como contrastas el amarillo (o verde lima) con el blanco… PEDIDO ANOTADO… palomilla… no se ve." Regla: sobre lima solo tinta oscura (`darker(bgTop, ink)`), nunca blanco ni bgTop claro; en papel claro el lima va como resaltador bajo tinta oscura.
- 2026-12-09 · hugo-no-vuelve · Diego (textual): "en el segundo 40 no hay ningún objeto en el video, la fachada del segundo 11 es fea, la puerta está sobre la ventana, el poste de barbero está muy abajo, la ventana se ve muy mal. Quiero que mejoremos la calidad de detalle para este tipo de escenas, más elementos decorativos. Los objetos de interés y importantes deben tener un mayor detalle y los colores deben simular realidad. La fachada de la competencia es más bonita."
  → Regla: las piezas héroe y las fachadas usan las piezas con detalle de `sets/items/fachada.tsx` (escaparate con interior, puerta de vidrio con cartel, toldo, farol, letrero con texto, banca, matera, repisa de productos, poste de barbero con cromo) en color de material real (`MAT`), nunca rectángulos planos. Revisar en el cuadro que ninguna pieza se monte sobre otra (puerta ≠ ventana) y que lo montado en pared esté a la altura real. Toda locación lleva ≥ 6 piezas decorativas visibles en el plano general. La locación reparte color de utilería a las piezas sin color: si el material tiene color propio (toldo rojo), pásalo con token (`danger`, `ok`).

- 2026-12-09 (hugo-no-vuelve, Diego): "faltan elementos referentes a la marca". El handle de marca de agua y los acentos lima no bastan: se notaba la falta del logo. Regla: todo video lleva (1) la firma `signature` kind "firma" en el CTA (logo + handle + rol) y (2) al menos un objeto de marca dentro del mundo, como la pieza `sticker-marca` pegada junto al objeto de la solución (QR, pantalla, letrero). Va en un solo punto de anclaje y no en cada escena.
- 2026-12-09 · Diego (textual): "recuerda que todo objeto principal en pantalla debe tener un alto nivel de detalle y buena calidad". → Regla: el objeto principal de cada escena (personaje, celular, fachada, pieza héroe, diagrama) nunca es un bloque plano: volumen, materiales, partes secundarias (botones, bordes, texturas, brillos, sombra de contacto) y contorno limpio. El juez visual lo puntúa (`detalle_objeto`, mínimo 4/5 para aprobar).
