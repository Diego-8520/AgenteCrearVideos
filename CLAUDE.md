# Agente de videos 2D

Plugin de Claude Code que produce videos animados 2D para redes, de punta a punta, en código.
Entrega: `projects/<fecha-slug>/out/{video.mp4, miniatura.png, metadatos.md}`. La publicación es manual.

## Principios (vienen de la investigación en `knowledge/`)
1. **Audio primero.** Guion → voz con tiempos por palabra → storyboard alineado a esos tiempos → render. Nunca al revés: si cambias el guion, regenera la voz y re-temporiza.
2. **Medir, no opinar.** Antes de imitar un estilo nuevo, mide la referencia (`scripts/analyze_video.py`). Corrige con números ("cámara se mueve 62 % vs 93 % en la referencia"), no con impresiones.
3. **No le creas al render: míralo.** Todo render pasa por `scripts/qa_frames.py` y revisión de las hojas de contacto antes de decir "listo".
4. **Marca independiente.** Nada de colores, fuentes, handles ni CTAs en el código: todo viene de `brands/<slug>/brand.json`. Marca por defecto: `_plantilla`.
5. **Cada video, una historia propia** (políticas de contenido no auténtico de YouTube): sin guiones de plantilla en masa; dato verificado, ángulo propio y sello del creador.
6. **Puntos de control con la persona:** brief, guion, estilo (muestras), preview de 30 s y versión final.
7. **El agente es un director que orquesta un equipo** que aprende: todo feedback de la persona se registra en la bitácora del rol afectado.
8. **Estilo de la marca por defecto** (`meta.style: "marca"`) e **historia con conexión** (`knowledge/narrativa.md`).

## Mapa
- `skills/` flujo: director-video (orquesta) → guion → voz → storyboard → animacion-2d → qa-video → publicacion-metadatos; analizar-referencia aparte.
- `agents/` equipo de especialistas: investigador, guionista, director-arte, disenador-sonido, editor-montaje, animador-personajes, motion-designer, revisor-qa, estratega-publicacion. Cada uno con bitácora viva en `knowledge/equipo/<rol>.md` (la lee antes y la actualiza después de cada trabajo).
- `commands/` `/video-nuevo`, `/analizar-referencia`, `/actualizar-equipo`.
- `engine/` Remotion 4 (data-driven). Contrato: `engine/src/storyboard.ts`. Plantillas: `engine/src/scenes/index.tsx`. Estilos: `engine/src/styles.ts`. Personaje: `engine/src/characters/Stick.tsx`.
- `scripts/` tts.py, musica.py, sfx.py (efectos procedurales → `engine/public/audio/sfx`, reglas en `knowledge/sonido-efectos.md`), transcribe.py, build_project.py, qa_frames.py, analyze_video.py, batch_analyze.py.
- `brands/` brand packs (`brand.schema.json`).
- `knowledge/` reglas medidas y fórmulas; `knowledge/referencias/` fichas de videos.
- `.claude/skills/remotion-*` skills oficiales de Remotion (consulta para API del motor).

## Comandos clave (desde la raíz)
```
python scripts/tts.py projects/X/guion.txt projects/X --brand <slug>
python scripts/costo_video.py inicio projects/X --plan <% límite 5 h>  # medir costo del video
python scripts/musica.py projects/X --mood <calido|tension|esperanza|energico>  # música procedural → musica.mp3
python scripts/anclar.py projects/X                                  # storyboard.src.json (anclado a palabras) → storyboard.json
python scripts/build_project.py projects/X --brand <slug> --draft     # borrador 540p
python scripts/qa_frames.py projects/X/out/borrador.mp4 --storyboard projects/X/storyboard.json
python scripts/qa_gemini.py projects/X       # Gemini (agy) mira las hojas y devuelve texto; Claude abre imágenes solo si hay hallazgos
python scripts/build_project.py projects/X --brand <slug>             # final 1080p (usa projects/X/musica.mp3 si existe)
python scripts/build_project.py projects/X --brand <slug> --still 1.2 # miniatura
python scripts/costo_video.py fin projects/X --plan <antes>:<después> # tokens + US$ equivalente API → costo.json
cd engine && npm run typecheck && npx remotion studio
```
En Windows exporta `PYTHONIOENCODING=utf-8` antes de los scripts.
Herramientas Google (AI Plus): revisión visual con `agy` (Antigravity CLI; Gemini CLI personal ya no sirve); música procedural por defecto con `scripts/musica.py` (sin IA ni licencias); Flow Music solo opcional y a mano (`knowledge/musica.md`). Graphify se probó (2026-12-06) y no ahorra en este repo pequeño: usa grep.
Costo: cada llamada a herramienta relee todo el contexto (~130 k tokens incluso en sesión nueva): agrupa pasos en un solo comando y evita llamadas sueltas; sesión nueva por video y escribe el storyboard anclado a palabras para no re-temporizar a mano.

## Reglas del motor
- Toda animación sale de `useCurrentFrame()` (del kit, respeta FrameOverride). Prohibidas animaciones CSS/transiciones CSS.
- Si una escena necesita algo que el motor no tiene, añádelo como plantilla/prop reutilizable (no hardcodees en un proyecto) y corre `npm run typecheck`.
- No modifiques el video-kit original de la marca de Diego (`MarcaDiegoAlejandroMuñoz/video-kit`); el motor tiene su copia en `engine/src/kit`.
- Nunca leas ni copies `MarcaDiegoAlejandroMuñoz/tokens.txt` (secretos).
