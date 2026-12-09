# Cambios

Qué cambió, dónde vive y cómo usarlo. Lo más reciente arriba.

## 2026-12-09 · 1000 hooks virales
- **Banco de ganchos de 150 a 1025:** el docx "1000 Hooks virales" entra como `hooks_1000_virales` (875; 125 eran duplicados). Original en `research/fuentes/viralidad-2026-12/`.
- **`scripts/importar_hooks.py`:** importa cualquier lista (docx o txt) al banco sin IA: quita duplicados, clasifica por reglas, marca `requires_real_proof` (1.ª persona) y agrupa en familias de molde.
- **`scripts/ganchos.py`:** una plantilla por familia en cada tanda (sin clones), `--buscar` y `--fuente`; nueva categoría `contraste`.

## 2026-12-06 · Orden general
- **Guía de color unificada:** `knowledge/color.md` es la única fuente de color (capas, contraste, ambientes, color script, personaje). `knowledge/marca-firma.md` queda solo con el peso de la marca y remite a la guía.
- **Índice de conocimiento:** `knowledge/README.md` agrupa los documentos por etapa del flujo.
- **Pruebas fuera del flujo:** `projects/_pruebas/` (plantilla, rig, prueba-colores). Antes `2026-12-06-prueba-colores` contaba como "video anterior" en el lint de variedad.
- **Registros fuera de git:** `*.log` en `.gitignore`.
- **Lint de color al día con la directiva:** la temperatura de cada ambiente se calcula de su luz (hoy solo `fresco` y `tecno` son fríos); nuevo aviso cuando el `grade` va del mismo lado que la luz del lugar (baña la escena y falla `color_monochrome_check`); paredes neutras: un personaje se funde solo si es gris.
- **Gancho legible:** el énfasis del texto en el frame 1 va invertido (fondo oscuro, texto acento); antes era acento sobre acento.
- **Video `local-arrendado`** puesto al día con la directiva: gancho animado en chat con "¿Solo IG? Error." en el frame 1, "tu" en los primeros 2 s, voz a 3,7 palabras/s, CTA de una acción, tinte por acto contrario a la luz del lugar. Todas las puertas PASS.

## 2026-12-06 · Directiva de Diego y paquete de viralidad (otra sesión)
- Color local por material (pared neutra o crema con temperatura, madera, acero, cielo) y utilería que rota colores; perspectiva atmosférica y sombras frías.
- Cero cuadros negros (transiciones sobre la escena anterior), subtítulos bajo el torso, gancho de 3-7 palabras en el frame 1, CTA de una sola acción (sin "sígueme").
- `scripts/puertas.py`: puertas PASS/FAIL (canvas, luminancia, silencios, gancho, CTA, monocromía, subtítulos); `qa_todo.py` bloquea si alguna falla.
- Ideación viral, biblioteca de ganchos, `lint_guion.py`. Ver `knowledge/directiva-2026-12.md`.

## 2026-12-06 · Guía de color y contraste
- `knowledge/color.md` + `scripts/lint_color.py` (corre dentro de `lint_storyboard.py`; `--brand <slug>`): texto, personaje y acento contra la pared; ambientes repetidos o dominantes; contraste de temperatura; color script.
- Motor: si la luz cálida de un ambiente cae en el tono del acento, se gira 40°; la decoración usa utilería del ambiente y solo letreros, avisos y pines llevan el acento.

## 2026-12-06 · Marca como firma y color en las escenas
- `knowledge/marca-firma.md`: la marca ancla (UI, etiquetas clave, transiciones, firma), no cubre el 100 % del cuadro; doble criterio en los 9 especialistas.
- Ambientes de color por locación (`set.ambiente`); `warm`/`cold` son luz de contexto, no el acento.
- Placas por función (`role`: enfasis, dato, contexto, llamada, transicion) y `rotate`.
- Exteriores con cielo, sol y edificios lejanos.
- `lint_storyboard.py`: poses frontales, ángulos, moldes de placa repetidos, acento en placas, exteriores.
- `juez_visual.py`: criterios `equilibrio_marca` y `variedad_interna`.
- `musica.py`: arco por actos con respiros antes de los giros.

## Pendiente
- Juez visual y crítica de defectos con Gemini: sin cuota en `agy` hasta ~2026-12-13; los videos de esta fecha no tienen esa revisión.
- `local-arrendado`: avisos justificados del lint (`character` 4/8 escenas; primera escena 3,5 s sin corte, los mensajes del chat entran uno a uno).
