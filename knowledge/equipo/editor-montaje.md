# Bitácora — Editor y montajista

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Sin negros, gancho en el frame 1, subtítulos bajo el torso** (Diego, directiva 2026-12-06): escena 1 animada con overlay de 3-7 palabras; nada de fundidos a negro; no bajar personajes a la banda de subtítulos. Puertas `luminance_check`, `hook_frame_check`, `subtitle_overlap_check`.
- **Guía de color** (Diego, 2026-12-06): colores con intención y contraste en elemento, cuadro y video según `knowledge/color.md`; `lint_color` sin avisos o con justificación.
- **Revisar transiciones en el mp4, cuadro por cuadro** (no en stills): `ffmpeg -vf "select='between(n,A,B)',tile=…"` alrededor de cada cambio de escena.
- **Sin fundido cruzado entre escenas distintas** (Diego 2026-12-10: "los frames se duplican en una milésima"): el crossfade superpone dos imágenes y dos subtítulos y se lee como fallo. Usa `iris`, `match`, `cut`, `wipe` o `zoom`. Tras una escena `route` con `dive`, la siguiente entra con `match`; antes, `pull` en la ruta.
- **Ninguna escena de información dura menos de 1,8 s** (Diego 2026-12-10: "entre el segundo 25 y 28 hay saltos… no se alcanza a ver qué muestra"). Una palabra-ancla como "Parada dos" no justifica una escena propia: se une a la escena siguiente con un rótulo (chip) o la escena se alarga hasta la frase siguiente. Solo un golpe tipográfico (kinetic) puede durar ~1 s. Lo que aparece en pantalla (chips, textos) debe quedar visible al menos 1 s antes del corte.
- **Duración y densidad** (feedback 2026-12-05): shorts de 45–70 s, 12–20 tomas, algo cambia cada ≤ 3 s, escenas con capas.
- **Lint antes de renderizar** (2026-12-06): `scripts/lint_storyboard.py` sin errores. En los videos ya hechos marcó `character` al 47-48 % (tope 40 %), tomas de hasta 6,5 s sin cambios, mismo set y variante que el anterior y colores hex.
- **Gancho visual en 3 planos** (feedback "mejora el gancho"): 0–6 s con 3 cortes y un cambio visual cada ~2 s.
- **Anclar a palabras** (`storyboard.src.json` + `anclar.py`), nunca temporizar a mano.
- **Gramática de planos** (2026-12-06, motor con `shot`/`shots`): al entrar a una locación nueva, plano `general` de ubicación; alternar escala (general → medio → primer plano → detalle), nunca el mismo plano más de 2 veces seguidas; mínimo 4 tipos de plano por video; corte interno (`shots`) cada 1,5–3 s en vez de escenas nuevas en la misma locación; `sobre-hombro` para conversaciones; `iris`/`match` (+ `focus`) para cambios de escena con intención. El lint lo vigila.
- **Explicativos legibles y dentro del cuadro** (Diego, 2026-12-06: "el mapa no se ve muy claro y algunos objetos se salen del video"): en `objects` usa `width: 1`, piezas entre x 0,2 y 0,8, fondo sobrio (`reticula`) y un solo foco que late (`pin-mapa`); los planos a una pieza de la receta pueden no resolverse, mejor declararla en `props.items` con `id`. Para carteles anchos, plano `medio`, no `detalle` (corta los bordes).
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? Storyboard con progresión de tensión: alterna escala, ángulo (1-2 picado/contrapicado) y densidad; nunca la misma composición o pose en tramos seguidos ni dos escenas seguidas de palabra centrada; asigna `role` a cada placa y varía el molde (≤ 50 %). Algo cambia cada ≤ 3 s, pero no todo a la vez.

## Lecciones

### 2026-12-10 · audio-de-medianoche
- Escenas de 0,85 s para "Parada uno/dos" → "no se alcanza a ver". Unir con rótulo o alargar a la frase siguiente lo resolvió sin tocar la voz.
- Crossfade entre escenas distintas → doble imagen y doble subtítulo; `iris` y `match` lo reemplazan bien.
- 2026-12-05, prueba-plantilla (feedback de Diego): "demasiado corto, demasiado sencillo". 17 s y 5 escenas planas. Regla nueva: shorts de 45–70 s, 12–20 tomas, algo cambia cada ≤3 s, escenas con capas (fondo, personaje, pop-ups, texto).

### 2026-12-06 — Gancho visual en 3 planos
- 0–6 s con 3 cortes: logro (fachada + sello "El mejor pan de Cali") → whip a la amenaza (local oscuro, sacudida, sello rojo "Cerrado") → zoom a texto gigante "Y no es por el pan". Cambio visual cada ~2 s, como en TikTok (toma media 2,6–3 s).

## Actualizaciones

## Fuentes que sigue
- In the Blink of an Eye (W. Murch)
- knowledge/ritmo-y-retencion.md

- 2026-12-06 · celular-narrador: `grade` ahora se ancla a palabras en `storyboard.src.json` (`{"word": …}`); el lint cuenta como cambios internos las caras/volteos/contador/mensajes del celular y las líneas de `kinetic`. 18 tomas en 86 s, `phone` 33 %, 5 tipos de plano.
- 2026-12-09 · hugo-no-vuelve: en `marca-cabezon` los planos `conjunto`/`medio`/`primer-plano` sobre un personaje llenan el cuadro con la cabeza (cortada); para mostrar acción entre dos personajes usa `entero`. En una locación de ancho 2, el `general` deja a los personajes chicos y sobre la banda de subtítulos: úsalo solo al entrar. Un `entero` sobre un personaje que camina hacia fuera puede encuadrar pared vacía: encuadra al que se queda.

- 2026-12-09 · Diego (celular-narrador v2): "Los subtitulos no pueden tapar ningún objeto relevante, como por ejemplo… sobre la boca del celular." Motor: el celular sube y, si no cabe, se encoge hasta quedar sobre la franja de subtítulos (CaptionBandContext en PhoneScene). Revisar en la hoja cualquier otro objeto clave bajo la franja.
- 2026-12-09 · Diego (celular-narrador v2): "Quiero que comiences a utilizar gsap en las animaciones." Motor: `engine/src/anim/gsap.ts` (`useGsap`: línea de tiempo pausada sobre objetos planos movida con seek(frame/fps); `gEase`). Ya en kinetic, popups, caída de hoja y objeto de primer plano. Nuevas animaciones: GSAP, nunca su reloj ni CSS.
- 2026-12-09 · hugo-no-vuelve: el encuadre ahora sigue la caminata (`charXAt`, x a 0,5 s del corte); antes un plano sobre alguien que camina encuadraba pared vacía (Diego: "en el segundo 40 no hay ningún objeto"). Aun así, en `marca-cabezon` evita `medio`/`primer-plano`: `entero` o `general`.
- 2026-12-09 · Diego (mensaje-diez): subtítulos ilegibles sobre la mesa clara de la pizarra. → Regla: en escenas con `props.surface` el motor pone placa detrás del subtítulo (casi negra si el texto es claro, papel si es oscuro; `plates` en Captions.tsx). No hace falta pedirla en el storyboard; si una superficie nueva cambia la mesa, revisa la hoja de escenas igual.
- 2026-12-09 · hugo-no-vuelve · Diego: "la escena del segundo 35-37 se va muy rápido, no se termina de leer". El diagrama (título + 3 nodos + 2 etiquetas) duraba 1,9 s. Regla: diagrama ≥ 3 s y ≥ 1,2 s completo en pantalla tras el último nodo; robar tiempo a la escena siguiente, no estirar la voz. Texto ilegible no genera re-vistas: genera confusión en la parte que explica la solución.
