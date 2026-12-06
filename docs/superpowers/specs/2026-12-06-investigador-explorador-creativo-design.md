# Investigador → explorador creativo (diseño)

Fecha: 2026-12-06 · Rol: `investigador` · Primer rol de la ronda "mejorar cada especialista".

## Intención (palabras de Diego)
Los videos han mejorado pero siguen planos. Todos repiten la misma forma: negocio + problema + historia + solución. Diego quiere más ganchos, más creatividad, formatos distintos, que cada video se sienta diferente al anterior y que la creatividad evolucione y mejore sola: nuevas fórmulas, nuevos ganchos.

## Diagnóstico
- Los 4 guiones (Laura, Carlos ×2, Andrés) usan el mismo arco: nombre + ciudad colombiana + negocio → 3 golpes → solución.
- `narrativa.md` exige ese arco en todo narrativo, así que el sistema converge a una sola fórmula.
- Las ~50 fichas de referencia tienen formatos variados que nunca llegan al guion.
- Nadie registra qué se usó, así que nada impide repetir. La bitácora del investigador está vacía.

## Objetivos
1. Cada video parte de **3 ángulos de formato distinto**, no de uno.
2. **No repetir:** reglas de variedad comprobables contra un registro.
3. **Evolucionar:** cada video entra al menos 1 elemento nuevo (formato, gancho o recurso) traído de referencias frescas, y su resultado queda anotado.
4. Barato en tokens: Gemini (`agy`) mira las imágenes y Claude lee solo texto.

## No-objetivos
- Métricas reales de publicación (opción C): para cuando haya videos publicados.
- Reescribir `narrativa.md` o el rol del guionista: será la siguiente ronda. Aquí solo se añade una nota de que el arco de 6 ingredientes aplica al formato "historia de protagonista", no a todos.
- Cambios al motor.

## Anti-objetivos
- Variedad de mentira: cambiar el nombre y la ciudad pero mantener la misma estructura.
- Un catálogo que crezca pero no se use.
- Copiar videos ajenos: se extraen moldes, nunca guiones ni arte.

## Enfoques considerados
- A. Solo catálogo + registro: barato, pero se agota.
- **B. A + exploración constante con regla 80/20 (elegido por Diego).**
- C. B + métricas reales: pospuesto, sin datos aún.

## Diseño
1. **`knowledge/formatos.md`**: catálogo de unos 10-14 formatos destilados de los 3 `_resumen-*.md` y las fichas. Cada formato lleva: estructura en bloques con % de duración, patrón de gancho natural, ejemplo de referencia (ruta), cómo entra la marca sin parecer anuncio, escenas del motor que usa o qué le falta, y estado (`probado` / `nuevo` / `experimento`). Ejemplos: segunda persona inmersiva, "¿qué pasa si…?", historia real o histórica, objeto inocente con consecuencia extrema, mito vs. realidad, lista/ranking, serie con votación, explicación "por dentro", antes/después, y historia de protagonista (el actual).
2. **`knowledge/registro-creativo.md`**: una fila por video con fecha, slug, formato, patrón de gancho, punto de vista (1.ª/2.ª/3.ª persona, narrador), tipo de protagonista, tono, escenario, motivo recurrente, experimento y resultado/feedback. Se rellena con los 4 videos existentes.
3. **Reglas de variedad** (en la bitácora del investigador, como reglas vigentes):
   - Nunca el mismo formato dos videos seguidos.
   - Frente a los últimos 3 videos, cambiar al menos 3 de: formato, patrón de gancho, punto de vista, tipo de protagonista, tono, escenario.
   - Cada video lleva 1 experimento (algo con estado `nuevo` en el catálogo o un gancho nunca usado).
4. **Entregable por video: `projects/X/brief-creativo.md`**: 3 ángulos de formatos distintos que cumplen las reglas. Cada uno con logline, estructura, 3 ganchos (curiosidad / dolor / reto) y la marca del experimento. El guionista escribe a partir del ángulo que elija Diego.
5. **Exploración constante**:
   - Fuente principal: `research/bandeja/`, donde Diego deja links o videos que le llamen la atención (una línea por link en `links.txt`). Más WebSearch de tendencias de formato en cada `/actualizar-equipo`.
   - Script nuevo **`scripts/ficha_creativa.py <video|url> [grupo]`**: descarga (yt-dlp), corre `analyze_video.py` con hoja de contacto liviana, pasa la transcripción y las hojas a Gemini (`agy`, mismo patrón que `qa_gemini.py`) y escribe la ficha creativa en texto (gancho literal y patrón, formato/estructura, recursos creativos, qué robar como molde). Claude solo lee el texto.
   - Cada formato o gancho nuevo encontrado entra a `formatos.md` / `hooks.md` con estado `nuevo`.
6. **Ciclo de aprendizaje**: al cerrar cada video, el investigador anota en el registro el resultado del experimento (feedback de Diego) y en su bitácora la lección. Experimento bien recibido → `probado`. Rechazado 2 veces → `descartado`, con el motivo.
7. **Cableado**:
   - `skills/director-video/SKILL.md` paso 1: después del brief, el investigador entrega `brief-creativo.md`, y Diego elige el ángulo en el mismo punto de control del brief. El paso 2 revisa los 6 ingredientes solo si el formato es "historia de protagonista".
   - `agents/investigador.md`: nueva misión (explorador creativo + verificación de datos), materia ampliada (`formatos.md`, `registro-creativo.md`, `hooks.md`, `research/bandeja/`).
   - `commands/analizar-referencia.md`: mencionar el modo creativo (`ficha_creativa.py`).
   - CLAUDE.md: añadir `ficha_creativa.py` a los comandos clave.

## Queda a criterio del constructor
- El número exacto de formatos y la forma del prompt y el JSON de Gemini (seguir `qa_gemini.py`).
- Cuántos cuadros por hoja en el modo creativo (priorizar 0-5 s del gancho).
- Si no hay links en la bandeja, el investigador propone igual a partir del catálogo y lo dice.
