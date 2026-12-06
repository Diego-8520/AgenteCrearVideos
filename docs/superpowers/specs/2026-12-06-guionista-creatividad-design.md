# Guionista → escritura divergente + crítico Gemini (diseño)

Fecha: 2026-12-06 · Rol: `guionista` · Enfoque C, elegido por Diego. Va después de `2026-12-06-investigador-explorador-creativo-design.md`.

## Intención
Mismo problema que el investigador: los videos son planos y todos repiten negocio + problema + historia + solución. El guionista es donde se escribe esa repetición.

## Diagnóstico
- El manual (`skills/guion`) tiene una sola "fórmula base", y su ejemplo es un anuncio.
- La bitácora convirtió cada "falta conexión" en "más F01", y esa plantilla terminó siendo ley.
- No tiene caja de herramientas: un solo tono (emotivo), una sola voz (3.ª persona), ni humor, ni ironía, ni estructuras sorpresa.
- Escribe la primera idea, sin descartar lo obvio.
- Nadie critica el guion de forma independiente.

## Objetivos
1. El guionista escribe desde el ángulo y formato que entrega el investigador, con un repertorio amplio de tonos, puntos de vista, recursos y formas de meter la marca.
2. Proceso divergente obligatorio: 10 premisas → test de lo obvio → 2 borradores con giros distintos → autoevaluación.
3. **Crítico independiente**: Gemini (`agy`, solo texto, barato) puntúa con la misma rúbrica, sin ver la autocrítica, y señala lo predecible.
4. Aprendizaje: el punto débil recurrente que marca el crítico queda en la bitácora y se ataca en el siguiente guion.

## No-objetivos
Cambios a TTS o al motor; métricas reales de publicación.

## Anti-objetivos
- Un crítico que devuelva solo notas sin reescrituras concretas.
- Un proceso tan largo que encarezca cada video: el crítico va en texto y son 2 rondas como máximo.
- Volver a imponer un solo molde.

## Enfoques
A. Reglas y caja de herramientas · B. A + proceso divergente · **C. B + crítico Gemini (elegido)**.

## Diseño
1. **`knowledge/caja-creativa.md`**: tonos, puntos de vista, recursos de estructura (in medias res, flash-forward, ironía dramática, regla temporal, falsa pista, callback invertido, bucle final, regla de tres rota), recursos de lenguaje, 8 formas de meter la marca y una lista de "lo obvio" (clichés que se tachan).
2. **`knowledge/rubrica-guion.md`**: 7 criterios de 1 a 5 (gancho, sorpresa, especificidad, emoción/tensión, novedad frente al registro, ritmo para voz y pantalla, marca natural). Pasa con promedio ≥ 4 y ningún criterio < 3. Si no pasa, se reescribe (2 rondas como máximo) y lo que quede se muestra a Diego con la nota.
3. **`scripts/critica_guion.py projects/X`**: guion + ángulo elegido + últimas 3 filas del registro + rúbrica → Gemini en modo texto con JSON schema. Devuelve puntajes con justificación, qué predice el espectador y en qué segundo, la línea más débil, 3 reescrituras concretas y un veredicto. Escribe `projects/X/critica.json` (con número de ronda).
4. **`skills/guion/SKILL.md`**: se reemplaza la "fórmula base" por el proceso divergente (pasos 1-7) y se cambia el ejemplo por uno que no sea F01. La entrega en `guion.md` incluye premisas, tachadas, borradores, autoevaluación y crítica.
5. **`agents/guionista.md`**: descripción y misión sin arco impuesto. Materia: formatos, caja creativa, rúbrica, registro.
6. **Bitácora del guionista**: se ordena (lecciones dentro de "Lecciones") y se suben a "Reglas vigentes" las lecciones confirmadas en 2+ videos (gancho con pérdida + pregunta; ~185 palabras para 60 s). Sección nueva **"Puntos débiles que marca el crítico"** con un conteo por criterio.
7. **Director**: el paso 2 corre `critica_guion.py` antes de mostrar el guion a Diego.

## Queda a criterio del constructor
La redacción del prompt del crítico, el modelo de Gemini (el mismo que usa QA) y los ejemplos de la caja creativa.
