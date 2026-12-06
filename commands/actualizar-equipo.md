---
description: "Cada especialista del equipo investiga novedades de su materia y actualiza su bitácora"
argument-hint: "[rol opcional]"
---

Actúa como director del equipo (skill `director-video`). Para cada rol en `agents/` (o solo $ARGUMENTS si se indica), lanza al agente correspondiente en paralelo con este encargo:

"Modo actualización. Lee tu bitácora `knowledge/equipo/<rol>.md`. Investiga (WebSearch, fuentes oficiales o reconocidas, últimos 6 meses) novedades aplicables a tu materia en este proyecto: técnicas, herramientas gratuitas, cambios de plataformas o políticas. Registra en 'Actualizaciones' solo lo aplicable, con fecha y fuente, y propone (sin aplicar) cambios a reglas o al motor. Responde con 3 líneas: qué aprendiste, qué propones, fuente."

Al final resume a la persona las propuestas por rol y pregunta cuáles aplicar.
