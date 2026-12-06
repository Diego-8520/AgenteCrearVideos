# Biblioteca de ganchos (medidos en referencias)

Complementa `guiones-formulas.md` §1 (ganchos de los tutoriales). Ejemplos literales en `referencias/_resumen-*.md`.

| Patrón | Frecuencia | Molde |
|---|---|---|
| "¿Qué pasa si… / ¿Por qué…?" sobre hábito cotidiano + contradicción | 8 | "¿Qué pasa si [hábito] todos los días? [respuesta inesperada]. Hasta que [giro]." |
| 2.ª persona inmersiva: situación normal que falla | 8 | "[Haces algo normal] y [anomalía concreta]. Y [amenaza]." |
| "Este [arquetipo] + logro/decisión imposible + paradoja" | 6 | "Este [persona] [logro] … y nunca [lo esperable]." |
| Objeto inocente + consecuencia extrema | 4 | "Es [objeto común]. Y [consecuencia grave]." |
| Creencia común que se rompe / objeción + "Error." | 4 | "Todo el mundo te dice que [X]. [No / Error]." |
| Prohibición en tríada | 2 | "Nunca [A]. Ni [B]. Ni [C]." |
| Cifra enorme + acusación en "tú" / desproporción numérica | 3 | "Hay [cifra]. Tú [no sabes cuál]." / "Dura [poco] y [daño largo]." |
| Pregunta in medias res a un personaje | 4 | "[Personaje], ¿por qué [hiciste X absurdo]?" |
| Ritual de serie / resultado de votación anterior | 3 | "Ganó la B…" |

Reglas: número concreto en la frase de gancho (7/19 IG) o antes de 20 s; segundo gancho a 3–8 s; voz en 0,0 s; el objeto del gancho ya en pantalla; ofrecer siempre 3 variantes (curiosidad / dolor / reto).

## Gancho en 3 capas (0-3 s, simultáneas)
Fuente: paquete de viralidad (`research/fuentes/viralidad-2026-12/02-…`).
1. **Visual (0-1 s):** a mitad de la acción, resultado primero, error dramatizado o plano que rompe el patrón del nicho. Prohibido: logo, negro, plano lento de establecimiento, saludo.
2. **Texto en pantalla:** 3-8 palabras (ideal < 7) con una palabra clave enfatizada (`*palabra*`), en la zona segura central. Nombra la recompensa o la intriga, nunca "¡Mira hasta el final!". El lint lo mide en la primera escena con texto.
3. **Verbal (primera frase):** una promesa con brecha de curiosidad, en 2.ª persona ("tú"/"tu", o "usted" si la marca trata de usted) dentro de los primeros 5 s, sin revelar la solución ni hablar de la marca o de sus logros en frío.

## Gate de las 3 preguntas (si una es NO, se reescribe el gancho)
1. ¿Se entiende sin contexto, aunque sea el primer video que ve de la cuenta?
2. ¿Deja claro para quién es o qué problema cotidiano ataca?
3. ¿El resto del video cumple exactamente lo que promete (cero clickbait)?

Errores típicos: prometer de más · ser demasiado general ("errores en tu negocio" no frena; "el error por el que pierdes citas en WhatsApp" sí) · alargar la entrada más allá de una frase · copiar la plantilla literal (si suena robótico en voz alta, se reescribe).

## Banco de 150 aperturas (`hooks-library.json`)
100 hooks virales + 50 ganchos clasificados por categoría, con `when_to_use` y la bandera `requires_real_proof`. Úsalo para salir de los moldes de arriba, no para copiar:
```
python scripts/ganchos.py --lista                     # categorías y cuántas hay
python scripts/ganchos.py --categoria curiosidad,contraste --n 3
python scripts/ganchos.py --con-prueba                # solo si hay casos o datos reales en fuentes.md
```
Por defecto excluye los que exigen prueba real. La plantilla se adapta a una situación hiperconcreta del tema y se reescribe para voz; el gancho elegido se anota con su id en `guion.md`.
