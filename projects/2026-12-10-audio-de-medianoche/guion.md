# Guion — "Soy un audio de 38 segundos"

## 1. Análisis del reel de referencia (medido)
48,5 s, 21 frases (~2,3 s por frase), 0 cortes: una sola toma continua en la que la cámara sigue un diagrama de nodos sobre fondo negro (WhatsApp → audio a texto → bot → Drive/Calendar → reserva), con un título fijo arriba y subtítulos abajo.

| # | Tiempo | Bloque | Qué hace |
|---|---|---|---|
| 1 | 0–5 s | Gancho | Hora exacta ("11 y 47 de la noche") + negocio cerrado + alguien quiere algo |
| 2 | 5–10 s | Acción del cliente | Manda un audio y dice qué quiere |
| 3 | 10–13 s | Giro | "Esta vez no tiene que esperar" |
| 4 | 13–28 s | Recorrido del sistema | Entiende → consulta información (Drive) + disponibilidad (Calendar) → explica, da precio y horarios → comparte el enlace |
| 5 | 28–30 s | Resolución | La clienta elige y confirma |
| 6 | 30–37 s | Mañana siguiente | El equipo encuentra la cita, no un audio pendiente |
| 7 | 37–42 s | Tesis | "No solo contestar, sino ayudar a dar el siguiente paso" |
| 8 | 42–48 s | Cierre | Eslogan + CTA de prueba gratis |

**Lo que funciona y se conserva:** la hora exacta como gancho, la tensión "cerrado vs. alguien quiere comprar", el recorrido paso a paso, el contraste de la mañana siguiente y la tesis "no es contestar, es avanzar".
**Lo que le falta y se agrega:** el reel no promete nada en los primeros 3 s (no hay bucle abierto) y el valor llega tarde. Aquí el valor y la curiosidad entran en el segundo 8: "cuatro paradas; la tercera separa contestar de vender". Eso deja un bucle abierto que se cierra en la parada tres, a mitad del video, y de nuevo en la tesis.

## 2. Ángulos (elige uno)
| | Formato | PdV | Tono | Gancho |
|---|---|---|---|---|
| **A (recomendado)** | **F13 Objeto narrador** (nunca usado) | 1.ª, el audio habla | misterio nocturno con ironía ligera | "Soy un audio de treinta y ocho segundos. Me grabaron a las once y cuarenta y siete." |
| B | F02 Segunda persona | 2.ª, tú eres el dueño | tensión | "Son las once y cuarenta y siete. Cerraste hace cuatro horas. Alguien te acaba de mandar un audio." |
| C | F14 Dos caminos | 3.ª | tensión → alivio | "El mismo audio llega a dos estudios. Uno lo escucha a las nueve. Ya es tarde." |

Por qué A frente al registro creativo: cambia formato (F13 frente a F01/F09), punto de vista (1.ª de objeto, nunca usada), protagonista (un objeto, no un dueño de negocio), tono (misterio/ironía frente a emotivo/didáctico) y oficio (estudio de tatuajes, nunca usado). Cumple las reglas de variedad 1, 2 y 3. Es además el ángulo que menos se parece al reel: la historia es la misma, pero la cuenta el mensaje y no el narrador.

Riesgo de A: el tema (agenda automática por WhatsApp) se parece al de `barberia-agenda-sola`. Lo compensan el formato, el punto de vista, el tono y el mundo visual, que cambian por completo. Si prefieres otro tema, se cambia en este punto de control.

## 3. Mapa de estructura (reel → guion nuevo)
| Bloque reel | Guion nuevo |
|---|---|
| 1 Gancho | Confesión del audio + hora + estudio cerrado + **promesa de 4 paradas y bucle abierto** |
| 2 Acción | Mateo pide tatuaje y cita; "otras noches me quedaba aquí" |
| 3 Giro | "[pausa] Esta vez no." |
| 4 Recorrido | Paradas uno a cuatro (texto, intención, fuentes del negocio, respuesta + enlace). **La parada tres cierra el bucle**: sin las fuentes, un bot solo dice "ya te atendemos" |
| 5 Resolución | Jueves a las cuatro, y se duerme |
| 6 Mañana | El tatuador no encuentra un audio pendiente: encuentra una cita |
| 7 Tesis | "No es contestar rápido. Es dejar al cliente un paso más cerca." |
| 8 Cierre | **Callback**: "Era un audio de treinta y ocho segundos. Ahora soy una cita el jueves." + CTA de la marca |

## 4. Elecciones de la caja creativa
- **Recursos de estructura:** lista numerada narrada ("parada uno…"), bucle abierto con cierre a mitad del video y callback de la primera frase.
- **Marca:** el objeto vive el antes ("me quedaba aquí hasta mañana") y el después; la marca solo aparece en el CTA. Sin nombre de producto: lo que se vende es el servicio de integración de Diego.
- **Veracidad:** sin cifras ni estadísticas. "Treinta y ocho segundos" y "once y cuarenta y siete" son detalles de la ficción. Las cuatro paradas existen de verdad: transcripción, detección de intención, consulta a Drive y Calendar, y respuesta con enlace de reserva. En pantalla el precio va como "precio de lista", sin inventar un monto.
- **CTA:** "¿Armamos las de tu negocio?" (variante de "¿Construimos algo?") + UTM en la descripción. No se promete prueba gratis ni plazos.

## 5. Ganchos alternativos
- **Curiosidad:** "Este audio llegó a las once y cuarenta y siete. A las nueve ya era una cita."
- **Dolor:** "Cada audio que respondes a las nueve de la mañana ya habló con otro estudio."
- **Reto:** "Tu negocio cierra a las ocho. ¿Qué le pasa al audio que llega a medianoche?"

## 6. Estado
- 188 palabras ≈ 55–58 s con la voz de la marca (es-US-AlonsoNeural +20 %).
- **Crítico Gemini (`critica_guion.py`) pendiente:** `agy` no puede iniciar sesión en esta sesión en la nube. Correrlo en el PC de Diego, o aprobar sin él.
- Autoevaluación (rúbrica): gancho 4,5 · novedad 4,5 · claridad 4 · valor 4 · cierre 4,5. Lo más débil: la parada dos ("entienden qué quiere Mateo") es abstracta; en pantalla se resuelve con la intención extraída en tres etiquetas.

## 7. Versión 2 (feedback de Diego, 2026-12-10)
- **Gancho con pérdida:** "Si nadie me responde antes de las nueve, Mateo se tatúa en otro estudio." El estudio rival aparece en pantalla y vuelve al final.
- **El salto elegir → cita, explicado:** parada cinco = verificar que el hueco siga libre (evita dobles reservas), apartar la cita en el calendario y enviar la confirmación. Ahora son cinco paradas.
- **CTA concreto:** del problema del espectador ("¿Cuántos audios esperan en tu WhatsApp hasta mañana?") al servicio ("Conecto tu WhatsApp con tu agenda…") y "Hablemos".
- Voz medida: 205 palabras, 64,2 s (v1: 188 palabras ≈ 56 s estimados). La v1 queda en `guion.v1.txt`.
