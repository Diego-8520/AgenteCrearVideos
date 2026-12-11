# Bitácora — Guionista

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Directiva 2026-12-06:** "tú" en los primeros 2 s antes del ejemplo concreto; lo hipotético se dice ("Imagina…"), nunca un caso inventado como real; cierre con una sola acción y nunca "sígueme" (ERROR en `lint_guion`); ~4 palabras/s → 60 s ≈ 240 palabras.
- **Adaptar una referencia ajena** (Diego 2026-12-10, reel de Instagram): se conserva la estructura y el tipo de gancho, nunca las palabras ni las escenas. Valor desde la primera frase y curiosidad abierta hasta el final (p. ej. "la tercera parada es la que separa responder de vender": se promete al inicio y se paga a mitad).
- **Tensión de pérdida concreta en el gancho** (feedback v1): plazo + consecuencia ("si nadie me responde antes de las nueve, Mateo se tatúa en otro estudio"). El espectador debe sentir que eso es una venta perdida.
- **Mostrar el cierre real del proceso** (feedback v1: "el salto entre elegir y reservar"): si el guion promete un sistema, se ve la verificación, el apartado en el calendario y la confirmación; no saltar de "elige" a "tiene cita".
- **CTA estrecho y conectado al dolor del video** (feedback v1: "el CTA es demasiado amplio"): pregunta que nombra la pérdida ("¿cuántos clientes te escriben de noche y terminan reservando en otro estudio?") + oferta concreta + "Hablemos".
- **Estructura que Diego escribió y aprobó** (2026-12-10): GANCHO (objeto en 1.ª persona + plazo) → CONTEXTO (otras noches se perdía) → "Esta vez no." → RECORRIDO por pasos numerados → MAÑANA SIGUIENTE (resultado visto por el dueño) → CALLBACK de la frase del gancho → CTA. 225 palabras = 73 s: Diego aceptó pasar el tope de 70 s por esta historia; no recortar su texto sin preguntar.
- **Nunca la primera idea:** proceso divergente + crítico Gemini (`skills/guion`). Diego, 2026-12-06: "siguen siendo planos… quiero más ganchos, más creatividad, diferentes formatos, que cada video se sienta diferente al anterior".
- **F01 no es ley:** la historia de protagonista es un formato más. 3 de los 4 primeros videos la usaron y por eso se sienten iguales.
- **Gancho con pérdida o amenaza + pregunta abierta** (confirmado en Carlos v2 y Andrés): "casi nadie lo sabe" solo da curiosidad débil.
- **Duración:** 60 s ≈ 185 palabras a la velocidad de voz actual. 209-211 palabras quedan en 59-68 s, en el tope.
- **La frase del gancho puede volver como cierre del punto bajo o como callback** (Andrés: "No tenía pocos clientes. Tenía las manos ocupadas."). Funciona y da sensación de diseño.
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? Escribe giros y comparaciones que no se adelanten (ni el título ni una placa revelan la respuesta), con escalones de tensión y al menos una pausa que prepare el giro. Marca en el guion qué textos son énfasis, dato, contexto, llamada o transición.

## Puntos débiles que marca el crítico
Conteo del criterio más bajo en cada crítica (`critica.json`). Antes de escribir, ataca el que más se repite.
| Criterio | Veces | Último ejemplo |
|---|---|---|
| novedad | 1 | 2026-12-06, crítica base de barbería (video ya hecho): "repite F01, 3.ª persona, tono emotivo y motivo objetual; solo cambia oficio y ciudad". También: 3 golpes con la misma forma y la solución contada como folleto. |

## Lecciones

### 2026-12-10 · audio-de-medianoche (objeto narrador)
- PdV en 1.ª persona de un objeto ("Soy un audio de treinta y ocho segundos") rompió el patrón dueño + problema en 3.ª persona. Diego reescribió el guion final él mismo a partir de la v2: cuando la persona entrega su texto, se toma como aprobado y se temporiza tal cual.
- v1 → feedback: más tensión al inicio, mostrar que el sistema confirma y actualiza el calendario, CTA ligado a los mensajes sin responder. Los tres quedaron como reglas.
- 2026-12-05, prueba-plantilla (feedback de Diego): "la historia es buena pero le falta algo más, más conexión o más historia". El guion era una secuencia de hechos sin protagonista ni momento emocional. Se creó `narrativa.md` (6 ingredientes).
- 2026-12-05, Piloto 2 v2 (Carlos el panadero). Feedback v1: "demasiado corto, le falta conexión/historia". Reescrito con narrativa.md: rutina sensorial (4 a.m., horno de la abuela), motivo recurrente (campanita), deseo concreto, 3 golpes, punto bajo con [pausa], decisión, callback. 211 palabras → 58,7 s a +10 %.
- 2026-12-06, feedback "mejora el gancho": v2 "Este panadero hace el mejor pan de Cali… y casi pierde la panadería de su abuela por algo que no tiene nada que ver con el pan." Amenaza concreta + misterio en 6 s; el nombre pasa al 2.º gancho.
- 2026-12-06, Andrés (barbería): gancho "cifra + causa inocente"; motivo recurrente el celular que vibra; deseo concreto (el hijo en la segunda silla). 209 palabras → 68,3 s a +20 %. "Motilarse" suena local y cercano: usarlo con moderación.
- 2026-12-06, rediseño del rol: el problema ya no es falta de historia sino **repetición de la misma historia**. Corregir cada "falta conexión" con más F01 convirtió una plantilla en ley. Desde ahora: formatos (`formatos.md`), caja creativa, rúbrica y crítico independiente.

## Actualizaciones
- 2026-12-06, paquete de viralidad de Diego (`research/fuentes/viralidad-2026-12/`): se integraron anti-obviedades (`ideacion-viral.md`), gancho en 3 capas + gate de 3 preguntas (`hooks.md`), banco de 150 aperturas (`scripts/ganchos.py`), bucles abiertos y técnicas (`caja-creativa.md` §3), criterio 8 "promesa" en la rúbrica y `scripts/lint_guion.py`.

## Fuentes que sigue
- Save the Cat / estructura en 3 actos (Blake Snyder)
- Pixar story spine (Emma Coats, 22 reglas)
- knowledge/referencias y knowledge/referencias/creativa-* (ganchos y moldes medidos)

- 2026-12-06 · celular-narrador (F13, 86 s): 262 palabras → 85,7 s a la voz de la marca (3,06 palabras/s); para 70-90 s escribir 230-270 palabras. Crítico Gemini no corrió (cuota): autoevaluación 4,1, criterio más bajo **sorpresa 3** (el giro "alguien me enseñó" se intuye).

- 2026-12-09 · Diego (celular-narrador v2): "Cuando dice 'Me quejo por las 40 empanadas' no se entiende muy bien… mejor si dijera '…que no se vendieron'." Regla: una cifra de gancho necesita su consecuencia en la misma frase (qué pasó con esas 40), no dejarla para después.
