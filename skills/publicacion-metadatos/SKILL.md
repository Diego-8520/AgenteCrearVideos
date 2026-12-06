---
name: publicacion-metadatos
description: "Prepara todo para publicar manualmente un video ya terminado en TikTok, Instagram Reels, YouTube Shorts y YouTube: 3 títulos, descripción, capítulos, hashtags, etiquetas, CTA con UTM, texto de portada y miniatura. Úsala al cerrar un video o cuando la persona pida títulos, copy, hashtags, descripción o miniatura para una publicación."
---

# Publicación y metadatos

Objetivo: que la persona copie y pegue sin pensar. Todo sale del guion, del `brief.md` y del `brand.json` (handle, hashtags, CTAs, servicios, `business.utm`).

## Miniatura
- Shorts: el cuadro de portada es el que se elige en la app; propone el segundo exacto (el más legible y expresivo) y genera `--still` de ese cuadro.
- YouTube largo: 1280×720 legible a tamaño celular. Composición de 3 opciones: personaje con emoción fuerte + 2–4 palabras grandes + contraste alto. Renderízalas con una escena `hook`/`character` temporal y `--still` (o una composición dedicada), en `out/miniatura-{a,b,c}.png`, y recomienda una.

## Títulos (3 variantes)
Curiosidad (abre un hueco), dolor (problema del público), reto/promesa (resultado concreto). ≤ 60 caracteres en YouTube; en TikTok/IG el "título" es la primera línea del texto. Recomienda uno y di por qué.

Los títulos y la portada también rotan: usa el patrón del gancho del video (registro creativo) y no repitas la estructura de título del video anterior ("X perdía N…" tres veces seguidas es plano). Mira `python scripts/registrar_metricas.py --resumen` para elegir qué patrón de título favorecer.

## Por plataforma (`out/metadatos.md`)
Señales que mandan en 2026: tiempo de visionado y **envíos por DM / guardados**; los likes casi no cuentan para alcance nuevo. Un solo máster 1080×1920 sin marcas de agua para las 3 redes: solo cambian texto y portada.
- **TikTok:** descripción con palabras clave buscables (funciona como buscador) + pregunta para comentarios + 3–5 hashtags (mezcla nicho + amplio). Sin enlaces (no son clicables): CTA "link en el perfil".
- **Instagram Reels:** primera línea gancho con palabras clave buscables, 2–4 líneas de valor, CTA y **una pregunta al final** (+36,7 % comentarios según Metricool). Hashtags: 0 a 5 como máximo (el mismo estudio, 24,3 M posts, midió −31,7 % vistas con hashtags): por defecto 0-3. Portada limpia compatible con la cuadrícula. Texto alternativo breve.
- **YouTube Shorts:** título claro y buscable (intención de búsqueda) ≤ 60 car. con 1–2 hashtags; transcripción correcta (la IA indexa voz e imagen); descripción corta con enlace UTM.
- **YouTube largo:** descripción con resumen (2 líneas iniciales con palabra clave), capítulos `00:00 Título` desde `title-card`/escenas (el primero en 00:00, mínimo 3, ≥ 10 s cada uno), enlace UTM, etiquetas ≤ 500 caracteres.
- UTM: reemplaza `{red}` (tiktok/instagram/youtube) y `{campana}` (slug del proyecto) en `brand.business.utm`.
- Declaración de IA: solo si el contenido parece real (personas/hechos realistas). Animación 2D evidente con voz sintética: revisa la política vigente de cada red; en caso de duda, activa la etiqueta (ver `knowledge/plataformas-y-monetizacion.md`).

## Después de publicar (ciclo de aprendizaje)
A los 2 y a los 7 días, pide a Diego los números de cada red (vistas, retención media %, completado %, likes, comentarios, compartidos, guardados, seguidores ganados) y regístralos:
```
python scripts/registrar_metricas.py projects/X --plataforma tiktok --vistas 12400 --retencion 41 --comentarios 45 --dias 7
```
Quedan en `projects/X/metricas.json` y en la columna Resultado del registro creativo. Añade `--retencion3s` (% que pasa los 3 s) cuando la app lo muestre: con él el diagnóstico distingue gancho de ritmo. `--resumen` agrupa por formato, diagnostica la curva de cada video y marca el 20 % ganador: el investigador lo usa en el siguiente brief y el guionista sabe qué ganchos retienen.

## Checklist final
Video final con QA `ok`, miniatura(s), `metadatos.md`, mejor horario sugerido según `brand.json`/`docs` si existe. La persona publica; no publiques tú. Cadencia sugerida: 2-5 videos por semana sostenidos (Buffer, >100 000 cuentas: publicar 20 de 26 semanas da 5× más engagement por publicación que las ráfagas).
