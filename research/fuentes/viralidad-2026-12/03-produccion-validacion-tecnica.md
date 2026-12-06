# 03 · Producción, Edición y Validación Técnica Objetiva

> **Regla de oro para agentes de IA:** Nunca le pidas al agente una opinión subjetiva (*"¿se ve bien?"*, *"¿quedó bonito?"*). Una opinión no es reproducible; **un número sí**. Todo control de calidad antes y después del render debe basarse en parámetros objetivos medibles.

---

## 1. Especificaciones del Lienzo y Zonas Seguras

* **Resolución y formato:** `1080 × 1920 px`, relación de aspecto **9:16** (vertical), contenedor **MP4** o **MOV**.
* **Máster limpio:** Exporta siempre desde el editor o motor de render sin marcas de agua de ninguna red social (TikTok, CapCut, etc.).
* **Zonas seguras (UI Safe Zones):**
  * **Borde inferior:** Reservado para descripción, audio y nombre de cuenta de las plataformas. No colocar subtítulos ni gráficos clave en el tercio/margen inferior extremo.
  * **Borde derecho:** Reservado para la pila de botones de interacción (like, comentarios, compartir, guardar).
  * **Zona segura central:** Mantén el gancho textual, los subtítulos principales y el foco visual en el área central libre de obstrucciones.

---

## 2. Reglas de Audio, Ritmo y Subtítulos

* **Velocidad y densidad verbal:** Apunta a un ritmo ágil cercano a **~4 palabras por segundo** en formatos explicativos/dinámicos, evitando monólogos lentos.
* **Cero aire muerto:** Elimina el 100 % de pausas largas, respiraciones y silencios antes de empezar a hablar y entre frases.
* **Puntuación limpia para síntesis de voz (TTS):** Si el guion se envía a un generador de voz (como ElevenLabs), evita signos de interrogación o puntuación cortada a mitad de una oración que rompan la entonación natural.
* **Subtítulos obligatorios:** Subtitula todo el contenido hablado con fuente grande, alto contraste y posición elevada por encima de la interfaz inferior. Corrige siempre errores de transcripción antes de exportar.
* **Música y cambios de tono:** Cuando el formato lo permita, acompaña los cambios de intensidad narrativa (problema vs. solución) con variaciones sutiles de música o efectos de sonido para evitar la monotonía.

---

## 3. Dinamismo Visual y Medición Cuadro por Cuadro

En videos animados, generados por código (Three.js / Remotion) o editados con B-roll:

* **Movimiento continuo:** Evita planos estáticos prolongados. En referencias virales de *shorts* animados, la cámara o los elementos principales mantienen movimiento suave en el **65 % al 93 % de los cuadros** (con entradas y salidas suaves tipo *ease-in / ease-out*).
* **Frecuencia de cambio visual:** Introduce un cambio de estímulo visual (corte de plano, *zoom*, cambio de ángulo, nuevo elemento gráfico o texto) **cada 2 a 3 segundos** (en introducciones de alto ritmo, entre 15 y 20 tomas/cambios en los primeros 30 segundos).
* **Claridad y contraste:** Cuida que las cifras o textos de apoyo no tapen elementos importantes de la escena y que el fondo tenga contraste o desenfoque suficiente para dirigir el ojo al sujeto u objeto principal.
* **Coherencia con el audio:** Ninguna escena debe sentirse genérica; lo que aparece en pantalla debe ilustrar literalmente el concepto que se está narrando en ese segundo.

---

## 4. Políticas Anti-Penalización y Regla Anti-"Olor a IA"

Las plataformas en 2026 penalizan el alcance o desmonetizan cuentas que operan como granjas automáticas de contenido:

1. **Prohibido el contenido de plantilla en masa ("Contenido no auténtico"):**
   - YouTube (políticas 2025–2026) y Meta penalizan videos genéricos producidos en masa con plantillas repetitivas que podrían pertenecer a otros 100 canales.
   - **Solución:** Mantén una estética visual propia (paleta, tipografía, estilo de animación/edición reconocible) y guiones con historias, ángulos o criterio propio.
2. **Prohibido simular profesiones sensibles con avatares de IA:**
   - Nunca uses avatares de IA haciéndose pasar por médicos, veterinarios, abogados, políticos o asesores financieros. Ese patrón conlleva riesgo directo de desmonetización o cierre de cuenta.
3. **Prohibido contenido reciclado sin transformación:**
   - No republiques clips de terceros sin añadir comentario, edición o valor transformativo; respeta los límites de duración de clips protegidos y derechos de autor (*Content ID*).
4. **Transparencia de contenido sintético:**
   - Si el video incluye escenas hiperrealistas generadas con IA que parezcan reales, activa la etiqueta de contenido alterado/sintético en la plataforma (la etiqueta por sí sola no quita alcance; ocultarlo sí conlleva sanciones). Si es animación claramente estilizada/2D/3D, no suele requerirse.

---

## 5. Checklist de Validación Automática (`Pre-Render` y `Post-Render`)

El agente debe verificar estos puntos en formato `PASS / FAIL` antes de entregar un video:

### A. Validación Pre-Render (Guion y Metadatos)
- [ ] ¿La idea pasó el filtro anti-obviedades y la lista negra de clichés?
- [ ] ¿El gancho pasa las 3 preguntas obligatorias (sin contexto, para quién es, promesa cumplida)?
- [ ] ¿El título en pantalla tiene entre **3 y 8 palabras**?
- [ ] ¿El guion carece de saludos iniciales (*"hola"*) y despedidas largas (*"gracias por ver"*)?
- [ ] ¿Los casos, cifras o testimonios citados son 100 % reales y verificables (sin invenciones)?
- [ ] ¿La duración estimada corresponde a la versión más corta posible que entrega la idea completa?

### B. Validación Post-Render (Archivo de Video)
- [ ] Resolución exacta `1080×1920` (9:16) y cero marcas de agua externas.
- [ ] Todos los textos y subtítulos están dentro de la zona segura central (sin cortes ni superposición).
- [ ] Silencios / aire muerto = `0` en la pista de voz.
- [ ] Dinamismo visual: cambios de estímulo cada `<= 3 s` o movimiento de cámara/elementos en `>= 65 %` de los cuadros.
- [ ] Comprensible sin sonido (subtítulos sincronizados + apoyo visual por bloque).
