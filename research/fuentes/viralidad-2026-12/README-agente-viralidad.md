# Paquete de Conocimiento: Sistema de Creación de Videos Virales para Agentes de IA

Este directorio contiene la base de conocimiento completa, independiente de marca o proyecto, diseñada para que un agente de IA pueda **idear, guionar, producir, validar, distribuir y optimizar** videos verticales cortos (Instagram Reels, TikTok y YouTube Shorts) con criterios reales de viralidad y retención.

---

## Estructura de archivos (Orden de integración)

| Archivo | Rol en el agente | Cómo integrarlo |
|---|---|---|
| `SKILL.md` | **Orquestador principal** | Copiar en `.claude/skills/viral-video/SKILL.md` (o reglas del sistema del agente). Define el flujo paso a paso y los *gates* de bloqueo. |
| `01-ideacion-y-psicologia.md` | **Motor de ideas y psicología** | Cargar en la fase de ideación. Incluye el filtro anti-obviedades para IA, checklist de idea ganadora, pirámide de conciencia y psicología emocional. |
| `02-guion-ganchos-y-retencion.md` | **Motor de guionización** | Cargar en la fase de escritura. Incluye el marco de gancho en 3 capas, validación en 3 preguntas, estructuras de 5 y 8 piezas, 10 técnicas de guion y microganchos. |
| `03-produccion-validacion-tecnica.md` | **Especificaciones y QA técnico** | Usar como base para el script de validación (`validate.ts` / pre-render y post-render). Convierte criterios subjetivos en métricas objetivas medibles. |
| `04-algoritmos-distribucion-aprendizaje.md` | **Distribución y bucle 80/20** | Cargar en la fase de publicación y análisis de métricas. Define reglas por plataforma (Reels, TikTok, Shorts) y el ciclo de mejora continua. |
| `hooks-library.json` | **Banco de 150 aperturas** | Base de datos estructurada con los 100 hooks virales + 50 ganchos de Víctor Medina, clasificados por intención y con bandera `requires_real_proof`. |

---

## Flujo de ejecución de principio a fin

1. **Contexto externo (inyectado por el usuario/proyecto):** El agente recibe el contexto mínimo en una línea (*qué vende, a quién y por dónde*) y, si existen, los casos reales o datos verificables.
2. **Ideación (`01-ideacion-y-psicologia.md`):** El agente descarta primero la idea obvia, filtra clichés, valida contra la Checklist de Idea Ganadora y selecciona una emoción de alta activación.
3. **Guionización (`02-guion-ganchos-y-retencion.md` + `hooks-library.json`):** El agente elige una estructura (5 partes, 8 piezas o una de las 10 técnicas), adapta un gancho de `hooks-library.json` (respetando `requires_real_proof`), diseña las 3 capas del gancho (visual, textual, verbal) y pasa el Gate de las 3 Preguntas.
4. **Producción y QA (`03-produccion-validacion-tecnica.md`):** El agente renderiza en 1080×1920 (9:16), verifica ritmo (~4 palabras/seg, cero aire muerto), movimiento de cámara, zonas seguras y reglas anti-penalización antes de aprobar el archivo final.
5. **Distribución y Aprendizaje (`04-algoritmos-distribucion-aprendizaje.md`):** Se exporta un máster limpio sin marcas de agua, se adaptan metadatos por plataforma y, tras medir retención y envíos por DM, el agente descarta el 80 % inferior y duplica el 20 % ganador.
