# Música de fondo

## Por defecto: procedural (`scripts/musica.py`)
Automática, sin IA, sin descargas y sin problemas de licencia (la genera el propio código: numpy + ffmpeg).
```
python scripts/musica.py projects/X --mood calido|tension|esperanza|energico [--bpm N] [--seed N]
```
Lee `voz.json` y escribe `projects/X/musica.mp3` (voz + 1,5 s, fade de salida, ≈ −20 LUFS, pasa-bajos a 4,5 kHz).
`build_project.py` la toma sola; el motor la deja bajo la voz (`duckTo` 0,2 ≈ −14 dB; antes 0,06 y Diego dijo que casi no se escuchaba), con entrada de 0,5 s y salida de 1,5 s.

| Ánimo | Tonalidad / progresión | BPM | Capas | Cuándo |
|---|---|---|---|---|
| `calido` | Do mayor I–V–vi–IV (con 7.ª) | 84 | pad + piano eléctrico + bajo | historia con bajón y remonte (por defecto) |
| `esperanza` | Sol mayor vi–IV–I–V | 90 | + arpegio + kick/hat suave | historia que termina en logro |
| `tension` | La menor i–VI–III–VII | 92 | pad + arpegio + pulso de kick | misterio, pérdida, cuenta regresiva |
| `energico` | Re mayor I–V–vi–IV | 108 | todo + batería completa | explicativos, listas, tips |

- Arco incorporado: el piano entra tras el primer acorde, el arpegio/batería tras el segundo y la intensidad sube del 70 % al 100 % en el primer tercio (deja respirar el gancho).
- `--seed` cambia la humanización y el arpegio sin cambiar el ánimo.
- No se puede escuchar desde el agente: verificar con números (ebur128 ≈ −20 LUFS, pico < −3 dBFS, energía > 5 kHz muy baja). Medido en la primera versión: −19,6 LUFS, pico −6 dBFS, 2–5 kHz a −28/−38 dB del total.
- Si la mezcla tapa la voz, bajar `audio.music.duckTo` en el storyboard.

## Opcional y manual: Flow Music (Google AI Plus)
Sin API: solo si Diego quiere una pista especial. Se genera a mano y se guarda como `projects/X/musica.mp3` (reemplaza la procedural).
- Instrumental, sin voces; duración ≥ video; 80–110 BPM.
- Prompt: > Instrumental background music for a 70-second short video, no vocals, [ánimo], [instrumentos], [BPM] BPM, clean mix, loopable.
- Revisar los términos de uso comercial antes de publicar.
