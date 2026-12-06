# Herramientas mencionadas y decisión del proyecto

Restricciones: Windows 11, **sin GPU NVIDIA** (Ryzen 7), gratis primero, gráficos **100 % código (SVG/React en Remotion)**, publicación manual.
Decisión: **AHORA** = usar ya · **DESPUÉS** = fase posterior · **FUERA** = fuera de alcance · **?** = no identificada con certeza.

## Núcleo del pipeline

| Herramienta | Qué es / para qué la usan | Precio | Decisión | Motivo |
|---|---|---|---|---|
| **Claude Code** (app desktop / CLI) | Cerebro: guion, código de animación, orquestación e instalación de dependencias [todos] | Pro 20 USD/mes (17 USD anual) [Explainers-Oficios][Replica]; con Pro, ~10 shorts por ventana de 5 h [2.5D]; 10-15 vídeos con Pro una vez hecha la skill [Fiz10] | **AHORA** | Es la plataforma del plugin |
| Modelos Opus / Sonnet / Fable | Opus con esfuerzo **alto (no máximo)** [2D-QuéPasaría][Explainers-Oficios]; "Fable consume muchísimo" [Clonar-Estilo] | incluido en el plan | **AHORA** | Opus o Sonnet para guion y código; subagentes en paralelo solo para análisis de referencias |
| **Remotion** | React → vídeo cuadro a cuadro [Medir-3D] | gratis para individuos y equipos pequeños (licencia de empresa por encima de cierto tamaño) | **AHORA** | Motor de render; corre en CPU |
| **Three.js** | 3D en código en el navegador, para el estilo 2D-en-3D [Medir-3D][2.5D] | gratis | **DESPUÉS** | WebGL sin GPU dedicada renderiza lento en headless; el estilo 2.5D queda como fase 2. Empezar por 2D [Replica] |
| **FFmpeg** | Une todo, saca el vídeo [DeCeroAReel]; hojas de contacto y análisis | gratis | **AHORA** | Concatenar, mezclar audio, extraer frames, `silencedetect`, `tile`, loudnorm |
| **faster-whisper** | Voz a texto con tiempo por palabra [DeCeroAReel]; todos los tutoriales "transcriben la voz palabra por palabra" | gratis | **AHORA** | CPU con int8 (modelo small o medium). Sirve para sincronizar subtítulos y animación y para el QA del TTS |
| **yt-dlp** | Bajar los reels o shorts que funcionan para estudiar cada plano [DeCeroAReel][Medir-3D] | gratis | **AHORA** (solo análisis) | Estudio interno de referencias; nunca reutilizar el material. Ojo: forzar la pista de **audio original**, no el doblaje automático [Medir-3D][Fiz10] |
| Python + OpenCV/NumPy (herramientas propias de medición) | Correlación de fase para la cámara, detección de cortes, brillo/contraste/saturación, hojas de 60-70 frames [Medir-3D][Fiz10] | gratis | **AHORA** | Base del QA medible (ver qa-checklist.md) |
| **skill-creator** (`/skill-creator`) | Convertir el proceso pulido en una skill [Fiz10] | gratis | **AHORA** | Para madurar el plugin con cada vídeo |
| Skill "videos animados 2D" (AITrends, adaptada al español) [2D-QuéPasaría]; repos de skills 2.5D [2.5D] y 2D-en-3D [Medir-3D] | Skills de terceros con el flujo completo | gratis (Telegram / GitHub) | **REFERENCIA** | No instalar a ciegas. Estudiar las ideas (preguntas iniciales, 5 estilos, preview de 30 s, metadatos). Código de terceros = revisar antes de ejecutar |

## Voz

| Herramienta | Uso en los tutoriales | Precio | Decisión | Motivo |
|---|---|---|---|---|
| **edge-tts** | (no aparece en los tutoriales) | gratis | **AHORA** | Decisión del proyecto: gratis y con buenas voces es-MX/es-ES. Sin emotion tags |
| **ElevenLabs** | La voz más usada en los tutoriales: texto a voz web, API key + voice ID [Clonar-Estilo], conector/MCP en Claude [Explainers-Oficios][Fiz10], modelo v4 con emociones por frase [2.5D]; voces "Mario" y "David Martin"; filtros por acento | gratis ~10 000 créditos/mes (≈15 vídeos, **sin licencia comercial**); Starter ~6 USD con licencia comercial [Replica][Explainers-Oficios]; 2 tomas ≈ 1324 créditos ≈ 0,26 USD | **DESPUÉS** | Para la voz clonada o la calidad premium. El free tier no sirve para una marca comercial. Vía MCP puede gastar más créditos |
| **Voicebox** | App local gratuita: TTS y **clonación de tu voz** grabando una muestra, presets en Hugging Face [Fiz10][2.5D] | gratis, open source | **DESPUÉS (evaluar)** | Candidata para la voz clonada gratis. El modelo es pesado y sin GPU NVIDIA puede ser lento: probar el tiempo real en el Ryzen 7 antes de adoptarla |
| "voice studio" [2.5D] | Opción gratis de voz | ? | **?** | No identificada |
| "AIT33 Pro" [2D-QuéPasaría] | 5 USD/mes = 1 M créditos de voz; dice incluir ElevenLabs | de pago | **? / FUERA** | No identificada con certeza (¿un agregador "AI33"?). De pago |
| TTS del sistema (Windows) | "muy robótico" [Clonar-Estilo] | gratis | **FUERA** | edge-tts es claramente mejor |
| Tu propia voz grabada | El programa corta los silencios [Clonar-Estilo] | gratis | **DESPUÉS (opcional)** | El pipeline debe aceptar un audio externo y recortar silencios |

## Gráficos generativos, 3D y alternativas (fuera del enfoque 100 % código)

| Herramienta | Uso | Precio | Decisión | Motivo |
|---|---|---|---|---|
| **ComfyUI** | Imágenes y fondos con IA en local [DeCeroAReel] | gratis | **FUERA** | Necesita GPU; además, nuestros gráficos son código |
| **Google Flow** + Nano Banana 2 Lite (imágenes) + "Omini 1.1/1.2 Flash" (vídeo 10 s) | Stickman generativo: style key → imágenes → clips [Gratis-Stickman] | créditos | **FUERA** | Generativo y de pago por clip. "Omini" no está identificado (¿un modelo de vídeo de Google?). **Sí adoptamos la idea de la "style key"** |
| **Higgsfield** (+ Content Factory, MCP) | Más de 35 modelos de imagen, vídeo y voz desde Claude [6Canales] | Ultra ~45 USD (oferta), 3000 créditos | **FUERA** | De pago y generativo |
| **Blender MCP** | Claude maneja Blender: modela, ilumina, anima [Blender3][5Herramientas] | gratis | **FUERA** | 3D; render lento sin GPU |
| **Blender Skills** | "Oficio": luz y materiales realistas [Blender3] | gratis | **FUERA** | Igual que el anterior |
| **Poly Haven** | ~2400 HDRI, texturas y modelos gratis sin atribución (CC0) [Blender3] | gratis | **DESPUÉS** (si llega Three.js) | Útil solo para 2.5D |
| Modelos 3D gratuitos | Mundo 3D para el estilo Ifology [Replica] | gratis | **FUERA** | Igual que el anterior |
| **HyperFrames** (HeyGen) | Open source: describes el vídeo y lo anima con código (HTML → vídeo) [5Herramientas] | gratis | **DESPUÉS (evaluar)** | Alternativa a Remotion; podría servir para plantillas de texto cinético. No cambia el núcleo |
| "Explain Roo" [DeCeroAReel] | "Claude Code le pasa el guion y anima las escenas" | gratis según el vídeo | **?** | No identificada (podría ser una librería de explainers; no es Remotion por fonética). Investigar si hace falta |
| After Effects | Citado como lo que *no* hace falta aprender [Nichos-Pagan] | de pago | **FUERA** | — |

## Investigación, distribución y utilidades

| Herramienta | Uso | Precio | Decisión | Motivo |
|---|---|---|---|---|
| **Apify** | Scraping de vídeos y comentarios de la competencia (75 vídeos y 1266 comentarios por menos de 2 USD) [5Herramientas] | pago por uso, con free tier | **DESPUÉS** | Para generar ideas con base en datos. Opcional |
| **find-skills** (Vercel) | Busca e instala skills [5Herramientas] | gratis | **OPCIONAL** | Ya disponible en el entorno; revisar cada skill antes de instalar |
| "Bril LLMAPI" [5Herramientas] | Router de Claude Code hacia modelos gratis de más de 30 proveedores con failover | gratis | **? / FUERA** | No identificado con certeza (¿"Free LLM API"?). Mezclar proveedores rompe la consistencia y tiene riesgos de privacidad |
| **Codex / ChatGPT** | Alternativa a Claude Code; gratis 1-3 vídeos/mes [Explainers-Oficios][2.5D] | free / 20 USD | **FUERA** | El plugin es para Claude Code (el diseño portable no lo impide en el futuro) |
| Control remoto de Claude desde el móvil + **Google Drive** sincronizado | Revisar y descargar vídeos desde el móvil (límite de 30 MB) [Explainers-Oficios] | gratis | **OPCIONAL** | La salida en una carpeta configurable ya lo permite |
| Pinterest / Instagram / TikTok (capturas) | Referencias estéticas para cambiar el estilo [Explainers-Oficios] | gratis | **AHORA** (manual) | Entrada de "referencias de estilo" por imagen, no para copiar |
| **Doblaje automático de YouTube** | Ifology lo usa para llegar a otros idiomas [Replica]; también **contamina las descargas** [Medir-3D][Fiz10] | gratis | **DESPUÉS** (publicación) | Lo activa el usuario en YouTube Studio |
| Editor de vídeo manual | Montaje de clips y narración [Gratis-Stickman] | — | **FUERA** | Remotion ensambla todo |
| Telegram, WhatsApp, Skool, comunidades | Distribución de las skills y prompts de los autores | — | **N/A** | — |
| AdSense separado, proxies, Gmail desvinculado [Nichos-Pagan] | Evadir la vinculación entre canales en nichos de riesgo | — | **FUERA (explícito)** | Es evasión de políticas; no encaja con una marca personal |

## Resumen de stack v1
Claude Code + Remotion (SVG/React) + edge-tts + faster-whisper (CPU) + FFmpeg + Python/OpenCV (QA) + yt-dlp (solo para estudiar referencias).
Fase 2: voz clonada (Voicebox local u ElevenLabs Starter), Three.js para 2.5D, Apify para ideas y HyperFrames como evaluación.
