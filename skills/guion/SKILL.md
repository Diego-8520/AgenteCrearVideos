---
name: guion
description: "Escribe guiones de voz en off para videos animados cortos y largos (TikTok, Reels, Shorts, YouTube) con gancho, retención y CTA ligados al brand pack. Úsala cuando haya que escribir, reescribir, acortar o mejorar un guion, generar ideas de videos, ganchos o títulos de un video, incluso si la persona solo dice \"escríbeme algo sobre X para un short\"."
---

# Guion

El guion decide el 80 % del resultado: retención, ritmo y si el video vende. Se escribe para el oído (lo leerá una voz TTS) y para la pantalla (cada frase será una toma).

Lee antes: `knowledge/guiones-formulas.md` (fórmulas, ejemplos de ganchos medidos), `knowledge/referencias/_resumen-*.md` (qué hacen los virales) y el `brand.json` de la marca (tratamiento, tono, `never`, CTAs, servicios, UTM).

## Fórmula base para shorts
1. **Gancho (0–3 s):** paradoja, absurdo o promesa concreta en la primera frase, sin saludo ni intro. Debe poder dibujarse.
2. **Escalada:** 2–4 frases que suben la tensión o la curiosidad, una idea por frase.
3. **Giro:** frase corta que cambia la perspectiva ("¿Y si…?", "Pero aquí está el truco").
4. **Remate/pago:** la respuesta, clara y visual.
5. **CTA:** de la lista de la marca; si el objetivo es comentarios, una pregunta binaria.

Ritmo objetivo: ~3–4 palabras/s de voz, casi sin silencios. 30–45 s ≈ 80–130 palabras. Para largos: introducción con gancho (≤20 s), capítulos de 45–90 s con mini-gancho al inicio de cada uno, recapitulación y CTA.

## Escribir para TTS
- Números en letras ("veinticuatro horas"), siglas como se pronuncian, sin paréntesis, emojis ni listas.
- Frases de 4–14 palabras. Una línea = una frase = una toma posible.
- `*palabra*` marca énfasis visual (se colorea en pantalla; no se lee distinto).
- `[pausa]` solo cuando el silencio cuente algo (antes de un giro).
- Líneas con `#` son notas para el storyboard (no se leen).

## Veracidad
Todo dato debe ser verificable; si no puedes verificarlo, quítalo o preséntalo como ejemplo. Nunca inventes cifras con cara de estadística: un dato falso destruye la autoridad que el video busca construir.

## Entrega
Escribe `projects/X/guion.txt` (texto para la voz) y en `guion.md`: 3 ganchos alternativos (curiosidad / dolor / reto), duración estimada (palabras ÷ 3,2), fuentes de los datos y la intención de cada bloque. Pide aprobación antes de pasar a voz.

## Ejemplo
Tema: "por qué tu negocio necesita web" (marca de servicios web, tuteo)
```
Tu negocio pierde clientes mientras duermes.
Alguien te busca a las once de la noche, no encuentra nada, y le compra a otro.
# toma: personaje frustrado frente al celular, competencia celebra
Una página web trabaja por ti las veinticuatro horas.
Google te muestra, la página convence, y el formulario te trae el cliente.
¿Quieres la tuya? Escríbeme.
```
