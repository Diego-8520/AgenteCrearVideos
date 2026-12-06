# Referencia TikTok: `download-4` — "5 plataformas de hosting gratis y su letra chiquita" (@explicandobugabug)

> Referencia visual y de estructura. No copiar contenido. `download-10` es **el mismo archivo** (métricas, transcripción e imágenes idénticas, verificado byte a byte). Desde 108,4 s es la cortinilla "TikTok Lite".

## 1. Datos
- Duración: 112,4 s (≈108 s útiles) · 576×1024 vertical · 30 fps.
- Cortes: 1 (0,53/min): **un único plano continuo** de 108 s; el escenario nunca cambia, solo los elementos encima.
- Cámara en movimiento: 0,1 % (prácticamente fija). Diferencia media entre frames 0,0028.
- Voz: 250 palabras · 2,34 palabras/s · voz en el 74 % · 12 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,31, contraste 0,30, saturación 0,54, frío (r−b −0,06).
- Marca visible "AI-generated" abajo a la izquierda.

## 2. Tema y fórmula del guion
- Tema: 5 plataformas que publican tu proyecto gratis. Fórmula: **lista numerada (5) con estructura idéntica por ítem + resumen-decisión final**.
- Gancho literal (0–5,9 s): "No pagues hosting para tu proyecto pequeño. Estas cinco plataformas lo publican gratis." Engancha con orden negativa + ahorro + número concreto. Visual: etiqueta de precio "HOSTING $10/mes" colgando, que se tacha y cambia a "HOSTING GRATIS $0/mes".
- Segundo gancho (5,9–9 s): "Pero ojo, cada una tiene su letra chiquita" (lupa sobre "*con letra chiquita").
- Plantilla por ítem (≈17 s cada uno): número "0N / 05" + nombre → navegador que escribe la URL → tarjeta de plan $0/mes → 1–3 píldoras de ventajas → **"LETRA CHIQUITA"**: papel con lupa que revela la condición → etiqueta de precio "$ ?" que gira y revela el coste de pago.
- Bloques: 0–9 s gancho; 9–26 GitHub Pages; 26–43 Cloudflare; 43–58 Render; 58–76 Netlify; 76–94 Vercel; 94–105 resumen "SI CRECES, PAGAS" + árbol de decisión (¿Estático? → …; ¿Next.js personal? → …; ¿Backend? → …).
- CTA (105–108 s): "¿Y tú? ¿Dónde tienes tu proyecto? 👇" con confeti.

## 3. Estilo visual
- Familia: **flat vector "cozy" con gradiente de atardecer** + tarjetas UI claras.
- Trazo: sin contornos en el escenario; tarjetas blancas con borde violeta suave y sombra; iconos redondeados.
- Paleta: #131133 y #3a225a (cielo noche/violeta), #87446b (malva), #ee9874 (sol/naranja), #eeedf1 (tarjetas), #91a5c6 (azul grisáceo). Acentos por plataforma: violeta, naranja, rosa, cian, blanco.
- Fondo fijo: cielo degradado violeta→naranja con estrellas y nubes, sol semicircular, skyline de edificios en silueta, calle con línea discontinua abajo.
- Luz: degradado de cielo, halo suave del sol, glow tenue en el lote activo.
- Textura: ninguna (vector limpio).

## 4. Personajes
- **Mascota**: bola/blob naranja-coral con birrete de graduado, ojos de puntos/rayitas, sin boca visible; flota a la derecha a media altura, entre los edificios.
- Proporción: cuerpo circular ~1/9 del ancho.
- Expresiones: ojos que cambian (puntos, rayas de sueño "se duerme" en Render, ojos enfadados al final); sostiene la lupa en las "letras chiquitas".
- Movimiento: flotación/bote suave, se desplaza y reacciona; nunca sale del plano.
- 1 personaje por toma (siempre el mismo).
- Metáfora de progreso: 5 lotes con cartel "SE RENTA $0" (GitHub, Cloudflare, Render, Netlify, Vercel) que se convierten en **casitas de color** al terminar cada ítem; en el resumen se convierten en **edificios cuya altura es el precio** (gráfico de barras camuflado).

## 5. Texto en pantalla y subtítulos
- **No hay subtítulos de voz.** El texto es el contenido: títulos en sans redondeada blanca extra-bold en ~0,10–0,13 de la altura ("GitHub Pages", "HOSTING GRATIS" en verde menta con contorno), contador "01 / 05" encima.
- Tarjetas de UI: barra de navegador con URL que se escribe, "PLAN FREE" en chip de color, "$0/mes" grande.
- Píldoras blancas redondeadas con icono de color ("1 GB para tu sitio", "100 GB de tráfico al mes").
- "Letra chiquita": papel crema con texto rojo/marrón bold que se revela bajo la lupa.
- Etiquetas de precio colgantes (cartel de tienda) con nombre del plan y precio.
- Marca de agua TikTok + "@explicandobugabug" abajo a la derecha (~0,95); "AI-generated" abajo a la izquierda.

## 6. Cámara y montaje
- Cámara fija, un solo plano. El "corte" se sustituye por: barrido de la tarjeta (sale/entra), URL que se escribe, píldoras que entran escalonadas, lupa que barre, etiqueta que gira, casa que se colorea.
- Cambio visual cada 0,5–2 s a pesar de no haber cortes.
- Cierre: el skyline se transforma en gráfico de barras (morph de escena, sin corte).

## 7. Audio
- Voz masculina, español latino (México: "chiquita", "en línea"), tono informativo y tranquilo (2,34 p/s). La marca "AI-generated" sugiere voz y/o imagen generadas con IA (no confirmable solo con la etiqueta).
- Música/efectos: no verificables; el confeti final sugiere un efecto de celebración.

## 8. Reproducible en nuestro motor
- Etiqueta de precio que se tacha → `hook` + `stat` (BeforeAfter).
- Título "01 / 05 GitHub Pages" → `list` (IndexTag) / `title-card`.
- Navegador con URL escribiéndose → `image`/`code` (MediaFrame + MonoType).
- Píldoras de ventajas → `list`.
- Lupa sobre letra chiquita → `quote` con Spotlight/ZoomFocus.
- Edificios-barra del resumen → `chart`.
- Árbol de decisión → `diagram`.
- CTA comentario → `cta` (CommentPrompt).
- Personaje: no es stickman; mascota blob. Equivalencias: `idle` (flotar), `think` (lupa), `sleep` (cara), `angry`.
- Falta en el motor: (1) **escenario persistente** que dura todo el vídeo con elementos que se acumulan (progreso visual de la lista); (2) mascota no humana (blob con accesorio); (3) fondo de atardecer con skyline y sol (nuestro set `city` es lo más cercano); (4) prop "lupa que revela texto"; (5) etiqueta de precio colgante que gira y revela; (6) morph de skyline a gráfico de barras; (7) confeti.

## 9. Copiar / Evitar
- Copiar: **plantilla fija por ítem** (nombre → qué das gratis → letra chiquita → precio si creces) para listas largas; el espectador aprende el patrón y espera el "pero".
- Copiar: un elemento que **acumula progreso** visible (lotes que se vuelven casas) para retener hasta el último ítem.
- Copiar: cerrar con resumen-decisión ("¿Estático? → X") y pregunta a comentarios.
- Copiar: el dato-trampa con lupa ("letra chiquita") como giro recurrente en cada ítem.
- Evitar: 108 s sin cortes y 2,34 p/s es largo; la plantilla aguanta por la repetición, pero para nuestro formato usar 3 ítems o subir el ritmo.
