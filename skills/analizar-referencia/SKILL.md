---
name: analizar-referencia
description: "Mide y describe un video de referencia (archivo local o URL de TikTok/Instagram/YouTube) cuadro por cuadro con números — cortes, duración de tomas, movimiento de cámara, color, ritmo de voz, subtítulos, estilo — y lo convierte en una ficha y reglas reproducibles. Úsala antes de imitar un estilo nuevo, cuando la persona comparta un video \"como este\", o pida analizar por qué un video funciona."
---

# Analizar referencia

Mirar un video y "opinar" produce copias flojas. Medir produce reglas que el motor puede cumplir y que se pueden verificar en nuestro propio render.

## 1. Conseguir el video
- Local: úsalo directo.
- En la nube Instagram/TikTok y yt-dlp suelen estar bloqueados por el proxy: pide a la persona que suba el mp4 al chat.
- URL: `yt-dlp -o "research/descargas/%(id)s.%(ext)s" -f "mp4/best" <url>`. Solo para estudio interno; nunca republiques material ajeno.

## 2. Medir
```
PYTHONIOENCODING=utf-8 python scripts/analyze_video.py <video> research/analisis/<grupo> [--sheet-fps 2] [--model small]
```
Genera en `research/analisis/<grupo>/<slug>/`: `metrics.json`, `transcript.txt`, `words.json`, `shots.jpg` (un cuadro por toma), `sheet_XX.jpg` (hojas de contacto). Varios videos: `python scripts/batch_analyze.py <carpeta> <salida> --workers 3`.
Métricas clave: `cuts_per_min`, `shot_len_mean_s`, `motion.camera_moving_pct` (% de cuadros con zoom/paneo global), `motion.move_run_mean_s`, `zoom_rate_median_pct_per_s`, `brightness`, `saturation`, `palette`, `words_per_s`.

## 3. Mirar
No abras todas las imágenes (cada una cuesta tokens en cada llamada): para gancho, formato y estructura usa `python scripts/ficha_creativa.py <carpeta_de_análisis>` (Gemini mira las hojas y devuelve texto); abre tú solo `shots.jpg` si necesitas juzgar el estilo visual. Lee `metrics.json` y la transcripción. Formato de ficha en `references/ficha.md`. Escribe `knowledge/referencias/<grupo>-<slug>.md`.

## 4. Convertir en reglas
- Traduce a parámetros del motor: toma media → duración de escenas; cámara % y velocidad → `camera.amount`; paleta → estilo en `styles.ts`; posición de subtítulos → `brand.captions` o `storyboard.captions.position`.
- Lo que el motor no pueda hacer: lístalo como mejora (plantilla/prop nueva) para `animacion-2d`.
- Si es un estilo para reutilizar, crea `knowledge/estilos/<nombre>.md` con los números objetivo y tolerancias, y verifica nuestro render con el mismo script (QA paso 3).
