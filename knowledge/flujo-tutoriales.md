# Flujo de los tutoriales y flujo recomendado

Fuente: 15 transcripciones en `research/transcripciones/guia/` (faster-whisper; errores corregidos: "Claudé/Cloud/ClaudeCott" = Claude / Claude Code, "Leven Lab/level apps" = ElevenLabs, "3JS" = Three.js, "GTD LP" = yt-dlp, "FFMPG" = FFmpeg, "Confi UI" = ComfyUI, "Polyjaven" = Poly Haven, "xfil" = Higgsfield, "Apifile" = Apify).

## Nombres cortos usados como cita

| Corto | Archivo |
|---|---|
| **[2D-QuéPasaría]** | Crea videos animados 2D virales (Claude lo hace todo).txt |
| **[Clonar-Estilo]** | Cómo hacer Videos con Claude _ TUTORIAL.txt |
| **[Medir-3D]** | Cómo hacer shorts animados virales con Claude (proceso compl.txt |
| **[2.5D]** | Así Creo ANIMACIONES 2.5D VIRALES con Claude Code 1 Audio .txt |
| **[Explainers-Oficios]** | Una cuenta nueva, 20.000 visitas en 24 h_ vídeos animados he.txt (vídeo en español, transcrito por error al árabe) |
| **[Fiz10]** | Fiz 10 Vídeos Virais no Claude em 10 minutos.txt (portugués) |
| **[Gratis-Stickman]** | GRATIS! Como Crear Videos Shorts Completos GRATIS con IA.txt (portugués) |
| **[Replica]** | Replica Estas Animaciones VIRALES Solo con Claude (Prompts G.txt |
| **[6Canales]** | Probé 6 canales de YouTube con IA (resultados reales).txt |
| **[Nichos-Pagan]** | 10 NUEVOS Nichos Faceless FÁCILES Que Pagan MEJOR Que Tu Tra.txt |
| **[Nichos-Desmonetizan]** | 10 NUEVOS nichos Faceless que Ya DESMONETIZAN (no los crees).txt |
| **[Blender3]** | Claude sabe hacer 3D en Blender…txt (38 s) |
| **[DeCeroAReel]** | De cero a reel, en el orden en que los uso-1. yt-dlp…txt (40 s) |
| **[5Herramientas]** | ¿Tus videos se ven iguales a los de todos…txt (78 s) |
| **[DUO]** | → Comenta 'DUO' y te comparto el prompt…txt (20 s, es solo un anuncio estilo Duolingo, sin proceso) |

---

## 1. [2D-QuéPasaría] — vídeo 2D "¿Qué pasaría si…?" de 3 min con una skill

Contexto: canales "What if" con muchas vistas (4,7 M; 1,8 M en 7 días; canal en español con 26 vídeos, 12 k subs, ya monetizado). Fórmula común: personaje sencillo + animación 2D + pregunta "¿Qué pasaría si…?". Hay poca competencia en español.

Herramientas: Claude (chat) para el guion, ElevenLabs para la voz, Claude Code con la skill "videos animados 2D" (creada por el equipo "AITrends" y adaptada al español con títulos, miniaturas y metadatos).

1. **Idea y guion (Claude chat + prompt de guiones).** El prompt pregunta primero: "¿títulos o guion?".
   - Si eliges *títulos*, te da **30 ideas** en 3 grupos: una habilidad de tu cuerpo llevada al extremo, poder ver algo oculto de los demás, y tú en una situación extrema.
   - Eliges una por número (ej. #27, "¿Qué pasaría si fueras el único ser humano sin celular?"). Luego pregunta la **duración: 3, 6 o 9 min**.
   - Entrega: guion **en un solo bloque, frases cortas, números escritos en letras** (para que el TTS no se equivoque) y **datos reales**. Al final te dice **con qué nombre exacto guardar el audio**.
2. **Voz (ElevenLabs, texto a voz).** Pegas el guion, escuchas varias voces, eliges la más natural para narrar y descargas. Alternativa barata mencionada: "AIT33 Pro" (5 USD/mes = 1 M créditos; no identificado, ver herramientas.md).
3. **Guardar la voz.** Creas una carpeta con el nombre del vídeo y guardas el audio con el **nombre exacto** que dio el prompt (Claude lo lee después para generar títulos y miniaturas). Extra: un **.txt con el mismo nombre que contiene el guion**, para sincronizar mejor la animación con cada palabra.
4. **Instalar la skill** (solo la primera vez): subes el zip a Claude desktop → Personalización → Skills → Subir skill.
5. **Animación en Claude Code.** Abres la carpeta. Configuración: modelo Opus, **razonamiento alto (no máximo)**, **permisos en modo auto**. Llamas a la skill: "usa la voz que está en la carpeta". Encuentra el audio y hace **4 preguntas**: formato (16:9 YouTube o 9:16 Shorts/Reels), calidad (recomienda **1080p**: más resolución tarda más), música y efectos de sonido (sí/no) y título. El autor eligió siempre la opción recomendada.
6. **Preparación automática.** La primera vez revisa las dependencias e instala 3 programas gratuitos (pide permiso y que aceptes las licencias). Después transcribe la voz palabra por palabra, escribe la historia, los personajes, los lugares y la música, y **divide el vídeo en tomas: 85 tomas (2 de ellas en 3D)** en un vídeo de 3 min.
7. **Estilo.** Dibuja **13 escenas de tu propia historia en 5 estilos** (Dusk/atardecer cinematográfico, Midnight/azul medianoche, Golden/hora dorada, Neon noir, Storybook/cuento suave) y eliges viendo tu vídeo, no a ciegas. Recomendado: Dusk.
8. **Construcción por grupos de tomas con autorrevisión.** Después de cada grupo, Claude revisa las imágenes y corrige lo que no le gusta (ej.: "la estrella quedó muy pequeña y sola").
9. **Preview de 30 s** con voz, música y efectos **antes del render completo**. Le pides cambios con tus palabras (colores, diseño del personaje) y solo cuando lo apruebas hace el render final. Ese vídeo de 3 min tardó **~35 min** (depende del equipo). Resultado: 1080p, 3:33.
10. **Paquete para publicar** (lo genera mientras renderiza, a partir del nombre del audio): **3 títulos, cada uno con una emoción** (curiosidad / dolor / reto), **3 miniaturas con el mismo personaje del vídeo** y un texto corto distinto en cada una, descripción con **capítulos y hashtags**, **etiquetas dentro del límite** y una recomendación de qué título y miniatura usar primero.

Cierre del autor: la IA hace el trabajo pesado, pero la historia y la constancia son tuyas. La ventaja la tiene quien tiene buenas ideas.

## 2. [Clonar-Estilo] — clonar un estilo desde referencias y crear tu "biblia"

1. **Concepto:** 2D, 3D y 2.5D necesitan **motores distintos**. El autor mezcló los tres en un proyecto y "salían feos", así que recomienda **un proyecto por tipo de animación**.
2. Instalar Claude Code (requiere suscripción de pago).
3. **Referencias:** descargar muchos vídeos del estilo que quieres a una **carpeta por proyecto**. Cuantos más ejemplos, mejor.
4. **Prompt de análisis** (en su descripción): desglosar cada vídeo en frames, audio, texto y subtítulos. Antes de lanzarlo, sube el modelo y el esfuerzo (Opus o Sonnet; Fable "consume muchísimo"). El autor usó esfuerzo medio.
5. Claude pregunta si analizar uno o los 6. Conviene **indicar tu favorito** para que lo analice con más detalle. En segundo plano mide cuadros y transcribe el audio (instala solo una herramienta de audio).
6. Propone **6 subagentes en paralelo, uno por vídeo, "en frío"** (sin leer los estilos existentes) para analizar cortes, movimientos de cámara, objetos, motion blur y animaciones. Los informes se guardan en la carpeta de cada vídeo.
7. **"Convierte el análisis en una guía visual"**: una "biblia" o fórmula para replicar el estilo. **Solo el análisis consumió ~50 % del uso del plan.**
8. **Ideas y guion:** el gancho propio no se entendía (tema vago), así que pide ideas sobre el tema. Elige "cómo funciona la pantalla táctil". Guion resultante: "¿Por qué tu celular no te hace caso con guantes? Porque no siente presión, siente electricidad". Sugiere alimentarlo con una **base de datos de ganchos, temas y preguntas**.
9. **Storyboard** escena por escena (celular con ojos, manos con guantes…) que **apruebas, rechazas o corriges**. Los pasos se pueden quitar ("te doy el tema, hazlo todo"), pero él prefiere ver cada entregable.
10. **Voz, 3 opciones:** TTS del sistema (muy robótico), ElevenLabs (vía API key con un prompt que la configura y un voice ID copiado de la biblioteca, o gratis copiando el guion a la web con el modelo v4, que genera 2 variantes: escuchar cuál pausa mejor) o **tu propia voz** (el programa corta los silencios). Después transcribe y mide los tiempos para saber dónde va cada imagen. Recomienda **quitar el paso de verificación del audio** para ir más rápido.
11. **Render** en segundo plano. **Se autorrepara** cuando detecta cuadros defectuosos. Primer vídeo: **~1,5 h** desde el análisis.
12. **Comparar con las referencias:** "no es un clon". Los subtítulos no tienen la misma fuente, el mismo espaciado ni el mismo estilo LED. Solución: volver a la fase de análisis y pedir **un análisis más profundo, con mediciones**, para generar una fórmula que "no cometa errores". El autor lleva más de un mes iterando: primero se fija el estilo y después se refina con detalles.

## 3. [Medir-3D] — entrenar un estilo midiendo 32 000 cuadros (estilo 2D-en-3D, canal con más de 200 M de vistas)

1. Descargó los **20 últimos shorts** del canal de referencia.
2. **Problema:** si solo pides "analiza el vídeo", Claude toma unos pocos cuadros sueltos y se pierde las **microanimaciones** (movimiento de cámara, sombras, luz), que son lo que da realismo y solo se ven a 30 fps. Instrucción clave: **"míralos todos a 30 fps"** (luz, contraste, sombras, movimiento, efectos, cortes). En total, 20 shorts, unos 18 min y **más de 32 000 cuadros**. Resultado: un **manual de reglas**.
3. **Audio:** YouTube le dio primero el **doblaje automático en alemán**. Bajó la pista original en inglés y transcribió los 20.
4. **Fórmula de guion encontrada:** paradoja en la primera frase, sin intro → escala → giro → explicación → remate y una última línea sorpresa. **En 14 de 20 shorts la explicación arranca con las mismas dos palabras.** Ritmo de **~4 palabras/s y casi cero silencios**.
5. **Imagen:** personajes planos 2D iluminados como si existieran en el mundo (luz principal y sombras reales), mundo 3D real con contorno de tinta negra estilo cómic, colores muy saturados, luces cálidas y sombras azul frío. **La luz sigue la historia** (cálida en el planteamiento, azul noche en la explicación). **12 de 20 tienen 1 corte o ninguno**: la cámara viaja físicamente al siguiente momento en vez de cortar.
6. **Medición con herramientas propias que escribió Claude:** hojas de contacto (cada 2 s de vídeo = 1 imagen de 70 cuadros; 159 hojas), **seguimiento de cámara por correlación de fase**, detección de cortes y brillo/contraste/saturación por short. Hallazgo: en el **65 %** de los cuadros la cámara se mueve (acercamiento lento).
7. **Tip:** no le preguntes a Claude qué opina de un vídeo, pídele que lo mida. "Una opinión no se puede recrear, un número sí."
8. **Historia propia** (Alejandro en Gaugamela, 331 a. C.). **Primero verificó los datos** (unos 47 000 hombres frente a unos 100 000 persas según los historiadores actuales, frente al millón de las fuentes antiguas; 200 carros con cuchillas; 15 elefantes). El contraste numérico se convirtió en el gancho.
9. Construcción con **Three.js** (3D en código en el navegador) + **Remotion** (render cuadro a cuadro). Personajes como dibujos planos en código, 100 000 persas como sprites individuales y texturas pintadas con código. Reglas aplicadas: la cámara nunca quieta, ease-in/ease-out en cada movimiento, fondo desenfocado.
10. **Iteraciones:**
    - v1 "demasiado bonita, día de campo" → suelo quemado, flechas ardiendo, humo.
    - Plano cenital a 570 m = "puro ruido" → cámara detrás de los macedonios, donde se entiende el 47 000 vs. un mar de gente.
    - Claude puso **recuadros con número sobre cada ejército** ("presentación de escuela") → quitarlos y dejar cifras discretas arriba que no tapen a nadie.
11. **"Claude te va a decir que ya quedó. No le creas a la primera."** Revisa cuadro por cuadro.
12. **Validación por medición:** originales con cámara en movimiento en el **93 %** de los cuadros, v1 en el **75 %**. La v1 además era más clara y con menos contraste. Correcciones numéricas (movimientos largos y suaves, acercamiento lento en cada pausa, luz más oscura con humo naranja) → v3 llega al **83 %**, con movimientos de **más de 2 s**.
13. Empaquetó todo como una **skill gratuita en GitHub**. La competencia: una app a 77 USD/mes o 97 USD y otro tutorial con unos cuantos prompts.

## 4. [2.5D] — personaje 2D en mundo 3D desde un solo audio (repo GitHub)

1. Requisitos: plan **Pro** mínimo y Claude Code.
2. Crear el "ambiente": una carpeta vacía como proyecto, marcada como confiable.
3. Copiar el **prompt de setup** del repo (vale para Mac, Windows y Linux). Instala todo y abre en **localhost una animación de prueba** para validar. Se hace una sola vez.
4. **Guion:** prompt que convierte una idea en un guion "listo para ElevenLabs" (con **emoción por frase**). Ejemplo: Victor Lustig, "el hombre que vendió la Torre Eiffel".
5. **Voz:** ElevenLabs, voz "Mario", modelo v4 (aprovecha los créditos gratis mensuales, que alcanzan para varios shorts). Alternativas gratis: Voicebox y "voice studio".
6. Arrastrar el mp3 al chat: "genera la animación 2.5D en base a este audio". Claude transcribe, diseña los personajes, arma el mundo, **revisa su propio storyboard** antes de renderizar y abre el resultado en localhost.
7. **Ronda de correcciones del autor:**
   - Quitar el **"chirrido" al inicio**.
   - **Planos más abiertos cuando hay varios personajes**.
   - Más movimiento.
   - **Subtítulos con fondo** para que se lean.
   - **Que no tapen a ningún personaje**.
   - En la escena final (huida a EE. UU.) que se vea **el nuevo escenario**.
8. **Truco de reels virales:** pegar el enlace de un reel viral (ej. abejas, 2,3 M de vistas en un día), Claude baja los subtítulos y entrega un guion adaptado para ElevenLabs v4, generas tu audio y animas. El autor recomienda **ponerle tu propio estilo antes de publicar** (ver el riesgo en plataformas-y-monetizacion.md).
9. Notas: si tienes GPU, pide render con GPU. Con **Pro, ~10 shorts por ventana de 5 h** (hasta unos 20 shorts de 1 min al día). Funciona también con Codex. Para vídeos largos, pedir 16:9. **"El proyecto resuelve el 80 %, el criterio sigue siendo tuyo."**
10. Nichos buenos para 2.5D: historias reales, noticias de famosos, hazañas deportivas, dilemas y cuentos (los que tienen personajes).

## 5. [Explainers-Oficios] — explicadores animados "cómo funciona por dentro" para negocios

Formato: un vídeo corto (la duración exacta es ambigua en la transcripción) que explica cómo funciona algo por dentro, con animación y narrador. Ejemplos: por qué se empaña el cristal del coche, qué pasa si echas agua a aceite ardiendo, cómo se intercepta un misil. Se guarda, se comparte y se vuelve a ver, y sirve para casi cualquier tema. **Cuenta nueva de prueba: más de 20 000 vistas en Instagram en menos de 24 h**, y otro vídeo con más de 15 000.

**Embudo para negocios** (lo más relevante para nosotros): el vídeo animado atrae a una audiencia interesada en tu sector y los vídeos donde tú das la cara la convierten en clientes. Ejemplos por oficio:
- Fontanero: "¿Por qué huele mal el desagüe del baño y cómo se arregla en 2 minutos?".
- Dentista: "¿Por qué te sangran las encías al cepillarte?".
- Mecánico: "¿Qué le pasa al motor si no cambias el aceite?".
- Electricista: "¿Por qué salta la luz al encender el horno?".
- Fisioterapeuta: "¿Por qué te cruje la espalda?".
- Restaurante: "¿Por qué cruje el pan recién hecho?".

Pasos:
1. Claude Pro (20 USD, o 17 USD/mes pagando anual) o, para probar, ChatGPT gratis con Codex (1 a 3 vídeos al mes). Necesitas un PC (no móvil) porque el agente lee y escribe archivos locales.
2. ElevenLabs: el plan gratis da ~10 000 créditos (≈15 vídeos si sale a la primera). Starter ~6 USD (30 000 créditos; promo de 1 USD el primer mes con referido).
3. Instalar la skill (el autor la regala tras un registro): arrastrar el archivo y el prompt al chat, con modelo Opus y esfuerzo alto ("más esfuerzo = mejor resultado pero consume mucho más"). La skill escanea el PC e instala lo necesario.
4. Conectar **ElevenLabs vía conector/MCP** dentro de Claude ("+ → conectores → ElevenLabs → autorizar"). Advierte que **las credenciales y API keys no deben verse nunca en pantalla**.
5. Elegir voz en ElevenLabs con filtros: género, calidad "studio", edad media, estilo narrativo/educativo, idioma español y acento (Latinoamérica, España, mexicano, chileno, colombiano, venezolano…). El autor usa "David Martin". Nota: **vía MCP puede consumir créditos más rápido**.
6. **Prompt tipo** (parafraseado): "Hazme un vídeo explicativo sobre por qué se empaña el cristal del coche en invierno, con la voz X de ElevenLabs. **Propón 3 ganchos en segunda persona y espera a que apruebe el guion antes de generar la voz.**" Para ir directo, quita esa parte y pide que lo haga todo de una vez.
7. Muestra el guion → muestra las **tomas (los gráficos que va a hacer)** → elegir el gancho → busca la voz → genera el audio (generó **2 tomas ≈ 1324 créditos ≈ 0,26 USD**; pide una sola para ahorrar) → anima.
8. Por dentro, Claude escribe código (archivos que parecen páginas web), lo convierte en una **secuencia de imágenes, lo exporta a MP4, lo compone y añade subtítulos**. Entrega primero una **preview de baja resolución** y luego el render final en **1080p a 60 fps** (172 MB).
9. Claude **detectó un bug en la propia skill** y lo arregló antes del render.
10. Ejemplo de fontanero con CTA final: "si no desaparece, llama a un profesional". El autor nota un defecto visual ("**no deberían verse los tubos cortándose**").
11. Extras:
    - Funciona con **noticias de última hora** (una línea o una URL): captan búsquedas del momento.
    - Si le das contexto de tu negocio, te propone ideas.
    - Control remoto desde el móvil (límite de 30 MB por archivo): guardar la salida en una carpeta sincronizada con Google Drive.
    - Para cambiar la estética: buscar referencias en Pinterest, Instagram o TikTok, hacer captura y pedir que la adapte.
12. Patrón de guion visible en los ejemplos: gancho que contradice lo que harías ("si tu coche patina en hielo, lo primero que harás es lo peor: frenar"), **cita de una fuente con autoridad** (club automovilístico, DGT, CDC, OMS), mecanismo paso a paso, solución práctica y cierre.

## 6. [Fiz10] — 9 pasos para recrear el estilo 2D-en-3D (portugués)

1. Qué hace funcionar el estilo: **historias reales y absurdas** de ~1 min, personaje 2D en escenario 3D con contorno negro. Las copias con IA fallan porque **solo copian el personaje** y olvidan la cámara que se acerca, las sombras, la iluminación y el color por escena, así que "**parece una presentación de diapositivas**".
2. Unas **20 referencias** de máxima calidad. Error típico: pedir "analiza el estilo", porque Claude salta cuadros (un short de 30 s tiene 900 cuadros) y genera movimientos "duros y genéricos". El prompt debe **extraer y analizar los cuadros**: iluminación, sombras, cámara, efectos y cortes (20 vídeos de 1 min ≈ 36 000 cuadros).
3. **Convertir lo observado en números** con 3 herramientas: (a) **60 cuadros en una sola imagen** para comparar el movimiento, (b) medición del movimiento de cámara (acerca, aleja, corte), (c) análisis de color (brillo, contraste, saturación). "La cámara se mueve despacio" es vago. Lo útil es algo como "el zoom empieza en el cerdo, va lento, pasa a los soldados y termina en el campo".
4. **Guion:** transcribir las 20 referencias (cuidado con el **doblaje automático de YouTube**: verifica el idioma original). Patrón: resumen absurdo ("una guerra empezó por un cerdo") → año y lugar (isla de San Juan, 1859) → contexto → el problema escala → **giro, casi siempre con "¿Y si…?"** → cierre ("el único muerto de esa guerra fue el cerdo"). **86 palabras** en total. Narración rápida y casi sin pausas.
5. **Visual:** personajes planos iluminados de verdad (sombra en el suelo por el sol), mundo 3D con contorno negro, luz cálida.
6. **Convertir todo en una skill** (una carpeta de prompts que Claude consulta cada vez) para no reenseñar.
7. Usar la skill: "quiero crear un vídeo" → pregunta qué historia → entrega guion y **plan visual** → crea el vídeo **sin audio** (30 s). Con plan Pro (~100 BRL) salen **10-15 vídeos** una vez construida la skill. Recrear desde cero o a partir de capturas consume muchísimo.
8. **Voz:** gratis con **Voicebox** (local, clonación de tu voz grabando una muestra; presets en Hugging Face; modelo pesado) o de pago con ElevenLabs (también por conector en Claude → Configuración → Conectores).
9. **Madurar la skill:** "crea **3 vídeos más** así" para corregir poco a poco y después **/skill-creator: "crea una skill con todo este proceso"**.

## 7. [Gratis-Stickman] — shorts de stickman con plan gratuito (portugués; generativo, no código)

1. Claude (plan gratis) + una skill subida como plugin, o simplemente arrastrada al chat.
2. **Prompt:** tema + **duración** (45 s "es lo normal en shorts virales"; también 60, 90 o 120 s) + **público objetivo**.
3. Claude devuelve el **plan: escenas + narración** → **leerlo y aprobarlo** ("aprobado").
4. Prompts de imágenes de referencia. **Primero una "style key"** que fija el estilo y después todas las demás imágenes usándola como referencia. Se generan en Google Flow (Nano Banana 2 Lite, verticales, 1 imagen por prompt, 12 imágenes).
5. Clips de vídeo de 10 s con las referencias como "ingredientes" (modelo "Omini 1.1 Flash", 360p de prueba, 720p recomendado). Después de cada clip, Claude te pide revisar: **sin voz, estilo correcto, sin texto**. Luego pides todos los prompts restantes de golpe.
6. El último clip se recorta a 5 s para cuadrar **exactamente 45 s**.
7. **Narración en un solo bloque, sin marcas de tiempo**, para pegar en ElevenLabs.
8. Montaje manual en un editor (música y subtítulos opcionales).
9. El guion de ejemplo (Craso y sus "bomberos") cierra con una pregunta retórica y un giro moral.

## 8. [Replica] — dos tipos de canal y su coste

- **Tipo A (Day One Films):** cortos 2D de 2 a 4 min con **una sola lección** (disciplina, dopamina, soledad, compararte con otros), personaje casi sin cara, luz nocturna, música lenta y voz grave. Funciona porque la gente se ve reflejada: lo ve entero, lo guarda y lo comparte. Proceso: lección → guion con **gancho de una frase** → personaje y escenas en código → cámara → subtítulos → voz ElevenLabs → Claude ensambla.
- **Tipo B (Ifology):** 3D a partir de una pregunta imposible ("¿Y si pudieras detener el tiempo?"), **10 a 25 min** (suma horas de reproducción). Más difícil: "una prueba de segundos sale en una tarde, uno de 20 min es mucho más trabajo". **Empieza por 2D.**
- **Por qué código y no generador:** los generadores cobran por clip y **el personaje cambia entre escenas**. Claude escribe el programa que dibuja cada cuadro, así que el personaje sale siempre igual, cualquier detalle se cambia sin empezar de cero y el render local no cuesta extra.
- **"Automatizar"** no es apretar un botón y que salgan 100 vídeos. Es fijar una vez el estilo (personaje, colores, ritmo, forma de contar) como instrucciones y que cada vídeo siga esas reglas. Tú eliges las ideas y revisas.
- Coste: Claude Pro 20 USD + ElevenLabs con licencia comercial desde 6 USD = **menos de 30 USD/mes**.

## 9. [6Canales] — experimento real de 6 canales con Claude + Higgsfield

Flujo patrocinado: Claude escribe y divide en escenas, y Higgsfield (más de 35 modelos vía conector MCP) pone voz e imágenes. Prompt: "abre Content Factory, estilo X, idea '¿y si lloviera todos los días en todo el mundo?', 30 s, **12 episodios**". Se usa siempre el mismo estilo para el canal. Ejemplo de serie con días (día 1, 7, 30, 100) y cliffhanger "y el día 100 pasa algo que nadie esperaba" → parte 2. Subida: vertical y de menos de 3 min se clasifica automáticamente como Short. **Marcó "contenido alterado o sintético"**, porque según YouTube la etiqueta por sí sola no quita alcance ni monetización. Los resultados y la economía están en plataformas-y-monetizacion.md.

## 10. [Nichos-Pagan] y [Nichos-Desmonetizan]

Son estrategia de nicho, no proceso de producción (ver plataformas-y-monetizacion.md). Proceso que recomiendan: **analizar los formatos ganadores de canales recientes y replicar el patrón, no copiar el vídeo**. Puntuar cada nicho por velocidad, competencia, RPM y riesgo.

## 11. Cortos de herramientas: [DeCeroAReel], [5Herramientas], [Blender3], [DUO]

- **[DeCeroAReel]**, cadena gratuita en orden: **yt-dlp** (bajar reels que funcionan para estudiar cada plano) → **faster-whisper** (voz a texto con tiempo por palabra) → **ComfyUI** (imágenes y fondos locales) → "Explain Roo" (Claude Code le pasa el guion y anima las escenas; no identificado) → **FFmpeg** (une todo). Lo único que paga: Claude Code y la voz.
- **[5Herramientas]**: HyperFrames (HeyGen, open source, vídeo animado con código a partir de lenguaje natural), "Bril LLMAPI" (router a modelos gratis de más de 30 proveedores con failover; no identificado con certeza), **Apify** (75 vídeos y 1266 comentarios de la competencia por menos de 2 USD), Blender MCP, find-skills (de Vercel).
- **[Blender3]**: Blender MCP ("manos": coloca piezas y mira el resultado), Blender Skills ("oficio": luz y materiales) y Poly Haven (~2400 assets gratis sin atribución).
- **[DUO]**: anuncio animado tipo Duolingo de 20 s ("5 minutos al día…"), sin proceso. Solo sirve como ejemplo de **guion publicitario de frases cortas en ritmo ternario**.

---

# Flujo recomendado consolidado para nuestro agente

Principios transversales:
- **Medir, no opinar** [Medir-3D][Fiz10].
- **Preview antes del render completo** [2D-QuéPasaría][Explainers-Oficios].
- **No creer el "ya quedó"** [Medir-3D].
- **Un estilo fijado como reglas versionadas** [Replica][Fiz10].
- **Un proyecto por tipo de motor** [Clonar-Estilo].
- **Historia propia en cada vídeo** [Replica][6Canales].

### Fase 0. Setup (una vez)
- Verificar dependencias (Node, Remotion, FFmpeg, Python, faster-whisper, edge-tts) e instalar solo con permiso explícito [2D-QuéPasaría][2.5D].
- Render de prueba corto para validar la instalación [2.5D].
- Estilo base guardado en `brands/<marca>/style.json` (paleta, tipografía, personaje, ritmo de cámara, estilo de subtítulos). Nada de estilo hardcodeado.

### Fase 1. Brief: CHECKPOINT 1 (preguntas al inicio)
Preguntar de una vez (todas tienen una opción recomendada por defecto) [2D-QuéPasaría][Gratis-Stickman][Explainers-Oficios]:
1. Tema o "dame ideas" (si son ideas: ~30 en 3 grupos de ángulo) [2D-QuéPasaría].
2. Formato: 9:16 (Shorts/Reels/TikTok) o 16:9 (YouTube largo).
3. Duración objetivo (Short 30-60 s, 45 s por defecto; largo 3/6/9 min).
4. Público objetivo (país e idioma: afecta al RPM) [6Canales].
5. Estructura (paradoja, "¿qué pasaría si…?", explicativo, a favor/en contra, lista, historia).
6. Marca o perfil (paleta, CTA, firma del creador).
7. Música y SFX sí/no. Calidad (1080p por defecto).
8. Modo: guiado (con checkpoints) o automático.

### Fase 2. Investigación y guion
- **Verificar los datos antes de escribir** y citar una fuente con autoridad en el guion cuando aplique [Medir-3D][Explainers-Oficios][2D-QuéPasaría].
- Proponer **3 ganchos en segunda persona** y esperar elección [Explainers-Oficios].
- Guion con las reglas de guiones-formulas.md: bloque único, frases cortas, números en letras, ritmo de palabras/s según el formato.
- Salida: `guion.md` + `guion_tts.txt` (texto limpio, sin marcas de tiempo) [Gratis-Stickman][2D-QuéPasaría].
- **CHECKPOINT 2: aprobación del guion** antes de generar la voz (la voz cuesta tiempo o créditos) [Explainers-Oficios].

### Fase 3. Storyboard: CHECKPOINT 3
- `storyboard.json`: tomas (el vídeo de 3 min tuvo 85 tomas [2D-QuéPasaría]), cada una con texto, duración estimada, personajes, acción, cámara (siempre en movimiento), iconos o diagramas, posición segura del subtítulo y transición (preferir viaje de cámara a corte [Medir-3D]).
- Claude **revisa su propio storyboard** antes de mostrarlo [2.5D]. Los entregables los aprueba el usuario [Clonar-Estilo][Gratis-Stickman].
- Evitar recuadros y paneles tipo diapositiva [Medir-3D][Fiz10].

### Fase 4. Muestras de estilo: CHECKPOINT 4 (solo en vídeos nuevos o con marca nueva)
- Renderizar **fotogramas fijos de escenas reales del guion en 3 a 5 variantes de estilo** y elegir viendo el propio vídeo [2D-QuéPasaría].
- Una vez elegido, se convierte en "style key" que fija todo el vídeo [Gratis-Stickman].

### Fase 5. Voz
- edge-tts (gratis) ahora; voz clonada más adelante [Clonar-Estilo][Fiz10].
- Una sola toma por defecto (las variantes cuestan) [Explainers-Oficios].
- faster-whisper para obtener los **timestamps por palabra**. Pasar también el guion como texto de referencia para alinear [2D-QuéPasaría][DeCeroAReel].
- QA de voz: comparar la transcripción con el guion (números mal leídos, palabras omitidas) y detectar silencios largos y clics al inicio [2.5D].

### Fase 6. Animación por grupos de tomas con autorrevisión
- Construir en bloques. Después de cada bloque, **extraer fotogramas y revisarlos** (tamaño de los elementos, solapes, legibilidad) [2D-QuéPasaría][Medir-3D].
- Aplicar las reglas de movimiento medidas: % de cuadros con cámara en movimiento ≥ objetivo del estilo, easing en todo, movimientos de más de 2 s, acercamiento lento en pausas [Medir-3D].

### Fase 7. Preview: CHECKPOINT 5
- **Preview de ~30 s** (o el vídeo completo a baja resolución) con voz, música y SFX [2D-QuéPasaría][Explainers-Oficios].
- Feedback en lenguaje natural → correcciones → aprobación → solo entonces el render final.

### Fase 8. Render final + QA automático
- 1080p (30 o 60 fps).
- Pasar qa-checklist.md: hojas de contacto, medición de cámara y luz, solapes de subtítulos, audio, duración. **El agente no puede declarar "terminado" sin el informe de QA con números** [Medir-3D].

### Fase 9. Paquete de publicación (manual)
- MP4 + **3 títulos con emociones distintas** + **3 miniaturas con el personaje del vídeo** y un texto corto de 2 a 4 palabras + descripción con capítulos (si es largo) + hashtags + etiquetas dentro del límite + recomendación de cuál usar + recordatorio de la casilla de contenido sintético si aplica [2D-QuéPasaría][6Canales][Replica].

### Fase 10. Aprendizaje
- Tras cada vídeo: anotar las correcciones del usuario en las reglas del estilo o la marca ("madurar la skill" haciendo 3 vídeos y corrigiendo) [Fiz10].
- Guardar métricas de QA para comparar entre versiones [Medir-3D].
