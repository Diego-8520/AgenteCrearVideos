---
description: "Mide y ficha un video de referencia (archivo o URL) para extraer reglas reproducibles"
argument-hint: "<ruta-o-url> [grupo]"
---

Usa la skill `analizar-referencia` sobre: $ARGUMENTS

Si no se indica grupo, usa `propias`. Entrega la ficha en `knowledge/referencias/` y un resumen con los 5 números clave y qué le falta al motor para reproducirlo.

Si lo que interesa es la creatividad (gancho, formato, estructura) y no el estilo visual, usa `python scripts/ficha_creativa.py <url|video> [--grupo X]` o `--bandeja` para los links de `research/bandeja/links.txt`, y actualiza `knowledge/formatos.md` / `hooks.md` con lo nuevo.
