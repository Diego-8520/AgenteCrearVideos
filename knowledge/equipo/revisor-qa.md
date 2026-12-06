# Bitácora — Revisor de calidad

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- (se suben aquí las lecciones confirmadas en 2+ videos)

## Lecciones

## Actualizaciones

## Fuentes que sigue
- knowledge/qa-checklist.md
- specs de plataformas

## 2026-12-05 — Piloto 2 v2
- QA detectó: popups cortados en bordes, celular salido de cuadro, LUFS +3 por mono→estéreo. Todo corregido antes de entregar.

## 2026-12-06 — Revisar solapes en los instantes de popup
- Además de las hojas de contacto, extraer cuadros justo en los `at` de cada popup: ahí aparecen los choques con subtítulos.

## 2026-12-06 — Gemini como primer revisor visual
- `qa_gemini.py` (agy, gemini-4-hydrogen-medium, ~30 s): en Laura detectó el celular casi vacío en 43,9 s, el mismo defecto que vio Claude. Flujo nuevo: Gemini revisa → Claude solo abre imágenes para confirmar hallazgos.
