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

## Por plataforma (`out/metadatos.md`)
- **TikTok:** 1–2 líneas + pregunta para comentarios + 3–5 hashtags (mezcla nicho + amplio). Sin enlaces (no son clicables): CTA "link en el perfil".
- **Instagram Reels:** primera línea gancho, 2–4 líneas de valor, CTA, 3–5 hashtags al final. Texto alternativo breve.
- **YouTube Shorts:** título ≤ 60 car. con 1–2 hashtags; descripción corta con enlace UTM.
- **YouTube largo:** descripción con resumen (2 líneas iniciales con palabra clave), capítulos `00:00 Título` desde `title-card`/escenas (el primero en 00:00, mínimo 3, ≥ 10 s cada uno), enlace UTM, etiquetas ≤ 500 caracteres.
- UTM: reemplaza `{red}` (tiktok/instagram/youtube) y `{campana}` (slug del proyecto) en `brand.business.utm`.
- Declaración de IA: solo si el contenido parece real (personas/hechos realistas). Animación 2D evidente con voz sintética: revisa la política vigente de cada red; en caso de duda, activa la etiqueta (ver `knowledge/plataformas-y-monetizacion.md`).

## Checklist final
Video final con QA `ok`, miniatura(s), `metadatos.md`, mejor horario sugerido según `brand.json`/`docs` si existe. La persona publica; no publiques tú.
