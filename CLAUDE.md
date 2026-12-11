# Agente de videos 2D

Plugin de Claude Code que produce videos animados 2D para redes, de punta a punta, en código.
Entrega: `projects/<fecha-slug>/out/{video.mp4, miniatura.png, metadatos.md}`. La publicación es manual.

## Principios (vienen de la investigación en `knowledge/`)
1. **Audio primero.** Guion → voz con tiempos por palabra → storyboard alineado a esos tiempos → render. Nunca al revés: si cambias el guion, regenera la voz y re-temporiza.
2. **Medir, no opinar.** Antes de imitar un estilo nuevo, mide la referencia (`scripts/analyze_video.py`). Corrige con números ("cámara se mueve 62 % vs 93 % en la referencia"), no con impresiones.
3. **No le creas al render: míralo.** Todo render pasa por `scripts/qa_todo.py` (técnico + Gemini mira las hojas + juez visual) antes de decir "listo"; Claude abre imágenes solo para verificar hallazgos.
4. **Marca independiente y como firma.** Nada de colores, fuentes, handles ni CTAs en el código: todo viene de `brands/<slug>/brand.json`. Marca por defecto: `_plantilla`. La marca ancla (UI, etiquetas clave, acentos, transiciones, firma), no cubre el 100 % de la escena: luz de contexto, respiro y placas con jerarquía por función (`knowledge/marca-firma.md`). Doble criterio en cada entrega: ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad?
5. **Cada video, una historia propia** (políticas de contenido no auténtico de YouTube): sin guiones de plantilla en masa; dato verificado, ángulo propio y sello del creador.
6. **Puntos de control con la persona (4):** brief + ángulo creativo, guion + look (muestras), preview y versión final.
7. **El agente es un director que orquesta un equipo** que aprende: todo feedback de la persona se registra en la bitácora del rol afectado.
8. **Cada video distinto al anterior, siempre dentro de la marca:** formato (`knowledge/formatos.md`), tono, punto de vista, color script, personajes y mundo cambian según `knowledge/registro-creativo.md`; el look base es "cine" ilustrado (`marca-cine` / `marca-cine-dia`, Diego 2026-12-10); críticos Gemini independientes juzgan guion y look.
9. **Directiva 2026-12-06 (`knowledge/directiva-2026-12.md`):** color local por material (sin baños de un tono), cero cuadros negros, subtítulos debajo del torso, frame 1 = gancho de 3-7 palabras sobre la escena en movimiento, un solo CTA sin "sígueme", ~4 palabras/s sin aire muerto. Las puertas PASS/FAIL (`scripts/puertas.py`) bloquean la entrega.
10. **Héroes con diseño especial:** todo lo que se nombra en el guion o tiene la atención del plano (personajes, objetos-personaje, objetos principales) se dibuja con volumen, luz, materiales y detalles (`engine/src/sets/items/ilustrados.tsx`, bitácora del director de arte).
11. **El foco vive cerca del texto:** nada que capte la atención (personaje, objeto, rótulo, estación activa) se va a los bordes ni se aleja de los subtítulos; se resuelve con la cámara (seguir, encuadrar, acercar), no encogiendo. El lint avisa rótulos con y > 0,8 o x fuera de 0,12–0,88 y piezas con y > 0,82.

## Mapa
- `skills/` flujo: director-video (orquesta) → guion → voz → storyboard → animacion-2d → qa-video → publicacion-metadatos; analizar-referencia aparte.
- `agents/` equipo de especialistas: investigador, guionista, director-arte, disenador-sonido, editor-montaje, animador-personajes, motion-designer, revisor-qa, estratega-publicacion. Cada uno con bitácora viva en `knowledge/equipo/<rol>.md` (la lee antes y la actualiza después de cada trabajo).
- `commands/` `/video-nuevo`, `/analizar-referencia`, `/actualizar-equipo`.
- `engine/` Remotion 4 (data-driven). Contrato: `engine/src/storyboard.ts`. Plantillas: `engine/src/scenes/index.tsx`. Locaciones: `engine/src/sets/` (piezas `items/`, recetas `presets.ts`). Planos: `engine/src/framing.ts` + `Stage.tsx` (`shot`/`shots`). Explicativos: plantilla `objects`. 3D: plantilla `three` (`engine/src/scenes/three.tsx`, @remotion/three, look toon; poses `keys` y cámara `cam` por frame, nunca `useFrame`; render con GL `angle`). Estilos: `engine/src/styles.ts` (base `marca-cine`/`marca-cine-dia`; otras: marca, marca-ui, marca-neon, marca-cabezon, marca-claro; `grade` = color script; `style` por escena). Personajes: `engine/src/characters/Toon.tsx`. Héroes ilustrados: `engine/src/sets/items/ilustrados.tsx`. Pasos/procesos: plantilla `route` (`engine/src/scenes/route.tsx`) + mini mapa `engine/src/RouteHud.tsx`.
- `scripts/` tts.py, musica.py, sfx.py (efectos procedurales → `engine/public/audio/sfx`, reglas en `knowledge/sonido-efectos.md`), transcribe.py, build_project.py, qa_frames.py, analyze_video.py, batch_analyze.py, ficha_creativa.py, critica_guion.py, ganchos.py (banco de 1025 aperturas), importar_hooks.py (añade listas de hooks al banco), lint_guion.py (pre-render del guion, corre dentro del lint), juez_visual.py, lint_storyboard.py, lint_color.py (contraste y color, corre dentro del lint), qa_todo.py, puertas.py (PASS/FAIL de la directiva; bloquea qa_todo), registrar_metricas.py, muestras_estilo.py, catalogo_sets.py, reglas_equipo.py, gemini.py (llamada común a agy).
- `projects/` un video por carpeta `<fecha-slug>/`; pruebas del motor en `projects/_pruebas/` (el lint de variedad no las cuenta como video anterior).
- `brands/` brand packs (`brand.schema.json`).
- `knowledge/` reglas medidas y fórmulas (índice por etapa: `knowledge/README.md`); `marca-firma.md` (marca como firma, doble criterio de todos los roles); `color.md` (capas 60-30-10, contraste WCAG, ambientes y color script); `formatos.md` (catálogo) + `registro-creativo.md` (qué usó cada video: no repetir); `ideacion-viral.md` (anti-obviedades, idea ganadora, emoción; investigador y guionista) + `hooks.md` (gancho en 3 capas, gate de 3 preguntas) + `hooks-library.json`; `caja-creativa.md` + `rubrica-guion.md` (guionista); `research/fuentes/` documentos fuente originales; `knowledge/referencias/` fichas de videos.
- `.claude/skills/remotion-*` skills oficiales de Remotion (consulta para API del motor).

## Comandos clave (desde la raíz)
```
python scripts/tts.py projects/X/guion.txt projects/X --brand <slug>
python scripts/costo_video.py inicio projects/X --plan <% límite 5 h>  # medir costo del video
python scripts/musica.py projects/X --mood <calido|tension|esperanza|energico|misterio|jugueton>  # música procedural → musica.mp3
python scripts/anclar.py projects/X                                  # storyboard.src.json (anclado a palabras) → storyboard.json
python scripts/build_project.py projects/X --brand <slug> --draft     # borrador 540p
python scripts/lint_storyboard.py projects/X                       # antes de renderizar: variedad, ritmo, colores, planos, locaciones, sin IA
python scripts/catalogo_sets.py --brand <slug> [--presets a,b]   # director de arte: hoja de locaciones + juez visual
python scripts/qa_todo.py projects/X --brand <slug>               # QA en un comando: puertas PASS/FAIL + lint + qa_frames + qa_gemini + juez_visual → out/qa/informe.md (sale con error si BLOQUEADO)
python scripts/ficha_creativa.py --bandeja      # investigador: ficha creativa (gancho/formato) de los links en research/bandeja con Gemini
python scripts/ganchos.py [--categoria a,b] [--n 2] [--buscar texto] [--con-prueba]  # guionista: aperturas del banco (sin las que exigen prueba real)
python scripts/lint_guion.py projects/X --brand <slug>  # gate objetivo del guion: sin saludo/despedida, gancho 1 frase, "tú" en 5 s, 1 CTA
python scripts/critica_guion.py projects/X       # guionista: crítico Gemini a ciegas con knowledge/rubrica-guion.md → critica.json
python scripts/juez_visual.py projects/X [--imagen out/muestras-estilos.jpg]  # director de arte: marca + distinción vs videos anteriores (Gemini)
python scripts/registrar_metricas.py projects/X --plataforma tiktok --vistas N --retencion % [--retencion3s %]   # tras publicar; --resumen: formato + diagnóstico de curva + 80/20
python scripts/muestras_estilo.py projects/X --brand <slug>       # director de arte: 3 variantes en stills (aunque no haya storyboard) + juez visual
python scripts/reglas_equipo.py                                  # director: solo las reglas vigentes de las 9 bitácoras (no leerlas enteras)
python scripts/build_project.py projects/X --brand <slug>             # final 1080p (usa projects/X/musica.mp3 si existe)
python scripts/build_project.py projects/X --brand <slug> --still 1.2 # miniatura
python scripts/costo_video.py fin projects/X --plan <antes>:<después> # tokens + US$ equivalente API → costo.json
cd engine && npm test && npm run typecheck && npx remotion studio
```
En Windows exporta `PYTHONIOENCODING=utf-8` antes de los scripts.
En la nube (Claude Code web): renderiza con `REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell` (el Chromium completo duplica cuadros); `agy`/Gemini no corre, así que crítico, juez visual y qa_gemini se saltan y Claude revisa las hojas; Instagram está bloqueado: pide el mp4.
Herramientas Google (AI Plus): revisión visual con `agy` (Antigravity CLI; Gemini CLI personal ya no sirve); música procedural por defecto con `scripts/musica.py` (sin IA ni licencias); Flow Music solo opcional y a mano (`knowledge/musica.md`). Graphify se probó (2026-12-06) y no ahorra en este repo pequeño: usa grep.
Costo: cada llamada a herramienta relee todo el contexto (~130 k tokens incluso en sesión nueva): agrupa pasos en un solo comando y evita llamadas sueltas; sesión nueva por video y escribe el storyboard anclado a palabras para no re-temporizar a mano.

## Reglas del motor
- Toda animación sale de `useCurrentFrame()` (del kit, respeta FrameOverride). Prohibidas animaciones CSS/transiciones CSS. Animaciones nuevas con GSAP vía `engine/src/anim/gsap.ts` (`useGsap`: timeline pausado + `seek(frame/fps)`; nunca el reloj de GSAP).
- Cada video distinto de los 3 anteriores (locación, fondo, superficie, personaje): `distinto_anterior_check` en `puertas.py` + lint lo bloquean. Texto sobre superficies físicas (`props.surface`), no sobre degradado.
- Si una escena necesita algo que el motor no tiene, añádelo como plantilla/prop reutilizable (no hardcodees en un proyecto) y corre `npm run typecheck`.
- No modifiques el video-kit original de la marca de Diego (`MarcaDiegoAlejandroMuñoz/video-kit`); el motor tiene su copia en `engine/src/kit`.
- Nunca leas ni copies `MarcaDiegoAlejandroMuñoz/tokens.txt` (secretos).
