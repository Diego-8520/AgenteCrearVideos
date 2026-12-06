# Marca como firma, no como cobertura

Regla de todo el equipo (Diego, 2026-12-06). La marca se reconoce por un **sistema de firma y anclaje**, no por teñir el 100 % de cada cuadro. Si todo lleva el acento, nada destaca; si todo se ve igual de "marcado", el video se vuelve plantilla y el mensaje pierde impacto.

## 1. Dónde vive la marca (anclas) y dónde respira

| Elemento | Peso del color de marca | Notas |
|---|---|---|
| Interfaz (celular, tarjetas, `marca-ui`), señalización, letreros clave | **Alto** | Aquí el acento (`signal`) manda. |
| Etiquetas clave (`role: enfasis`, `llamada`) | **Alto, pero escaso** | 1 énfasis cada 10-15 s como máximo; si todo es énfasis, nada lo es. |
| Transiciones, firma (`signature`), cierre/CTA | **Alto** | La firma cierra; no aparece en cada escena. |
| Subtítulos | Medio | Palabra activa en acento; el resto en `ink`. |
| Datos, contexto, transiciones de texto (`dato`, `contexto`, `transicion`) | **Bajo** | `ink`/`muted`; el acento solo como subrayado o borde. |
| Escenas narrativas o figurativas (personajes, locaciones) | **Medido** | Luz y color **del contexto**: día, noche, cálido, frío. El acento aparece en 1-2 objetos con intención (un letrero, una prenda), no en paredes, piso y halo a la vez. |

Medibles (`scripts/lint_storyboard.py` los avisa):
- Acento en ≤ 70 % de las placas de texto; el resto con `role` sobrio.
- Color script (`grade`) **no** todo en `signal`: alterna `warm`, `cold`, `muted` por acto según la historia.
- `set.tint` del acento en ≤ 40 % de escenas. `marca-neon` en ≤ 60 % de escenas.

### Ambientes: color propio de cada lugar
Cómo combinarlos y medir el contraste (elemento, cuadro, video): `knowledge/color.md`.
Una marca de grises + un acento, aplicada sola, deja las escenas "muertas" (Diego, 2026-12-06). Cada locación tiene un **ambiente** (`engine/src/styles.ts` → `AMBIENTES`) que tiñe pared, zócalo, piso, muebles y luz de lámpara, mezclado al 68 % con el fondo de la marca:
- `calido` (panadería, cafetería, hamburguesería), `retro` (barbería, restaurante), `rosa` (salón), `fresco` (consultorio, mapa), `taller`, `hogar` (hogar, tienda de ropa), `tecno` (servidores, chip, ciudad-red), `atardecer` (fachadas, por defecto), `dia`, `marca` (sin ambiente: solo para plano técnico o vacío).
- Por defecto lo pone la receta; cámbialo con `set.ambiente` para contar algo (noche → `tecno`, mañana → `dia`). Alterna ambientes entre tramos vecinos.
- `warm`/`cold` del estilo ya **no** son el acento: son luz de contexto. El acento (`palette[0]`) queda en letreros, UI, placas de énfasis y firma.
- Escenas sin locación (phone, stat, kinetic…) llevan dos luces de contexto en el fondo (fría arriba, cálida abajo); el cierre CTA, halo del acento.
- Una marca puede redefinir los ambientes en `brand.json` → `"ambientes"`.

## 2. Contraste y respiro
- Cada video tiene al menos un tramo de **respiro visual**: fondo más limpio, menos piezas, menos texto, para que el siguiente golpe pegue.
- Alterna claro/oscuro y lleno/vacío entre escenas vecinas; dos escenas seguidas con la misma densidad y el mismo fondo se funden.
- La coherencia de marca no es una plantilla fija: tipografía, acento y firma son constantes; composición, luz, ángulo y molde de placa **cambian**.

## 3. Espacios y planos
- **Exteriores se leen abiertos:** cielo, luz natural, aire y calle (las recetas `fachada-*` dibujan cielo, sol difuso y edificios lejanos). Entra con plano general o conjunto; sin `dim` alto (> 0,35 = interior).
- **Rompe la vista frontal estática:** ≤ 50 % de las poses con `facing: front`; gira a 3/4 o perfil (`facing: left/right`) en diálogos, caminatas y reacciones. Nunca la misma pose + orientación 3 escenas seguidas.
- Alterna escala (general → medio → detalle), ángulo (`picado` para vulnerabilidad, `contrapicado` para poder; al menos 1-2 por video) y profundidad (pieza en capa `frente`).

## 4. Placas de texto: jerarquía por función
Popups con `role` (motor: `engine/src/Video.tsx`):

| role | Para qué | Forma |
|---|---|---|
| `enfasis` | La palabra que no se puede perder | Píldora de acento (la clásica). Escasa. |
| `dato` | Cifra, precio, porcentaje | Número grande en `ink`, sin caja, subrayado de acento que crece. |
| `contexto` | Lugar, hora, fuente, "en Bogotá" | Mono pequeña, caja sobria con borde neutro. |
| `llamada` | CTA, "mira esto", señalar | Contorno de acento + flecha, texto `ink`. |
| `transicion` | "Pero…", "Mientras tanto…", "3 meses después" | Serif cursiva sin caja. |

- Ningún molde (tipo + función + tamaño + inclinación + zona) en más del 50 % de las placas.
- La etiqueta inclinada (sello −8°) es un recurso, no una muletilla: máximo 2 por video o varía `rotate`.
- Nunca dos escenas seguidas de "palabra centrada" (`kinetic`, `hook`, `title-card`, `quote`).
- Contraste y lectura rápida siempre: chip ≤ 16-18 caracteres; texto sobre fondo con contraste suficiente.

## 5. Ritmo, intriga y sonido
- Cada secuencia sube por escalones de tensión; no repitas composición ni pose de un tramo a otro.
- Los giros, contrastes y comparaciones no se adelantan: ninguna placa, título ni imagen revela la respuesta antes de la voz.
- La música sigue los actos: `scripts/musica.py` sube un escalón por acto (`grade[].at`) y se retira ~0,6 s antes de los giros (máx. 3 respiros). Pausas de voz y acentos sonoros refuerzan contrastes sin tapar la voz.
- Cambios de encuadre: algo cambia cada ≤ 3 s, pero no todo cambia a la vez (mecánico) ni a ritmo metronómico.

## 6. Doble criterio antes de entregar (todos los roles)
1. **¿Se reconoce la marca sin que el sistema ahogue el contenido?** (firma presente en anclas; escenas con luz propia; acento escaso y con intención).
2. **¿Se sostiene el interés, la claridad y la variedad frente a entregas anteriores y dentro del video?** (poses, planos, placas, color y ritmo cambian; el mensaje se lee rápido).

Si la respuesta a cualquiera es "no", se corrige **de raíz** antes de pasar: poses frontales repetidas, exteriores que parecen interiores, placas idénticas y saturación cromática son fallas recurrentes, no detalles de pulido. El juez visual los puntúa como `equilibrio_marca` y `variedad_interna` (aprobado: promedio ≥ 4, ningún criterio < 3).
