# Referencia Instagram: `aqohdmlzxbkijuk9…` — "Hay una droga que te hace querer abrazar a desconocidos" (serie "Club Neurona")

> Referencia visual y de estructura. No copiar contenido. Misma serie que `instagram-es-el-spray-de-frio…` y `instagram-hay-una-pastilla-legal…`.

## 1. Datos
- Duración: 47,8 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 3 (3,77/min) · toma media 11,92 s · mediana 8,28 s · mín 6,07 s · máx 25,03 s (el detector no ve los cambios de "tarjeta" porque el fondo es igual; en la práctica hay ~9 tarjetas de 4–6 s).
- Cámara en movimiento: **0 %** (cámara totalmente fija).
- Voz: 151 palabras · 3,27 palabras/s · voz en el 80 % · 2 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,17, contraste 0,16, saturación 0,67, neutro (r−b −0,02).

## 2. Guion
- Fórmula: **gancho con efecto llamativo + "precio oculto" → promesa ("te explico por qué, y lo del martes casi nadie lo sabe") → origen histórico → mecanismo con metáfora (grifo) → efectos físicos → "lo que casi nadie sabe" → resumen en antítesis → CTA compartir + seguir con próximo episodio**.
- Gancho literal (0–3 s): "Hay una droga que te hace querer abrazar a desconocidos, y tu cerebro te lo cobra el martes." Efecto positivo inesperado + coste con fecha concreta (curiosidad por "el martes").
- Bloques: 0–5 s "¿ABRAZAR A DESCONOCIDOS?" chico con corazones + calendario con "M" marcada · 5–8 s "¿POR QUÉ EL MARTES?" calendario + "?" · 8–14 s año que rueda (2015→1917→1912), matraz, sello "POR CASUALIDAD", gota de sangre "HEMORRAGIAS" · 14–24 s "TU CEREBRO": grifo "SEROTONINA" que gotea corazones y luego chorro → personajes abrazados · 24–32 s "TU CUERPO SE ACELERA": dientes apretados, termómetro 36°→41°, "URGENCIAS" · 32–39 s "LO QUE CASI NADIE SABE": grifo vacío, calendario, chico triste con nube "MARTES TRISTE" · 39–42 s pantalla dividida "ABRAZOS el sábado | BAJÓN el martes".
- Remate: "Abrazos el sábado, bajón el martes." CTA (42–48 s): "Mándaselo a quien siempre dice que no pasa nada. Y sígueme, en el próximo, el LSD." + tarjeta "CLUB NEURONA / Próximo episodio LSD" + descargo "Vídeo divulgativo. No es una recomendación de consumo."

## 3. Estilo visual
- Familia: **flat vector "neón oscuro"** (personajes de explainer tipo Kurzgesagt-lite, íconos planos, títulos con glow).
- Trazo: sin contorno en personajes (formas planas); íconos con contorno blanco grueso (matraz, termómetro, calendario); recuadro con borde rosa neón.
- Paleta: #210e2f, #37143a, #5f2450 (morados de fondo), #e25894 (rosa neón), #49cfcf (cian), #f4e4e9 (blanco rosado). Rojo para sangre/temperatura.
- Fondos: degradado morado oscuro liso con viñeta radial y halo central; cambia a tinte rojo cuando sube la temperatura.
- Luz: glow suave tras el sujeto; sin sombras. Textura: no visible.

## 4. Personajes
- Tipo: **busto flat** (de pecho para arriba): chico protagonista con sudadera azul marino, pelo castaño de pinchos; dos secundarios de busto a los lados (teal, morado). Proporción de busto, cabeza grande.
- Expresiones: sonrisa amplia/eufórica, dientes apretados, sudor, ojos cerrados triste bajo nube con lluvia.
- **Mascota narradora**: cerebro rosa con gafas cian junto al subtítulo (parpadea/guiña); protagoniza la tarjeta final.
- Por toma: 1–3. Movimiento: mínimo (balanceo, parpadeo); la acción la hacen los íconos.

## 5. Texto y subtítulos
- **Título de tarjeta arriba** (~0,08–0,13 del alto): MAYÚSCULAS, tipografía pixel/display redondeada, rosa neón o cian con glow ("¿ABRAZAR A DESCONOCIDOS?", "TU CEREBRO", "LO QUE CASI NADIE SABE"). Cambia cada 4–10 s y actúa de capítulo.
- Subtítulo en **~0,65–0,70 del alto**, frase completa (8–14 palabras, 2–3 líneas), sans bold blanco; frases clave (giro, CTA) en **cian**. A la izquierda, el ícono del cerebro (estilo "habla el narrador").
- Etiquetas: sello rosa inclinado "POR CASUALIDAD", "HEMORRAGIAS" (cian, escribe letra a letra), "SEROTONINA" sobre el grifo, "36°/39°/41°", chip "+URGENCIAS", "MARTES TRISTE".
- Descargo legal pequeño en la tarjeta final. Marca de agua: no visible.

## 6. Cámara y montaje
- Cámara fija 0 %. Montaje por **sustitución de tarjeta** (corte o fundido rápido) cada 4–10 s; dentro de cada tarjeta aparece un elemento nuevo cada 0,5–1,5 s (corazones, sello, termómetro sube, chip).
- Contador de año tipo "rodillo" (2015→1917→1912) en ~1 s.
- Pantalla dividida con barrido lateral para la antítesis final.

## 7. Audio
- Voz masculina, español de España ("mándaselo", "te explico"), 3,27 p/s, cercana. TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho con personaje + corazones → `hook` + `character` (pose `celebrate`/`talk`, cara `happy`).
- "¿POR QUÉ EL MARTES?" → `icon` (calendar) con `label`.
- Año que rueda → `stat` (`from` 2015, `value` 1912, `decimals` 0, sin separador de miles).
- Grifo de serotonina → `diagram` corto (grifo → corazones → amigos) o `icon` animado.
- Termómetro 36→41° → `stat` con `icon` thermometer y `suffix` "°".
- Antítesis "ABRAZOS sábado / BAJÓN martes" → `versus` (left/right, vertical arriba/abajo; aquí es lado a lado).
- Tarjeta final de serie + próximo episodio → `cta` (`text`, `sub` "Próximo episodio: LSD", `handle`).
- Estilo → `neon` / `midnight`.
- Falta en el motor: (1) **mascota narradora junto al subtítulo** (avatar pequeño que parpadea); (2) subtítulo de frase completa con frase-clave en color; (3) título de sección persistente arriba con glow; (4) personaje en **busto** (no cuerpo entero); (5) sello/etiqueta inclinada que "estampa"; (6) partículas que fluyen (corazones saliendo del grifo); (7) pantalla dividida lado a lado; (8) tinte de fondo que cambia con la tensión (morado → rojo); (9) descargo legal en tarjeta final.

## 9. Copiar / Evitar
- Copiar: gancho "efecto deseable + coste con fecha concreta" y promesa explícita "lo de X casi nadie lo sabe".
- Copiar: metáfora mecánica única (grifo) que se reutiliza llena → chorro → vacío para explicar el ciclo.
- Copiar: cierre en antítesis de dos palabras ("Abrazos el sábado, bajón el martes") + pantalla dividida.
- Copiar: CTA de serie: "Sígueme, en el próximo, X" con tarjeta de próximo episodio.
- Evitar: sin descargo en temas de drogas/salud; mantener siempre la línea "no es una recomendación".
