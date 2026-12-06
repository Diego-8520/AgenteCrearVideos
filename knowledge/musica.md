# Música de fondo (Flow Music, incluido en Google AI Plus)

Flow Music no tiene API: la pista se genera a mano en la web y se guarda como `projects/<proyecto>/musica.mp3`.
`build_project.py` la toma sola; el motor la deja bajo la voz (`duckTo` 0,06 por defecto), con entrada de 0,5 s y salida de 1,5 s.

## Cómo pedirla
- Instrumental, **sin voces ni letra** (compiten con la narración).
- Duración ≥ la del video (se repite si es más corta).
- Un solo ánimo por video, el del arco: historia con bajón y remonte → "emotional lo-fi piano, builds hopeful at the end";
  explicativo → "minimal upbeat electronic, light percussion"; tensión → "soft tense pulse, ticking".
- Tempo 80–110 BPM para no pelear con 3,2–3,5 palabras/s.

Plantilla de prompt:
> Instrumental background music for a 70-second short video, no vocals, [ánimo], [instrumentos], [BPM] BPM, clean mix, loopable.

## Antes de publicar
- Revisar los términos de Flow Music sobre **uso comercial** en redes (la marca busca clientes). Si no lo permite, usar la biblioteca de audio de YouTube o TikTok.
- QA: `qa_frames.py` mide la sonoridad total; la voz debe seguir clara (si no, bajar `audio.music.duckTo` en el storyboard).
