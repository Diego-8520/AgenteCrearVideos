# Checklist de QA

Cada problema que advierten los tutoriales viene con su fuente y con cómo detectarlo. Principio rector: **"No le preguntes a Claude qué opina, pídele que mida"** y **"Claude te va a decir que ya quedó: no le creas a la primera"** [Medir-3D]. El agente **no puede declarar terminado** un vídeo sin `qa_report.json` con números y las hojas de contacto revisadas.

Herramientas: FFmpeg (extracción de frames, `tile`, `silencedetect`, `ebur128`/`astats`), Python + OpenCV/NumPy, faster-whisper y los metadatos de Remotion (bounding boxes desde `storyboard.json`).

## 0. Material base que genera el QA

- [ ] **Hojas de contacto**: 1 imagen por cada 2 s de vídeo con 60-70 frames en mosaico. FFmpeg: `fps=30,tile=10x7` sobre segmentos de 2 s [Medir-3D][Fiz10]. Además, una hoja global con 1 frame por segundo.
- [ ] **Frames clave**: el primero y el último de cada toma, y el frame del medio. Claude los mira (lectura de imagen) **todos**, no una muestra [Medir-3D][Fiz10].
- [ ] Revisión por **grupos de tomas** durante la construcción, no solo al final [2D-QuéPasaría].

## 1. Movimiento y cámara

- [ ] **Look de diapositivas / cámara quieta.** Copiar el personaje sin cámara, luz ni sombra "parece un pase de diapositivas" [Fiz10]. *Detectar:* correlación de fase (`cv2.phaseCorrelate`) entre frames consecutivos más la diferencia de escala. **% de frames con cámara en movimiento ≥ umbral del estilo** (referencias: 93 %; v1 fallida: 75 %; v3 aceptable: 83 %; otra medición: 65 %) [Medir-3D]. Umbral por defecto para nosotros: ≥ 80 % en shorts.
- [ ] **Movimientos cortos o bruscos.** *Detectar:* duración de los tramos continuos de movimiento ≥ 2 s; perfil de velocidad con easing (sin saltos de velocidad: derivada acotada) [Medir-3D].
- [ ] **Sin acercamiento en las pausas.** *Detectar:* en los tramos sin acción, un zoom lento (escala creciente) presente [Medir-3D].
- [ ] **Demasiados cortes.** El estilo de referencia tenía ≤ 1 corte en 12 de 20 shorts; prefiere viajar con la cámara [Medir-3D]. *Detectar:* cortes = picos de diferencia de histograma o correlación de fase sin pico. Comparar con el objetivo del estilo.
- [ ] **Movimientos "duros y genéricos"** por analizar solo unos pocos frames de la referencia [Fiz10]. *Detectar:* las reglas de movimiento del estilo deben venir de mediciones (números), no de descripciones.

## 2. Composición y legibilidad

- [ ] **Subtítulos que tapan personajes** [2.5D][Medir-3D] ("que las cifras no tapen a nadie"). *Detectar:* intersección de la bbox del subtítulo con las bboxes de personajes y elementos clave (desde el layout de Remotion). Solape = 0 px. Si no hay bboxes, usar una máscara de diferencia con el frame sin subtítulos.
- [ ] **Subtítulos poco visibles** → **fondo detrás del texto** [2.5D]. *Detectar:* contraste WCAG entre el texto y el fondo efectivo ≥ 4.5:1. Tamaño mínimo: ~4,5 % de la altura en 9:16. Respetar las zonas seguras de la interfaz de Shorts, Reels y TikTok (márgenes inferior y derecho).
- [ ] **Subtítulos que no coinciden con el estilo** (fuente, espaciado, animación) [Clonar-Estilo]. *Detectar:* comparar con el `style.json` de la marca (fuente, tamaño y tracking renderizados).
- [ ] **Recuadros o paneles tipo "presentación de escuela"** encima de la escena [Medir-3D]. *Detectar:* buscar rectángulos opacos grandes (contornos rectangulares con más del ~15 % del área) que no estén en el storyboard. Regla: cifras y etiquetas discretas, integradas.
- [ ] **Elemento importante demasiado pequeño o solo** ("la estrella quedó muy pequeña") [2D-QuéPasaría]. *Detectar:* área de la bbox del sujeto principal ≥ umbral (p. ej. 3 % del frame) y no aislado en una esquina.
- [ ] **Plano ilegible o "puro ruido"** (cenital a 570 m) [Medir-3D]. *Detectar:* densidad de bordes y entropía muy altas sin un sujeto dominante. Exigir un punto focal (desenfoque del fondo y contraste del sujeto).
- [ ] **Planos demasiado cerrados con varios personajes** [2.5D]. *Detectar:* si hay 2 o más personajes en la toma, todos deben estar dentro del encuadre con margen (bbox completa visible).
- [ ] **Escenario que no cambia cuando la historia cambia de lugar** [2.5D]. *Detectar:* cada cambio de ubicación del storyboard debe producir un cambio de fondo medible (diferencia de histograma del fondo).
- [ ] **Objetos rotos o incoherentes** ("no deberían verse los tubos cortándose") [Explainers-Oficios]. *Detectar:* revisión visual de las hojas de contacto. En SVG, validar que los paths conectados compartan extremos.
- [ ] **Texto donde no debe haberlo** (texto espurio en la escena) [Gratis-Stickman]. *Detectar:* OCR opcional (Tesseract) frente al texto esperado del storyboard.

## 3. Luz, color y estilo
- [ ] **Contraste de color** (`knowledge/color.md`): cada cuadro se lee en escala de grises, un solo foco saturado que coincide con la voz, personaje separado del fondo, color que cambia entre tramos; avisos de `lint_color` resueltos o justificados.
- [ ] **Saturación de marca** (Diego, 2026-12-06): el acento cubre fondos, placas y color script a la vez; monocromía que vuelve todo igual. *Detectar:* lint (acento > 70 % de placas, `grade` todo `signal`, `tint` de acento > 40 %, `marca-neon` > 60 %) + juez `equilibrio_marca` < 3. Regla: `knowledge/marca-firma.md`.
- [ ] **Placas idénticas / etiqueta inclinada de muletilla / palabra centrada repetida.** *Detectar:* lint (molde > 50 %, sin `role`, > 2 sellos −8°, dos escenas seguidas de palabra centrada).
- [ ] **Poses frontales repetidas y vistas estáticas.** *Detectar:* lint (> 50 % `facing: front`, misma pose 3 escenas seguidas, sin picado/contrapicado) + juez `variedad_interna`.
- [ ] **Exterior que parece interior** (sin cielo, aire ni plano abierto). *Detectar:* lint (exterior solo en planos cerrados, `dim` > 0,35) + hoja de escenas.

- [ ] **Demasiado claro o "día de campo"** frente a la referencia o el tono [Medir-3D]. *Detectar:* luminancia media, desviación (contraste) y saturación por toma. Comparar con el objetivo del estilo o con la emoción de la toma.
- [ ] **La luz no sigue a la historia** (cálida en el planteamiento, fría en la explicación) [Medir-3D]. *Detectar:* temperatura de color media por sección frente a la indicada en el storyboard.
- [ ] **Deriva de estilo o personaje inconsistente entre escenas** [Replica][Gratis-Stickman] (la "style key" fija el estilo). *Detectar:* el personaje sale de un único componente parametrizado. Comparar la paleta de cada frame (k-means de 5 colores) con la paleta de la marca: distancia ΔE máxima. Hash perceptual del personaje entre tomas.
- [ ] **Falta de sombras o de integración del personaje** [Fiz10][Medir-3D]. *Detectar:* comprobar en el código y en el frame que existe la sombra o elipse bajo cada personaje en el suelo.
- [ ] **Mezclar motores o estilos en un proyecto** (2D, 3D y 2.5D juntos = feo) [Clonar-Estilo]. *Detectar:* un proyecto = un estilo declarado. Lint de imports (sin Three.js en proyectos 2D).
- [ ] **"No es un clon" / no se parece a la referencia elegida** [Clonar-Estilo][Medir-3D]. *Detectar:* las mismas métricas (movimiento %, luz, cortes, ritmo de palabras) para la referencia y para nuestra versión, en una tabla comparativa.

## 4. Audio y voz

- [ ] **Chirrido o clic al inicio** [2.5D]. *Detectar:* `astats` y un detector de transitorios en los primeros 500 ms. Pico súbito por encima de −6 dBFS o de 20 dB sobre el RMS local = fallo. Aplicar un fade-in de 10-20 ms.
- [ ] **Silencios largos** (el estilo viral tiene casi cero) [Medir-3D][Fiz10]. *Detectar:* `silencedetect=n=-40dB:d=0.4`. Ningún silencio interno de más de 0,4 s en shorts (salvo pausas dramáticas marcadas en el storyboard).
- [ ] **El TTS lee mal números o siglas** [2D-QuéPasaría]. *Detectar:* transcribir con faster-whisper y calcular el WER frente a `guion_tts.txt`. Revisar cada token numérico. WER objetivo < 5 %.
- [ ] **Desincronización entre animación y palabras** [2D-QuéPasaría][Clonar-Estilo]. *Detectar:* los eventos del storyboard están anclados a los timestamps de palabra de faster-whisper. Desfase entre el inicio de una palabra clave y su aparición visual ≤ 100 ms.
- [ ] **Ritmo fuera de objetivo** (~4 palabras/s en el estilo viral; 86 palabras en ~30 s) [Medir-3D][Fiz10]. *Detectar:* palabras / duración de la voz, por sección.
- [ ] **Volumen y mezcla**: la música no debe tapar la voz. *Detectar:* `ebur128`: voz ~−16 LUFS integrados para redes; música −18 a −24 dB por debajo de la voz (con ducking). (Umbral propio, no de los tutoriales.)
- [ ] **Pista de audio equivocada al analizar referencias** (doblaje automático de YouTube en otro idioma) [Medir-3D][Fiz10]. *Detectar:* yt-dlp listando los formatos con idioma. Detectar el idioma con faster-whisper antes de analizar.
- [ ] **Tomas de voz duplicadas** (gasto de créditos) [Explainers-Oficios]. *Detectar:* generar 1 toma por defecto.

## 5. Guion y contenido

- [ ] **Gancho vago o que no se entiende** [Clonar-Estilo]. *Detectar:* el gancho cabe en una frase de 12 palabras o menos, en 2.ª persona o como paradoja. Se entregan 3 opciones y una la elige el usuario [Explainers-Oficios].
- [ ] **Intro o preámbulo antes del gancho** [Medir-3D]. *Detectar:* la primera frase del guion ya es el gancho (sin saludos ni "en este vídeo…").
- [ ] **Datos inventados** [2D-QuéPasaría][Medir-3D]. *Detectar:* cada cifra del guion tiene una entrada en `fuentes.md`. Las discrepancias entre fuentes se declaran.
- [ ] **Falta de "apuesta" o de conflicto** (la v1 "demasiado bonita") [Medir-3D]. *Detectar:* el storyboard marca el punto de escalada y el giro.
- [ ] **Temas o personajes prohibidos** (profesión sensible, política, armas…) [Nichos-Desmonetizan][6Canales]. *Detectar:* filtro de palabras y temas en el brief y en el guion.

- [ ] **Pre-render PASS/FAIL** (paquete de viralidad). *Detectar:* `lint_guion.py` (corre dentro del lint): sin saludo ni despedida, gancho de una frase ≤ 12 palabras, 2.ª persona en los primeros 5 s, sin clichés de apertura, un solo CTA; texto del gancho en pantalla 3-8 palabras. Juzgable (en `guion.md` y la rúbrica, criterio 8): idea obvia prohibida, idea ganadora ≥ 5/8, gate de 3 preguntas, duración = la versión más corta que entrega la idea.
- [ ] **Se entiende sin sonido.** *Detectar:* cada bloque tiene apoyo visual que ilustra literalmente lo narrado + subtítulos sincronizados (juez visual y hojas de contacto).

## 6. Proceso y honestidad del agente

- [ ] **Claude dice "ya quedó" y no es verdad** [Medir-3D]. *Detectar:* bloqueo duro: "terminado" solo con `qa_report.json` en verde y las hojas de contacto mostradas o resumidas.
- [ ] **Saltarse pasos del workflow** (por ejemplo, el guion) [Clonar-Estilo] ("vamos a ver si pasa por el workflow"). *Detectar:* checklist de artefactos: guion, storyboard, voz, timestamps, preview y final tienen que existir en la carpeta del proyecto.
- [ ] **Cuadros defectuosos en el render** (el agente "se autorrepara") [Clonar-Estilo]. *Detectar:* frames negros o congelados: `blackdetect` y `freezedetect` de FFmpeg. Frames con NaN o vacíos.
- [ ] **Bugs en la propia skill o plantilla** detectados durante el render [Explainers-Oficios]. *Detectar:* los errores del render se registran y se corrigen en la plantilla, no solo en el vídeo.
- [ ] **Render completo sin preview aprobada** [2D-QuéPasaría][Explainers-Oficios]. *Detectar:* flag `preview_aprobada=true` antes del render final.
- [ ] **Instalar dependencias sin permiso** [2D-QuéPasaría]. *Detectar:* pedir confirmación explícita.
- [ ] **Credenciales visibles** (API keys en pantalla o en logs) [Explainers-Oficios]. *Detectar:* nunca escribir keys en archivos del proyecto ni en metadatos. Usar variables de entorno.

## 7. Especificaciones de salida

- [ ] Resolución y relación de aspecto correctas (1080×1920 en 9:16 o 1920×1080 en 16:9; 1080p recomendado) [2D-QuéPasaría]. *Detectar:* `ffprobe`.
- [ ] fps declarado (30 o 60) [Explainers-Oficios][Medir-3D]. *Detectar:* `ffprobe`.
- [ ] **Duración exacta del objetivo** (p. ej. 45 s; recortar el último clip si sobra) [Gratis-Stickman]. Short de menos de 3 min para que YouTube lo clasifique como Short [6Canales]. *Detectar:* `ffprobe` frente a la duración del brief, con una tolerancia de ±2 s.
- [ ] Tamaño de archivo razonable (el final de ejemplo pesaba 172 MB; el control remoto limita a 30 MB) [Explainers-Oficios]. *Detectar:* generar también una versión ligera de preview.
- [ ] Códec H.264 + AAC, `yuv420p`, `+faststart` (compatibilidad con las plataformas; criterio propio).

## 8. Metadatos y miniatura

- [ ] 3 títulos con emociones distintas (curiosidad, dolor, reto) [2D-QuéPasaría].
- [ ] 3 miniaturas **con el mismo personaje del vídeo** y un texto corto [2D-QuéPasaría]. *Detectar:* el texto de la miniatura ocupa 4 palabras o menos y es legible a 160 px de ancho.
- [ ] Descripción con capítulos (si es largo), hashtags y etiquetas dentro del límite (≤ 500 caracteres en total en YouTube) [2D-QuéPasaría].
- [ ] Recordatorio de divulgación IA si hay realismo o voz clonada [Replica][6Canales].
- [ ] CTA de la marca y enlace de contacto presentes (objetivo: leads) [Explainers-Oficios][6Canales].

## 9. Antiplantilla (protección frente al "contenido no auténtico")

- [ ] **Historia única**: el tema, el gancho y la estructura no repiten los de los últimos N vídeos del registro [6Canales][Replica]. *Detectar:* similitud de embeddings o de n-gramas del guion frente a los guiones anteriores < umbral.
- [ ] **Variación visual**: los fondos, las composiciones y las transiciones no son idénticos a los del vídeo anterior. *Detectar:* hash perceptual de los frames clave frente a los de los últimos vídeos; demasiadas coincidencias = aviso.
- [ ] **Sello del creador presente**: personaje propio, paleta de la marca, muletilla o outro de la marca [6Canales].
- [ ] **Sin material de terceros** (los frames de las referencias de yt-dlp no aparecen en el render). *Detectar:* las rutas de assets del proyecto excluyen `research/`.

## Formato sugerido de `qa_report.json`

```json
{
  "camara_movimiento_pct": 86.2, "movimiento_min_s": 2.3, "cortes": 1,
  "luma_media": 0.41, "contraste": 0.22, "saturacion": 0.55,
  "solape_subtitulo_px": 0, "contraste_subtitulo": 6.1,
  "silencio_max_s": 0.31, "pico_inicio_dbfs": -18.0, "wer_tts": 0.02,
  "palabras_por_s": 3.1, "lufs": -16.2, "duracion_s": 44.8,
  "frames_negros": 0, "frames_congelados": 0,
  "similitud_ultimos_videos": 0.18,
  "estado": "ok|revisar|fallo", "notas": []
}
```
