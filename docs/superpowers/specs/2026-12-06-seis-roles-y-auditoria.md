# Seis roles restantes + auditoría del flujo (diseño e implementación)

Fecha: 2026-12-06. Diego delegó las aprobaciones: "continúa con los 6, dejo las aprobaciones e implementaciones a tu criterio; al final analiza el flujo en busca de errores, inconsistencias, procesos repetidos, cuellos de botella y consumo excesivo de tokens, y corrige".
Objetivo común con las rondas anteriores: que cada video se sienta distinto al anterior y que el equipo aprenda.

## Roles
| Rol | Diagnóstico | Cambio |
|---|---|---|
| Animador de personajes | El juez visual: "el mismo muñeco base" en los 3 narrativos; sin oficio legible | Rig Toon: `outfit` (delantal, bata, chaleco, buzo, uniforme) y `hold` (11 objetos, también por pose); color en tokens. Tabla oficio → vestuario. Reglas: no repetir identidad del protagonista, un gesto cada 1,5–3 s |
| Motion designer | Storyboards con hex (`#ff5a4f`, `#2b3a78`): viola "marca independiente" | `resolveColor` (tokens de marca + semánticos danger/ok/warn redefinibles en brand.color) en popups, grade y personajes. Reglas: plantillas siguen `style.*`; tope 40 % por plantilla |
| Editor | Sin verificación objetiva: `character` al 47-48 %, tomas de 6,5 s sin cambios | `scripts/lint_storyboard.py`: continuidad, hex, plantilla dominante, ritmo, cámara, transiciones, grade/look, y frente al video anterior: variante, mundo, protagonista; ritmo de voz |
| Diseñador de sonido | Voz fija (decisión de Diego) → la variedad no estaba en ninguna parte | Tabla tono → mood/pausas/efectos en `skills/voz`; moods nuevos `misterio` y `jugueton` en `musica.py`; regla: no repetir mood. Bitácora ordenada en reglas vigentes |
| Revisor QA | 4 comandos sueltos y la skill pedía abrir TODAS las imágenes (caro) | `scripts/qa_todo.py`: lint + qa_frames + (qa_gemini ∥ juez_visual) → `out/qa/informe.md` + resumen. Claude abre imágenes solo para verificar hallazgos |
| Estratega | Sin métricas: el ciclo de aprendizaje no se cerraba | `scripts/registrar_metricas.py` (métricas por plataforma → `metricas.json` + columna Resultado del registro; `--resumen` por formato). Títulos y portadas rotan con el gancho |

## Auditoría del flujo: hallazgos y correcciones
**Errores**
- Las muestras de estilo requerían un storyboard que aún no existe en el paso Look. → `scripts/muestras_estilo.py` arma un mini storyboard (gancho de guion.txt + protagonista de look.md) si no lo hay.
- `build_project.py --still --style` sobrescribía `out/props.json` del video. → Con `--style`, props van a `out/props-<estilo>.json`.
- `critica_guion.py` leía `guion.md`, que contiene la autoevaluación: la crítica no era a ciegas. → Lee solo brief-creativo/brief.
- `ficha_creativa.py` siempre usaba la marca `_plantilla`. → `--brand`.
- La skill de QA citaba `knowledge/lecciones.md`, que no existe. → Bitácoras de rol.
- La plantilla `look.md` permitía hex en el color script (contradice el lint). → Solo tokens.

**Inconsistencias**
- CLAUDE.md: principio 3 (solo qa_frames), 6 (puntos de control viejos) y 8 ("estilo marca por defecto + narrativa.md") contradecían el sistema de variedad. → Reescritos.
- Tabla del equipo en director-video y `/video-nuevo` con roles y controles antiguos. → Al día.
- `musica.py` en CLAUDE.md sin los moods nuevos. → Al día.

**Procesos repetidos**
- El bloque de llamada a `agy` estaba copiado en 4 scripts. → `scripts/gemini.py` (`preguntar`), modelo por defecto en un solo lugar.
- QA en 4 comandos. → `qa_todo.py`. Muestras: bucle de renders + ffmpeg + juez. → `muestras_estilo.py`.

**Cuellos de botella**
- Voz (paso 3) antes de Look (paso 4), con dos puntos de control separados después del guion. → El look se hace en paralelo al guion (no depende de la voz) y Diego aprueba guion + look juntos: 4 puntos de control en vez de 5, y una espera menos.

**Tokens**
- Director leía las 9 bitácoras completas (crecen con cada video). → `scripts/reglas_equipo.py` imprime solo reglas vigentes y puntos débiles.
- `analizar-referencia` y QA pedían abrir todas las imágenes. → Gemini las mira; Claude lee texto.
- Lanzar 9 agentes por video (cada uno arranca en frío). → Regla de costo en director-video: el director hace el trabajo de cada rol con su skill y bitácora; agentes solo para trabajo pesado e independiente.

## Pendiente (brechas del motor, en `knowledge/brechas-motor.md`)
#13 sets por oficio (el mayor motivo de "se ve igual"), #14 `phone` chat en `marca-claro`, #3/#4/#7/#8/#12 plantillas de motion. Diálogo con 2 voces (#9) para el formato F10.
