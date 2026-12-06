# Estilos visuales — catálogo medido

> **Directiva 2026-12-06: dos estilos según el guion.** *Storytelling* (cel-shading: contorno fino oscuro, sombras proyectadas, luz cálida + sombra fría, perspectiva atmosférica, pared limpia tras el personaje) para escenas narrativas; *explicativo/comparativo* (tarjetas claras con texto oscuro y acentos suaves sobre fondo profundo) para datos y comparaciones. Ver `directiva-2026-12.md`.

Fuente: 52 fichas en `referencias/` (14 TikTok únicos + 37 Instagram) y sus resúmenes `_resumen-*.md`. Números = medianas de cada familia. "Cámara %" = cuadros con zoom/paneo global.

## Familias encontradas

| Familia | n | Cámara % | Cambio visual | Subtítulo típico | ¿Motor 2D? |
|---|---|---|---|---|---|
| Motion UI / tarjetas sobre fondo oscuro (terminal, chips, contadores) | 7 | 0–8 (fija) | 1,5–3 s, pops cada 0,5–1,5 s | karaoke arriba ~0,18, palabra clave en caja naranja | **Sí** (falta: chips, tachado, mockup móvil, tarjetas UI) |
| Stickman / cartoon "cabezón" (cabeza blanca grande, cuerpo de color, contorno negro) | 8 | 79–90 (push-in 2,7–4,6 %/s + paneo) | 2–4,5 s, fundido cruzado 0,5 s | 1 palabra MAYÚS cursiva con contorno a ~0,65 | **Sí, parcial** (nuestro Stick es más fino; falta cabeza grande, manos, props, pop-ups) |
| Neón oscuro explicativo ("Club Neurona") con mascota | 5 | 0 | ~2–3 s, ícono central cambia de estado | frase acumulada a ~0,65 + título-concepto en caja neón arriba | **Sí** (falta: mascota con estados, título persistente por bloque) |
| Ilustración 2.5D con degradados y brillo (objetos, sin personajes) | 6 | 18–33 | tomas 4–7 s con cambios internos cada 0,5–1 s | karaoke gris→blanco ~0,18, caja azul tipo "selección" | Parcial (objetos SVG + glow; falta pill de cifra, objetos que caen) |
| Ilustración cómic fija (aspecto IA) + Ken Burns | 3 | 98–99 (push 5,7–10 %/s) | ~3 s | 1 palabra centrada | No (requiere imágenes) — sí la cámara |
| 3D low-poly (diálogo o historia A/B en 2.ª persona) | 10 | 30–55 | 1,7–3 s | frase completa ~0,30 o karaoke ~0,18 | No (3D); sí la estructura: diálogo y tarjetas A/B |
| 3D infografía / objeto metáfora | 4 | 0–44 | un escenario que cambia de estado | karaoke ~0,18 | Parcial (2D equivalente con `diagram`/`icon`) |
| Otros (papercraft, Cyanide, juego de ritmo) | 3 | — | — | — | Papercraft ≈ `character` |

Lectura clave: el stickman clásico es raro (1/14 en TikTok). Lo que funciona es **un personaje o mascota reconocible y constante** (accesorio identitario) o **interfaces/objetos que explican**. 4/14 TikTok y ~9/37 IG no tienen personaje.

## Estilos recomendados para el motor (en orden)

### 1. `ui-oscuro` — explicativo tech (recomendado para marcas de software/servicios)
- Fondo casi negro, tarjetas con borde/glow por color de estado, mono para datos, 1 acento.
- Cámara fija (`static` o push ≤ 0,03); ritmo con pops: un elemento nuevo cada 0,5–1,5 s; corte cada 2–3 s.
- Subtítulos arriba (~0,18), karaoke gris→blanco, palabra clave en caja del color de acento.
- Encaja con marcas de tinta oscura y acento único (p. ej. la de Diego: paper #0B0B0A + lima).

### 2. `cabezon` — narrativo con personaje
- Personaje de cabeza grande con accesorio fijo, contorno negro grueso, fondos cartoon planos.
- Cámara viva: push-in continuo 3–5 %/s (en el storyboard: `amount` ≈ 0,04 × duración de la escena en s, tope 0,25) + paneo; fundido cruzado entre escenas.
- Subtítulo de una palabra MAYÚS con contorno a ~0,65 o karaoke arriba; pop-ups de íconos sincronizados con la palabra.

### 3. `neon-explicativo` — salud/curiosidad con mascota
- Fondo oscuro, ícono central que cambia de estado (color = significado), título-concepto fijo arriba por bloque, frase abajo (~0,65).
- Cámara 0 %; cambio cada ~2 s.

Estilos ya en `engine/src/styles.ts`: flat-ink, dusk, midnight, storybook, neon (paletas). Los tres anteriores requieren además las capacidades de `brechas-motor.md`.

## Variantes de la marca en el motor (2026-12-06)
Mismos colores del brand pack, distinto tratamiento (`engine/src/styles.ts`). Se elige en `meta.style`; una escena puede usar otra variante con su campo `style`. El tinte por acto va en `grade` (color script).

| Variante | Tratamiento | Formatos sugeridos (`formatos.md`) |
|---|---|---|
| `marca` | degradado oscuro, halo suave, personajes hueso | F01 (si no se usó en el anterior) |
| `marca-ui` | fondo plano con retícula, trazo fino, sin halo | F06 mito, F07 tríada, F08 lista, F09 por dentro, F03 "¿qué pasa si?" |
| `marca-neon` | fondo más oscuro, halo fuerte del acento, contornos de acento, puntos | F05 objeto inocente, F02 segunda persona (misterio), F11 A/B |
| `marca-cabezon` | fondo medio, contorno grueso oscuro, cartoon | F01, F10 diálogo, F14 dos caminos, F12 ironía |
| `marca-claro` | marca invertida: fondo hueso, tinta oscura, líneas | F04 caso real, F09, F13 objeto narrador. Máximo contraste con los videos oscuros |

**Marca como firma (2026-12-06, `knowledge/marca-firma.md`):** ninguna variante debe cubrir el 100 % de los cuadros con el acento. La variante fija tipografía, trazo y firma; la luz de cada escena puede venir del contexto (`grade` en `warm`, `cold`, `muted`). `marca-neon` en ≤ 60 % de escenas.

Límites conocidos: `marca-claro` necesita un acento que contraste sobre hueso (con el lima de Diego, no). El modo chat de la plantilla `phone` y las plantillas de marca (code, cta, title-card) no siguen la variante.

Regla: nunca la misma variante dos videos seguidos. Muestras + juicio en un comando: `scripts/muestras_estilo.py projects/X --brand <slug>`.

## Locaciones por receta (2026-12-06)
| Formato / tema | Receta sugerida | Notas |
|---|---|---|
| Historia de negocio | receta del oficio + `fachada-<oficio>` para la llegada | cambiar pared/piso si el oficio ya salió |
| Explicativo tech | `plano-tecnico`, `interior-chip`, `sala-servidores`, `ciudad-red`, `hogar` | plantilla `objects` con piezas y conexiones |
| Mapa / recorrido | `mapa` | plano general picado + detalles |
| Abstracto / dato | `vacio` | patrón de la variante de marca |
Catálogo visual: `python scripts/catalogo_sets.py --brand <slug>`. Límite actual: vista frontal 2D (sin perspectiva 3/4); la profundidad sale de capas, haces de luz y planos.

## Reglas transversales
- Color = significado, constante en todo el video: rojo peligro/gasto, verde bien/ahorro, amarillo atención/titular, acento de marca = acción.
- Un acento dominante por escena; tinte o luz global puede cambiar en el último acto (4/18 IG).
- Bucle: el último plano repite el primero (6/18 IG, 5/14 TikTok) → favorece re-visualización.
- Tipografía con tildes correctas (3 referencias muestran tildes rotas: error a evitar).
- Nada importante por debajo de 0,80 del alto ni en la franja derecha (UI de las apps).
