# Ritmo y retención — números objetivo

Medianas por fuente (detalles en `referencias/_resumen-*.md`):

| Métrica | TikTok (14) | IG lote 1 (19) | IG lote 2 (18) | **Objetivo del agente** |
|---|---|---|---|---|
| Duración | 66,7 s | 60,6 s | 57,5 s | explicativo 40–65 s; historia 75–120 s |
| Palabras/s | 3,22 | 3,0 | 3,12 | **3,0–3,6** explicativo; 2,4–2,9 historia con pausas |
| Cambio visual real | ~3 s | 1,5–3 s | ~3,9 s | **≤ 3 s**; nunca > 4–7 s sin que algo entre o cambie |
| Cámara en movimiento | 46 % | 31,9 % | 26 % | depende del estilo (ver `estilos-visuales.md`) |
| Voz arranca en | 0,0 s (14/14) | 0,0 s (17/19) | frame 1 con objeto (15/18) | **0,0 s**, objeto/personaje del gancho visible en el frame 0 |

Nota (directiva 2026-12-06, decisión de Diego): el objetivo de voz pasa a **~4 palabras/s** (lint 3,4-4,4) y cero aire muerto (> 0,5 s dentro de la voz bloquea). Las medianas de arriba (3,0-3,6) quedan como referencia medida. Cámara en movimiento: ≥ 80 % en shorts (`qa-checklist.md`).

Nota: el detector de cortes infravalora fundidos y fondos oscuros; para el ritmo real usa las hojas de contacto.

## Estructura temporal (consenso)
1. **0–3 s gancho** (TikTok) / 3–8 s con 2–4 frases que escalan (IG).
2. **3–8 s segundo gancho/promesa** ("Pero ojo…", "Te explico").
3. Cuerpo en **3 pasos/fases/ítems** (el "3" domina).
4. **Bisagra a 45–55 %** ("Lo que casi nadie sabe…") y/o CTA de seguir a mitad (3/14 TikTok, UI IG ~40 %).
5. **Giro a 55–70 %**, anunciado.
6. Remate en antítesis, tríada o cifra concreta → CTA ≤ 3 s → bucle al plano inicial.

## Cortes por formato
- Diálogo: 31–34 cortes/min (réplica ≈ 1,4–1,9 s).
- Narración con personaje: 14–28/min (2–4 s).
- Explicativo UI: 15–31/min, o cámara fija con pops cada 0,5–1,5 s.
- Tutorial/lista larga: 0,5–7/min (compensan con elementos que se acumulan).

## Audio
- Voz casi continua (77 % del tiempo en TikTok); explicativos sin pausas > 0,5 s; historias con 24–30 pausas dramáticas.
- Nuestro `tts.py` recorta pausas entre frases a 0,12 s y normaliza a ≈ -14 LUFS; con edge-tts es-CO-GonzaloNeural +10 % se obtuvieron 3,6 palabras/s (dentro del objetivo).
- Música baja bajo la voz (`duckTo` 0,06) y efectos en pops/sellos; validar volumen final con `qa_frames.py`.
