# 04 · Algoritmos 2026, Distribución y Bucle de Aprendizaje

> **Principio central:** En 2026 las plataformas pasaron del grafo social (a quién sigues) al **grafo de intereses impulsado por IA**. Una cuenta nueva o pequeña puede superar en vistas a una cuenta gigante en cualquier video, porque cada clip pasa su propia audición independiente.

---

## 1. Mecánica Común: Progresión Concéntrica y Ratio de Interés

1. **Algoritmo de Progresión Concéntrica (APC):**
   - Al publicar, el sistema muestra el video a un lote pequeño de prueba (ej. un subconjunto de seguidores o ~1,000 usuarios aleatorios).
   - Si supera el umbral de retención e interacción frente a otros videos de la misma temática, avanza a lotes de 10k, 100k, 1M+.
   - **Implicación:** Si un video se estanca por debajo de las 1,000–5,000 vistas, el fallo está en el **gancho, la retención o la idea**, no en "la hora de publicación".
2. **Ratio de Interés (RI):**
   - El algoritmo compara cuánta gente se queda viendo el video completo (o >95 %) frente a cuánta gente lo desliza, y ordena los videos de un nicho de mayor a menor RI.
3. **Jerarquía de señales en 2026:**
   - **Métricas que MANDAN:** Tiempo de visionado (retención / tasa de finalización / repeticiones) y **envíos por mensaje privado (DM)** / guardados.
   - **Métricas secundarias:** Comentarios con conversación real.
   - **Métrica de vanidad (peso mínimo para alcance nuevo):** *Likes*.

---

## 2. Reglas Específicas por Plataforma

| Plataforma | Señal prioritaria | Reglas de metadatos y SEO | Peculiaridades clave |
|---|---|---|---|
| **Instagram Reels** | **Envíos por DM** (alcance no conectado), ver >95 % del clip, tasa de salto <3 s, reutilización de audio. | Descripción con palabras clave buscables; **máximo 5 hashtags** (o 0: estudios de Metricool sobre 24.3M posts mostraron -31.7 % vistas con hashtags, mientras que incluir una **pregunta** subió +36.7 % comentarios). | Penaliza marcas de agua de TikTok/CapCut. Usa portada limpia compatible con cuadrícula. |
| **TikTok** | Tasa de finalización, repeticiones y **velocidad en las primeras 24 h** (40 % de la interacción temprana dispara el FYP). | Palabras clave buscables en la descripción (funciona como buscador). Audio original o voz en off si es multiplataforma. | Prueba primero con una porción de tus seguidores. Exige **coherencia temática** estricta en la cuenta. |
| **YouTube Shorts** | Retención, satisfacción del espectador y tasa de clics/deslizamiento (*viewed vs. swiped away*). | **Título claro y buscable** + transcripción precisa (la IA indexa voz e imagen). Hasta **3 minutos**. | Cola larga (sigue sumando meses después). Desde sept. 2026, buenos Shorts **impulsan el canal de videos largos**. |

---

## 3. Flujo de Distribución Multiplataforma y Cadencia

* **Un máster, tres plataformas:** Produce un único archivo limpio `1080×1920` sin marcas de agua y adapta únicamente la descripción/título y portada para Reels, TikTok y Shorts.
* **Escalonar si conviene:** Puedes publicar en momentos distintos de la semana en cada red para dar a cada pieza su propia ventana de audición.
* **Consistencia por encima de ráfagas:**
  - Según datos de Buffer sobre >100,000 cuentas, publicar al menos **20 de 26 semanas** genera **5 veces más engagement** por publicación que hacerlo de forma esporádica.
  - **Cadencia sostenible recomendada:** **2 a 5 videos por semana** (en lugar de publicar 10 un día y desaparecer un mes, lo cual reduce el rendimiento medio por pieza).
  - **Reutilización inteligente:** Se puede volver a probar un formato o idea ganadora tras 1–2 meses o con distinto ángulo/gancho.

---

## 4. Bucle de Aprendizaje del Agente (Iteración 80/20)

Cuando el agente reciba métricas reales de los videos publicados, debe ejecutar este diagnóstico automático:

### A. Diagnóstico por forma de la curva de retención
1. **Caída brusca en los primeros 3 segundos ("Acantilado"):**
   - **Causa:** Falló el gancho (visual lento, texto ilegible/largo o primera frase sin brecha de curiosidad).
   - **Acción del agente:** Cambiar de categoría de gancho en `hooks-library.json` y probar un primer fotograma en acción.
2. **Buen arranque pero caída a mitad del video:**
   - **Causa:** Falló el ritmo (aire muerto, falta de cambios visuales cada 2–3 s, ausencia de bucles abiertos o explicación demasiado larga antes del pago).
   - **Acción del agente:** Acortar el contexto, insertar bucles abiertos y aumentar la densidad visual.
3. **Alta retención pero pocos envíos/guardados/comentarios:**
   - **Causa:** La idea entretuvo pero fue demasiado "tibia" o le faltó emoción de alta activación / moneda social / CTA claro.
   - **Acción del agente:** Inyectar mayor polaridad o diseñar un cierre con pregunta o palabra clave.

### B. Regla de Oro del 80/20
- De cada tanda de 10–20 videos publicados, aproximadamente el **80 %** rendirá en la media o por debajo, y el **20 %** concentrará el alcance y las interacciones.
- **Instrucción para el agente:**
  1. **Descarta** los temas y tipos de gancho del 80 % inferior.
  2. **Duplica la apuesta sobre el 20 % ganador:** Toma las mismas ideas centrales ganadoras y genera nuevas variantes cambiando el **gancho**, el **formato visual** o el **ejemplo**, manteniendo un pequeño porcentaje de pruebas para descubrir nuevas palancas.
