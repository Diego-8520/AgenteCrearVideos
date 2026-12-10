# Bitácora — Revisor de calidad

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **En la nube no hay Gemini** (`agy` no corre): `qa_todo.py` hace lint + técnico; el revisor mira él mismo `out/qa/escenas.jpg` y extrae cuadros de cada transición del mp4. Decirle a la persona qué partes del QA no corrieron.
- **Cuadros duplicados** (Diego 2026-12-10: "los frames se duplican en una milésima… están por todo el video"): el Chromium completo como navegador de render captura a veces la imagen duplicada a media altura; renderiza con `chrome-headless-shell` (`REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell` en la nube). `qa_frames.py` los detecta solo ("cuadro(s) con imagen duplicada"); un still no los muestra, hay que revisar el mp4.
- **Un solo comando:** `scripts/qa_todo.py` (lint + técnico + Gemini defectos + juez visual en paralelo). Claude abre imágenes solo para verificar hallazgos (2026-12-06, ahorro de tokens).
- **Juez visual aprobado** (promedio ≥ 4, ningún criterio < 3) además de cero defectos: un video sin errores pero igual al anterior no está listo.
- **Nunca revisa quien animó.**
- **Choques típicos que revisar** (confirmados en piloto 2, Laura y barbería): popups cortados en bordes o sobre subtítulos (mirar los cuadros en cada `at` de popup), chips de más de 16–18 caracteres, dos popups en la misma zona sin `until`, popups en y 0,2–0,3 sobre la barra del celular, celular vacío al entrar, LUFS medidos en el MP4.

## Lecciones

### 2026-12-10 · cuadros duplicados
- Diego vio "saltos de frame" en 17 s y 52 s; primero se atribuyó al crossfade (era parte), pero seguían "por todo el video". Causa real: `REMOTION_BROWSER_EXECUTABLE` apuntaba al Chromium completo. Prueba A/B en 100 cuadros: 5 duplicados vs 0 con chrome-headless-shell. Lección: si un defecto aparece en el mp4 y no en el still del mismo cuadro, sospechar del render (navegador/encoder) antes que de la escena; medir con un detector, no a ojo.

### 2026-12-05 — Piloto 2 v2
- QA detectó: popups cortados en bordes, celular salido de cuadro, LUFS +3 por mono→estéreo. Todo corregido antes de entregar.

### 2026-12-06 — Revisar solapes en los instantes de popup
- Además de las hojas de contacto, extraer cuadros justo en los `at` de cada popup: ahí aparecen los choques con subtítulos.

### 2026-12-06 — Gemini como primer revisor visual
- `qa_gemini.py` (agy, gemini-4-hydrogen-medium, ~30 s): en Laura detectó el celular casi vacío en 43,9 s, el mismo defecto que vio Claude. Flujo nuevo: Gemini revisa → Claude solo abre imágenes para confirmar hallazgos.

### 2026-12-06 — Hallazgos de Gemini en la barbería (v1)
- Carteles (chips) de más de ~18 caracteres se cortan en 9:16 ("Cita confirmada · 11:30", "No le faltaban clientes"). Regla: chip ≤ 16–18 caracteres; si no cabe, que lo diga la voz y el chip sea corto ("Clientes: sí / Manos: no").
- Dos popups en la misma escena sin `until` se apilan. Poner `until` al primero cuando el segundo usa la misma zona.
- En escenas `phone`, los popups a y 0,2–0,3 tapan la barra de dirección: usar y ≈ 0,8.
- Celular vacío al entrar: anclar el primer mensaje/resultado a la primera palabra de la escena, no a una palabra 2–3 s después.

## Actualizaciones

## Fuentes que sigue
- knowledge/qa-checklist.md
- specs de plataformas
