# Directiva de actualización (Diego, 2026-12-06) — reglas activas y dónde viven

Fuente: `research/fuentes/viralidad-2026-12/DIRECTIVA-ACTUALIZACION-AGENTE.md` (+ los 7 documentos del paquete, ya integrados en `ideacion-viral.md`, `hooks.md`, `caja-creativa.md`, `rubrica-guion.md`, `plataformas-y-monetizacion.md`). Capa universal: aplica a toda marca; la marca solo pone identidad (`brands/<slug>/brand.json`).

## Reglas y su implementación
| Regla | Motor (construcción) | Validador |
|---|---|---|
| **Sin baño monocromático**: cada material con su color local (pared neutra/crema, madera, acero, cielo); vivo pero no neón | `styles.ts` AMBIENTES con paredes neutras, pisos y muebles de material distinto y `utileria` (colores que rotan por pieza, `sets/Location.tsx`) | lint `color_monochrome_check` (set.tint en escena narrativa, grade > 0,4 o blend `color` = ERROR) + puerta post-render (> 85 % de píxeles de color en una ventana de 45° de tono = FAIL) |
| **Storytelling**: contorno fino oscuro, sombras reales, luz cálida + sombra fría, perspectiva atmosférica, pared limpia tras el personaje | sombras de contacto en azul frío (`#1B2440`), luz cálida del ambiente, velo atmosférico sobre pared y capa de fondo (`Location.tsx`) | juez visual / hojas |
| **Explicativo**: tarjetas claras con texto oscuro sobre fondo profundo | pendiente en el motor (ver `brechas-motor.md`); hoy: variantes `marca-claro` (fondo claro, texto oscuro) y `marca-ui` | — |
| **Sin marcas de agua de plataformas** | — | `canvas_check` (recursos con tiktok/capcut/… = FAIL) |
| **Cero cuadros negros o vacíos** | toda transición que no sea corte deja la escena anterior debajo; `fade` = fundido cruzado; la escena 1 siempre entra por corte (`Video.tsx`) | `luminance_check` (luma media ≤ 24 a 10 fps o blackdetect = FAIL; set.dim ≥ 0,6 = ERROR) |
| **Subtítulos debajo del torso**, sobre la UI inferior | posición única `lower` (~0,71–0,82 H) en `captions/Captions.tsx`; `framing.protegerSubtitulos` sube o aleja el encuadre para que cara (primer plano) o cabeza + torso queden encima; plantillas usan la zona superior (`stagePad`) | `subtitle_overlap_check` (por construcción, probado en `engine/test/framing.test.ts`; SKIP en renders anteriores) + hoja de escenas |
| **Encuadre limpio**: nadie cortado por la mitad en los bordes, sin micro-letreros ilegibles | encuadre sin bordes vacíos (framing) | juez visual (pendiente de puerta automática) |
| **Frame 1 = gancho de 3-7 palabras (máx. 8) sobre la escena animada**, nunca texto sobre fondo plano | `overlay` visible desde el frame 0 (pop de escala), con `*énfasis*`; `hook` muestra todas las palabras en el frame 0; cámara por defecto en `push` | lint `hook_frame_check` (abrir con hook/kinetic/title-card sin locación = ERROR, > 8 palabras = ERROR) + puerta (sin movimiento en el primer segundo = FAIL) |
| **"Tú" en los primeros 2 s**, antes del ejemplo concreto | — | `lint_guion` (AVISO) |
| **Un solo CTA, prohibido "sígueme"** | plantilla `cta` = una acción (`keyword` → "Comenta X", o pregunta) con la marca como firma; ya no hay botón "Seguir" | `lint_guion` + lint `cta_single_action_check` (ERROR) + puerta |
| **No inventar casos**: lo hipotético se dice ("Imagina…"); ganchos `requires_real_proof` solo con fuentes | `ganchos.py` los excluye por defecto | `guion.md` + crítico |
| **~4 palabras/s y cero aire muerto**; puntuación limpia para TTS | `tts.py limpiar_tts`: "…"/"?" a mitad de frase → coma, ":" ";" → coma, sin comillas ni paréntesis; solo se corta frase antes de mayúscula; `[pausa]` 0,35 s | `audio_silence_check` (> 0,5 s dentro de la voz = FAIL); lint de voz 3,4-4,4 palabras/s |

## Validador
`scripts/puertas.py` (lo llama `qa_frames.py`; resultados en `out/qa/qa.json["gates"]`). `qa_todo.py` imprime la tabla PASS/FAIL arriba del informe y **sale con error ("BLOQUEADO") si alguna falla**: no se entrega ni se dice "listo".

## Bucle 80/20 (métricas)
`registrar_metricas.py --resumen`: caída 0-3 s → gancho (cambiar categoría en `hooks-library.json`, inicio en movimiento); caída a mitad → ritmo (bucle abierto cada 10-15 s, cambio visual cada 2-3 s); retiene sin envíos/guardados → tema tibio (más emoción, bajar a la base de la pirámide); caída en los últimos 2-3 s → cierre lento (quitar transición final, un solo CTA directo; registra la retención final para medirlo).
