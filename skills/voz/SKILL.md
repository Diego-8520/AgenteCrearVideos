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
El script sintetiza frase por frase y recorta los silencios a 0,12 s (`--gap`), porque las referencias virales casi no tienen pausas. `[pausa]` usa `--pause` (0,45 s).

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
