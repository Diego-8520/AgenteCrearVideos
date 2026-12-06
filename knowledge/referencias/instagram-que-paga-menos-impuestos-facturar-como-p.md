# Referencia Instagram: `que-paga-menos-impuestos-facturar-como-persona-natural-o-cre` — "¿Qué paga menos impuestos: persona natural o SAS en el Simple?"

> Referencia visual y de estructura. No copiar contenido. No es asesoría fiscal; solo se analiza la forma.

## 1. Datos
- Duración: 48,5 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 0 (un solo plano continuo de una balanza 3D).
- Cámara en movimiento: 0,8 % medido (1 tramo). Ojo: en las hojas sí se ven **reencuadres suaves** (acercamiento a un platillo en 14–19 s y 33–39 s, vuelta al plano general en 39 s) que el detector no captó por ser lentos/sobre fondo oscuro.
- Voz: 136 palabras · 2,83 palabras/s · voz en el 88 % · 0 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,15, contraste 0,18, saturación 0,39, neutro (r−b 0,02). Paleta: #04050a, #1e1e22, #494647, #b99f68, #8a662c, #ecdba4 (dorado sobre negro).

## 2. Guion
- Fórmula: **pregunta A o B → "casi todo el mundo elige mal y te puede costar el doble" → caso concreto 1 (100 M: gana A) → "pero si facturas 200 M, se voltea" (gana B) → aclaración que rompe un mito → "La regla:" → CTA sígueme**.
- Gancho literal (0–9,5 s): "¿Qué paga menos impuestos? ¿Facturar como persona natural o crear una SAS en el régimen simple? Casi todo el mundo elige mal y el error te puede costar el doble." Engancha por dilema + miedo a equivocarse + "×2".
- Bloques: 0–9,5 balanza equilibrada con "IMPUESTOS: ?" sobre cada platillo (persona / edificio SAS) y chip rojo "×2"; 9,5–12,5 "eres abogada y facturas 100 M" (pill "ABOGADA · FACTURA AL AÑO $100 M"); 12,5–19 zoom al platillo SAS, caen monedas, chip rojo "$5.900.000"; 19–25 platillo persona, chip verde "$2.700.000" + "LA MITAD"; 25–33 "$200 M": la balanza se voltea, chips cambian de color (rojo $21.000.000 vs verde $11.800.000); 33–38 "Simple ~~con SAS~~ como persona natural ✓" (tachado); 38–46 "La regla": barra horizontal bicolor PERSONA NATURAL | SIMPLE con marcador "▲ $140 M"; 46–48,5 CTA.
- Giro: "Pero si facturas 200 millones, se voltea." (la balanza se inclina al revés).
- Remate: "La regla. Si eres profesional, tienes pocos gastos y facturas menos de unos 140 millones al año, quédate como persona natural."
- CTA: "Sígueme y aprende a manejar tu dinero."

## 3. Estilo visual
- Familia: **3D render estilizado (objeto único protagonista) + chips UI planos**.
- Trazo: sin contorno; materiales metálicos dorados brillantes, monedas apiladas.
- Paleta: fondo negro/gris carbón con suelo reflectante y degradado; oro (#b99f68/#ecdba4); chips verde menta (gana/menos) y rojo coral (pierde/más).
- Fondos: estudio negro con horizonte gris difuso.
- Luz: foco cenital cálido, reflejos especulares, viñeta.
- Textura: no visible.

## 4. Personajes
- Mini-figura 3D de persona en traje (tipo peón/llavero) sobre el platillo izquierdo, frente a un edificio dorado con "SAS". Sin expresión visible; no se mueve salvo cuando caen monedas.

## 5. Texto y subtítulos
- Subtítulo en **~0,18–0,22 del alto**, centrado, sans pequeña; palabras dichas en gris, **activa en blanco bold**, 1–5 palabras/página en 1–2 líneas; palabra clave con **caja de "selección de editor" azul con tiradores** ("impuestos:", "simple?", "SAS", "todo", "ICA.", "mitad.", "voltea.", "regla:", "profesional,", "quédate", "Sígueme", "dinero."). Igual que la familia "apio/papas/huevo".
- Rótulos: chips "IMPUESTOS: ?" en rojo contorneado; etiquetas negras/amarillas bajo platillos ("PERSONA NATURAL", "RÉGIMEN SIMPLE"); pill grande "$100 M"/"$200 M"; chips de resultado verde/rojo que intercambian color; chip "×2" rojo; texto tachado en rojo "con SAS"; barra-regla bicolor.
- Marca de agua: @handle pequeño centrado bajo la balanza (~0,77 del alto).

## 6. Cámara y montaje
- Un solo plano 3D; la narrativa avanza con **física del objeto** (la balanza se inclina, monedas que caen y se apilan) y reencuadres lentos a cada platillo.
- Cambios cada 0,5–2 s: chip nuevo, color que cambia, monedas.
- Sin transiciones.

## 7. Audio
- Voz femenina, español colombiano, tono asesor cercano ("Mira"), 2,83 p/s sin pausas. TTS o locución: no confirmable.
- Música/efectos: no verificable (probable tintineo de monedas).

## 8. Reproducible en el motor
- Balanza persona vs SAS → `versus` (`left`/`right` con `icon`: `user`, `building-2`, `winner`) — falta animación de balanza que se inclina.
- "$100 M" → `stat` (`prefix: "$"`, `value: 100`, `suffix: " M"`, `label: "factura al año"`).
- Resultados $5,9 M vs $2,7 M → `versus` con `items` numéricos o `chart` (2 barras).
- "Se voltea" con 200 M → segundo `versus` con `winner` invertido.
- Tachado "con SAS" → falta tachado animado en texto (`kinetic` no lo tiene).
- Regla con umbral $140 M → falta template `threshold` (barra bicolor con marcador).
- CTA → `cta`.
- Poses: no aplica.
- Falta en el motor: (1) template `scale` con inclinación física y monedas que se apilan; (2) chips que cambian de color según quién gana; (3) tachado de palabra; (4) barra-umbral; (5) caja de énfasis "selección"; (6) reencuadre lento a un sub-elemento del mismo plano (`camera.keys` lo permite, pero sin presets).

## 9. Copiar / Evitar
- Copiar: **un solo objeto-metáfora (balanza) durante todo el vídeo**; el giro se muestra como cambio físico (se voltea).
- Copiar: código de color fijo verde = te conviene / rojo = pagas más, y que el chip cambie de color cuando cambia el caso.
- Copiar: cierre "La regla:" con umbral numérico en barra visual — fácil de guardar.
- Copiar: gancho "casi todo el mundo elige mal" + chip "×2".
- Evitar: plano único 48 s con cámara casi fija; compensar con reencuadres de 2–4 s marcados (`camera.keys`) cada cambio de caso.
