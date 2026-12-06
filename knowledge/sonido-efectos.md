# Efectos de sonido (SFX)

Feedback de Diego (2026-12-06): "no hay sonidos que acompañan las escenas: una notificación, una llamada, un celular vibrando, una puerta abriéndose".

## Biblioteca procedural (`scripts/sfx.py`)
Sin IA, sin descargas, sin licencias: numpy genera `engine/public/audio/sfx/<nombre>.wav` (pico −3 dBFS). `python scripts/sfx.py --list`.

| Nombre | Qué es | Volumen sugerido |
|---|---|---|
| `notificacion` | "ding-ding" de app | 0,4 |
| `mensaje` | burbuja de chat | 0,3 (automático en `phone` modo chat) |
| `vibracion` | celular vibrando en una mesa (2 pulsos) | 0,35–0,45 |
| `llamada` | tono de llamada tipo marimba | 0,35 |
| `puerta` | pestillo + chirrido + campanita de tienda | 0,4 |
| `campanita` | campanita de puerta sola | 0,3 |
| `whoosh` | transición | 0,3 (automático en whip/slide/zoom) |
| `pop` | aparece un cartel | 0,22 (automático en chips/íconos) |
| `golpe` | sello / stamp | 0,45 (automático en `kind: stamp`) |
| `tijeras`, `maquina` | barbería | 0,4 / 0,22 |
| `error`, `exito` | pérdida / confirmación | 0,3 / 0,4 |
| `tic` | tecla, clic (escribir una URL: 3–4 tics separados 0,13 s) | 0,35 |

## Cómo se usan
En `storyboard.src.json`, por escena: `"sfx": [{"name": "vibracion", "word": "vibra", "volume": 0.4, "offset": 0}]`.
`anclar.py` los convierte en `{"src": "audio/sfx/vibracion.wav", "at": …}` y añade solos los automáticos (whoosh, pop, golpe, mensaje); no duplica si ya hay uno a < 0,15 s. `"autoSfx": false` en la raíz los apaga.

## Reglas
- Cada acción que la voz nombra y que suena en la vida real (vibra, llama, escribe, entra, corta) lleva su sonido, en la palabra exacta.
- El momento más bajo va casi en silencio (solo el golpe del sello): el contraste hace que se sienta.
- Si suena recargado, primero quitar `pop` (los automáticos), no los sonidos de la historia.

## Ganancia global
Diego (2026-12-06, v2 → v3): "súbele el volumen a los efectos". `anclar.py` multiplica todos los volúmenes por `sfxGain` (por defecto 2,0 ≈ +6 dB, tope 1,0). Los volúmenes de la tabla son los escritos *antes* de la ganancia. El limitador de `build_project.py` evita la saturación (v3: −14,0 LUFS, pico −1,3 dBFS).

## Sincronía sonido ↔ animación (Diego, 2026-12-06: "escucho vibrar el teléfono pero no veo que lo haga"; "y lo contrario"; "evita eliminar sonidos y animaciones")
- Todo sonido tiene algo que se mueve en ese instante, y toda animación que aparece suena. Se arregla añadiendo lo que falta, nunca quitando.
- Vibración visible con el mismo ritmo del sonido (2 pulsos de 0,38 s cada 0,55 s): `"shake": true` en un popup, o `"shakes": [{"word": …}]` en una escena `phone`. Helper `buzz()` en `engine/src/scenes/common.tsx`.
- Una puerta que suena sin verse: que alguien entre caminando (`walk` + `toX`) en ese instante. Una llamada: el personaje saca el celular (`pose phone`) en la palabra, no desde el inicio.
- `anclar.py` añade solos: tecleo (`tic` cada 2 caracteres del `query`), `pop` por fila de resultados y por nodo del diagrama, `whoosh` suave por flecha del diagrama, un `tic` por número del contador `stat` (mismo easing outExpo del motor).
- Verificación numérica: diferencia entre fotogramas en el zumbido 9,3 vs 1,1 en la pausa (el celular sí vibra con el sonido).
