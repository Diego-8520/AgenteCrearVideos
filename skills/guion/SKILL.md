---
name: guion
description: "Escribe guiones de voz en off para videos animados cortos y largos (TikTok, Reels, Shorts, YouTube) con gancho, retención y CTA ligados al brand pack. Úsala cuando haya que escribir, reescribir, acortar o mejorar un guion, generar ideas de videos, ganchos o títulos de un video, incluso si la persona solo dice \"escríbeme algo sobre X para un short\"."
---

# Guion

El guion decide el 80 % del resultado: retención, ritmo y si el video vende. Se escribe para el oído (lo leerá una voz TTS) y para la pantalla (cada frase será una toma).

Lee antes: `knowledge/ideacion-viral.md` (anti-obviedades, idea ganadora, emoción), `knowledge/hooks.md` (gancho en 3 capas + gate de 3 preguntas), `knowledge/guiones-formulas.md` (fórmulas, ejemplos de ganchos medidos), `knowledge/referencias/_resumen-*.md` (qué hacen los virales) y el `brand.json` de la marca (tratamiento, tono, `never`, CTAs, servicios, UTM).

## Proceso (divergente, obligatorio)
Nunca escribas la primera idea. Cada video debe sentirse distinto al anterior.
1. **Parte del ángulo elegido** en `projects/X/brief-creativo.md` (lo trae el investigador) y de su molde en `knowledge/formatos.md`. Lee las últimas filas de `knowledge/registro-creativo.md`: lo que ya se usó no se repite.
2. **Elige en `knowledge/caja-creativa.md`** el tono, el punto de vista, 1-2 recursos de estructura y la forma de meter la marca. Al menos uno debe ser distinto al del video anterior.
3. **Anti-obviedades** (`ideacion-viral.md` §1): escribe la idea obvia y la lista negra del rubro, y prohíbelas. Confirma la emoción de alta activación del brief.
4. **10 premisas en crudo** (una línea cada una) dentro del ángulo. Para el gancho, saca aperturas nuevas con `python scripts/ganchos.py --n 2` (añade `--con-prueba` solo si hay casos reales en `fuentes.md`) y adáptalas; nunca literal.
5. **Test de lo obvio:** tacha las que cualquiera escribiría o que caen en la lista "lo obvio" de la caja creativa. Quedan 2-3.
6. **2 borradores** de la mejor premisa, con giros o finales distintos.
7. **Autoevaluación** con `knowledge/rubrica-guion.md`. Elige el borrador más fuerte y pásalo a `guion.txt`.
8. **Gancho y lint pre-render:** el gancho pasa el gate de 3 preguntas (`hooks.md`) con sus 3 capas definidas (visual, texto 3-8 palabras, frase verbal) y `python scripts/lint_guion.py projects/X --brand <slug>` queda sin errores (saludo, despedida, clichés, "tú" en 5 s, un solo CTA).
9. **Crítico independiente:** `python scripts/critica_guion.py projects/X` (Gemini, a ciegas). Si no aprueba (promedio < 4 o algún criterio < 3), reescribe atacando el criterio más bajo y sus reescrituras, y vuelve a correrlo. Máximo 2 rondas; si no llega, muéstralo a Diego con la nota.

Estructura de retención: 1-2 bucles abiertos a mitad (`caja-creativa.md` §3) y cierre inmediato tras el pago con **un solo CTA**; sin saludos ni despedidas. Ritmo objetivo: ~3-3,4 palabras/s (medido en nuestras referencias; el paquete de viralidad dice ~4, pero manda la medición); 60 s ≈ 185 palabras. Largos: gancho ≤ 20 s, capítulos de 45-90 s con mini-gancho cada uno.

## Escribir para TTS
- Números en letras ("veinticuatro horas"), siglas como se pronuncian, sin paréntesis, emojis ni listas.
- Frases de 4–14 palabras. Una línea = una frase = una toma posible.
- `*palabra*` marca énfasis visual (se colorea en pantalla; no se lee distinto).
- `[pausa]` solo cuando el silencio cuente algo (antes de un giro).
- Líneas con `#` son notas para el storyboard (no se leen).

## Veracidad
Todo dato debe ser verificable; si no puedes verificarlo, quítalo o preséntalo como ejemplo. Nunca inventes cifras con cara de estadística: un dato falso destruye la autoridad que el video busca construir.

## Entrega
`projects/X/guion.txt` (texto para la voz) y `guion.md` con:
- Ángulo y formato (Fxx) + elecciones de la caja creativa (tono, PdV, recursos, forma de marca).
- Las 10 premisas, con las tachadas y por qué.
- Los 2 borradores (resumen del que perdió) y la autoevaluación.
- Crítica de Gemini (promedio por ronda) y qué cambiaste por ella.
- Idea obvia prohibida, lista negra, emoción elegida y el gancho en 3 capas (id de `hooks-library.json` si salió de ahí).
- 3 ganchos alternativos (curiosidad / dolor / reto), duración estimada (palabras ÷ 3,2), fuentes de los datos e intención de cada bloque.

Pide aprobación antes de pasar a voz. Al cerrar el video, anota en tu bitácora el criterio que el crítico marcó más bajo (sección "Puntos débiles").

## Ejemplo (F06 mito vs. realidad · tono irónico · narrador experto · marca como el error que evita)
Tema: "una web es cara" (marca de servicios web, tuteo)
```
"Una página web es carísima." Error.
Lo carísimo es lo que pierdes cada noche sin ella.
# toma: contador de llamadas perdidas subiendo, de noche
Alguien te busca a las once, no te encuentra… y le compra al de la esquina.
Tres clientes así al mes ya pagan la página. *El resto es ganancia.*
# bisagra
Lo que casi nadie te dice: el problema no es tenerla, es que nadie la entienda.
Si tu cliente no sabe qué hacer en tres segundos, se va.
No pagas por una página. Pagas por los clientes que hoy se van callados.
¿Cuántos se te fueron esta semana? Escríbemelo.
```
Nota: el contraejemplo, lo que ya no se hace, es otro panadero que pierde clientes y se salva con la web.
