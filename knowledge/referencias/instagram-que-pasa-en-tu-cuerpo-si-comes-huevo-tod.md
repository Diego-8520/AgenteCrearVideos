# Referencia Instagram: `que-pasa-en-tu-cuerpo-si-comes-huevo-todos-los-dias-huevo-co` — "¿Qué pasa en tu cuerpo si comes huevo todos los días?"

> Referencia visual y de estructura. No copiar contenido. Misma familia/creador que `instagram-morder-un-apio-es-casi-como-morder-un-va.md` y `instagram-por-que-las-papas-fritas-nunca-te-llenan.md`.

## 1. Datos
- Duración: 57,4 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 11 (11,5/min) · toma media 4,77 s · mediana 4,82 s · mín 1,47 s · máx 8,9 s.
- Cámara en movimiento: 24,5 % (13 tramos, media 1,08 s; zoom-in 13 %, zoom-out 8,4 %, pan 7 %; zoom 1,64 %/s). Movimientos puntuales: zoom-in al huevo (3–4,5 s), pan entre platos (31–36 s), pan del plato al plato vecino (52 s), zoom-out final de la sartén.
- Voz: 179 palabras · 3,19 palabras/s · voz en el 82 % · 10 pausas >0,5 s · arranca en 0,0 s (frame 0 negro).
- Luz: brillo 0,33, contraste 0,22, saturación 0,48, cálido (r−b 0,17). Paleta: #201212, #442a23, #74482f, #a87750, #cea879, #e9e1d8.

## 2. Guion
- Fórmula: **"¿Qué pasa si…todos los días?" → mito antiguo ("nos dijeron que tapaba las arterias") → "es verdad que… pero" (dato + mecanismo con metáfora: hígado = grifo que se cierra) → beneficios con cifras → estudio → "pero el villano está al lado" (tocino, salchicha, fritura) → excepción (diabetes, "que lo diga tu médico") → conclusión-reencuadre → CTA envíaselo**.
- Gancho literal (0–5,4 s): "¿Qué pasa si comes huevo todos los días? Durante años nos dijeron que su yema te tapaba las arterias." Engancha con hábito diario + mito que todos conocen.
- Bloques: 0–5 sartén que se llena de huevos (caen y se fríen), zoom a la yema; 5–6,4 arteria con placas amarillas que la estrechan; 6,4–11 huevo que se rompe en bol + contador "19 → 186 mg de colesterol"; 11–20 vaso sanguíneo + hígado que produce colesterol (brillo) y gotas que entran desde fuera; 20–23 grifo que se cierra sobre un vaso que no rebalsa; 23–31 yema brillante → "6 g de proteína" → cerebro (colina) → ojo (luteína); 31–37 dos platos "con huevo" / "con pan", luego el almuerzo (menos comida en el plato de huevo) "mismas calorías en el desayuno"; 37–43 huevo frito al que se le suman tocino, salchichas, papas que brillan en rojo; 43–48 cartón de huevos + glucómetro + estetoscopio; 48–54 plato con mantel de cuadros → pan al plato vecino (tocino/salchicha/papas); 54–57 CTA sobre la sartén (bucle con el inicio).
- Giro: "el huevo de cada día no era el villano. Casi siempre estaba en el plato de al lado."
- Remate: ídem (pan de cámara al plato de al lado ilustra la frase).
- CTA: "Envíaselo a ese amigo que todavía bota la yema."

## 3. Estilo visual
- Familia: **ilustración vectorial 2.5D con degradados y glow** (misma que apio/papas).
- Trazo: sin contorno negro; volumen por degradado y brillos; órganos semirrealistas.
- Paleta: cálida marrón-cobre (madera, ladrillo, sartén), yema naranja brillante, rojo sangre para vasos, azul frío para la sartén (rim light azul).
- Fondos: mesa de madera con vetas vistas desde arriba, pared de ladrillo con encimera, fondo oscuro morado con bokeh para "lo de dentro", interior de arteria.
- Luz: foco cenital, glow en yema/partículas, viñeta fuerte.
- Textura: vetas, ruido suave.

## 4. Personajes
- No hay personajes. Protagonistas = huevo/yema y órganos (arteria, hígado, cerebro, ojo).

## 5. Texto y subtítulos
- Mismo sistema que apio/papas: subtítulo en **~0,18–0,20 del alto**, sans pequeña; palabras dichas en gris, **activa blanca bold**; caja azul "selección de editor" en la palabra clave ("días?", "arterias.", "186", "hígado.", "grifo", "dentro", "almuerzo", "tocino,", "diabetes,", "villano:", "yema.").
- Rótulos: pill oscuro con cifra grande dorada/blanca y sublabel ("186 mg de colesterol", "6 g de proteína"); chips "con huevo" / "con pan"; banda "mismas calorías en el desayuno".
- Marca de agua: no visible.

## 6. Cámara y montaje
- Tomas de ~5 s; dentro, cambios cada 0,5–1 s (objetos que caen, contadores, brillos).
- Movimientos: zoom-in fuerte a la yema (hook), pan lateral entre platos para comparar, pan al plato vecino para el remate, zoom-out final.
- Transiciones: cortes secos; plano final = plano inicial (bucle).

## 7. Audio
- Voz femenina, español latino neutro, 3,19 p/s, 10 pausas (más pausada que apio/papas). TTS o locución: no confirmable.
- Música/efectos: no verificable.

## 8. Reproducible en el motor
- Sartén que se llena de huevos → falta partículas/objetos que caen y se apilan.
- Arteria con placa → falta template `body`/macro órgano.
- 186 mg → `stat` (`from: 19`, `value: 186`, `suffix: " mg"`, `label: "de colesterol"`).
- Hígado produce / grifo se cierra → `diagram` (nodos: plato → sangre ← hígado) o `icon` (`droplets`) con metáfora; falta animación de líquido.
- 6 g proteína → cerebro → ojo → `list` con íconos (`brain`, `eye`) y `at`, o 3 `icon` seguidos.
- Con huevo vs con pan → `versus` (`left`/`right`, `winner: left`).
- El villano al lado → `icon` + `camera.move: pan-right` al plato vecino.
- Diabetes / médico → `icon` (`stethoscope`) + `kinetic`.
- CTA → `cta`.
- Poses: no aplica.
- Falta en el motor: (1) ilustraciones de objetos con degradado y glow; (2) partículas físicas (caer, apilar, verterse); (3) macro-escenas de órganos; (4) pan entre dos composiciones del mismo set (comparación espacial); (5) caja de énfasis "selección"; (6) pill de cifra con sublabel.

## 9. Copiar / Evitar
- Copiar: estructura "mito → es verdad que… pero… → el villano está al lado" (reencuadre del culpable).
- Copiar: una metáfora doméstica para el mecanismo (hígado = grifo que se cierra para que el vaso no rebalse).
- Copiar: el remate se ilustra con un **movimiento de cámara literal** (pan al "plato de al lado").
- Copiar: excepción responsable ("si tienes diabetes… que lo diga tu médico") antes del cierre.
- Evitar: frame 0 negro; el primer objeto debe estar ya en pantalla.
