---
name: voz
description: "Genera la voz en off y los subtítulos palabra a palabra de un guion (edge-tts gratis hoy; ElevenLabs o voz clonada después) y la transcripción de audios externos. Úsala cuando haya que producir, cambiar o probar la voz de un video, elegir una voz, sincronizar subtítulos o transcribir una grabación."
---

# Voz

La voz define la duración real del video: el storyboard se temporiza contra ella. Por eso va antes de animar.

## Generar
```
PYTHONIOENCODING=utf-8 python scripts/tts.py projects/X/guion.txt projects/X --brand <slug>
```
Produce `voz.mp3` (normalizada a ≈-14 LUFS), `captions.json` (formato @remotion/captions) y `voz.json` (duración, palabras con ms).
El script sintetiza frase por frase y recorta los silencios a 0,12 s (`--gap`), porque las referencias virales casi no tienen pausas. `[pausa]` usa `--pause` (0,35 s): nunca más de 0,5 s, que es aire muerto y bloquea la QA. Objetivo ~4 palabras/s (sube `voice.tts.rate` de la marca si va lenta). `limpiar_tts` quita la puntuación que corta frases a mitad ("…" o "?" seguidos de minúscula, ":" ";", comillas, paréntesis).

Voz y velocidad salen de `brand.voice.tts`; puedes forzar `--voice` y `--rate`. Voces masculinas en español probadas: es-CO-GonzaloNeural, es-MX-JorgeNeural, es-ES-AlvaroNeural, es-US-AlonsoNeural; multilingües: en-US-AndrewMultilingualNeural. Lista completa: `edge-tts --list-voices`.

## Revisar
- `words_per_s` impreso: objetivo 3–4 en shorts. Si es menor, sube `--rate` (máx +15 %) o recorta texto.
- Escucha mentalmente nombres propios y siglas: si edge los lee mal, reescríbelos fonéticamente en el guion (ej. "uí-fi").
- Duración vs objetivo del brief.

## Voz externa (grabada, ElevenLabs, clonada)
Guarda el audio como `projects/X/voz.mp3` y alinea:
```
python scripts/transcribe.py projects/X/voz.mp3 projects/X --script projects/X/guion.txt
```
Genera los mismos `captions.json`/`voz.json`, así el resto no cambia. `--script` corrige la ortografía con el guion.

## Futuro
Clonar la voz del dueño de la marca (Voicebox local, ElevenLabs): solo con su consentimiento y su propia voz. Ver `knowledge/herramientas.md`.

## Sonido según el tono (variedad sin tocar la voz)
La voz de la marca es fija (Diego aprobó es-US-AlonsoNeural +20 %, fx natural: no cambiar sin A/B aprobado). La variedad entre videos sale de la música, los efectos y el ritmo de pausas, según el tono que el guionista anotó en `guion.md` (`knowledge/caja-creativa.md`).

| Tono | Música (`musica.py --mood`) | Pausas (`--pause` / `[pausa]`) | Efectos (`knowledge/sonido-efectos.md`) |
|---|---|---|---|
| Humor / absurdo | `jugueton` | cortas (0,3 s), remate tras pausa | pops, burbujas, golpe cómico en el remate |
| Ironía | `jugueton` o `calido` bajo | una pausa antes de la antítesis | pocos; silencio en el remate |
| Tensión / misterio | `misterio` o `tension` | largas (0,6 s) antes del giro | tic-tac, vibración, subidas; cortar la música en el punto bajo |
| Ternura | `calido` | medias | ambiente suave, una campanita/motivo |
| Didáctico rápido | `esperanza` o `energico` | mínimas | pop por cada ítem o cifra |
| Desafiante | `energico` | cortas | golpes en las preguntas |

Regla: no repetir el mismo `--mood` dos videos seguidos (anótalo en tu bitácora en la lección del video).

**Dinámica con la pantalla (2026-12-06, `knowledge/marca-firma.md` §5):** tras el storyboard, regenera `musica.py` para que siga los actos (escalones + respiros antes de los giros). Las pausas de voz (`[pausa]`) caen en los giros y contrastes, no repartidas parejo; los acentos sonoros marcan transiciones y revelaciones sin tapar la voz. Una cama plana de principio a fin es falla.
