# Referencia Instagram: `por-que-las-papas-fritas-nunca-te-llenan-la-misma-papa-cocid` — "¿Por qué las papas fritas nunca te llenan?"

> Referencia visual y de estructura. No copiar contenido. Mismo creador/estilo que `instagram-morder-un-apio-es-casi-como-morder-un-va.md` y `instagram-que-pasa-en-tu-cuerpo-si-comes-huevo-tod.md`.

## 1. Datos
- Duración: 50,3 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 6 (7,15/min) · toma media 7,18 s · mediana 7,37 s · mín 2,13 s · máx 15,67 s.
- Cámara en movimiento: 33,4 % (15 tramos, media 1,12 s; zoom-in 19,3 %, zoom-out 12,3 %, pan 21,8 %; zoom 2,26 %/s, pan 0,094 alto/s). Movimientos = zoom-out para revelar la cuadrícula de estómagos y zoom-in/pan para ir a los 3 comparados.
- Voz: 149 palabras · 3,04 palabras/s · voz en el 81 % · 4 pausas >0,5 s · arranca en 0,0 s (primer frame negro 0–0,4 s).
- Luz: brillo 0,33, contraste 0,20, saturación 0,41, cálido (r−b 0,08). Paleta: #1a1d20, #454e54, #674121, #83767d, #d49841, #dbc8ad.

## 2. Guion
- Fórmula: **pregunta paradójica → estudio con número ("38 comidas, mismas calorías") → "¿qué le pasa en la freidora?" (mecanismo) → comparación visual a igualdad de calorías → dato extra del estudio → conclusión "no es culpa de X, es Y" → CTA "envíaselo a ese amigo que…"**.
- Gancho literal (0–4,9 s): "¿Por qué las papas fritas nunca te llenan? Si la misma papa, cocida, es de lo que más llena." Engancha con una paradoja sobre algo cotidiano.
- Bloques: 0–6,5 estómago transparente que se llena de papas fritas y luego de papa cocida; 6,5–15,7 zoom-out a una cuadrícula de 38 estómagos ("240 kcal cada una"), resaltado de pan / papas fritas / papa cocida, línea punteada que marca el nivel; 15,7–17,8 dos ollas (agua vs aceite) con una papa que cae; 17,8–25 corte de la papa con celdas: "79 % agua", las celdas azules escapan en burbujas y se vuelven naranja (aceite); 25–34 dos platos sobre madera: contador kcal (88 → 257 → 312 kcal) y luego 240 kcal = plato lleno vs puñado; 34–38 estómagos que brillan donde "ocupa"; 38–41,6 cuadrícula con etiquetas (chocolate, donas, croissant, helado… "lo más rico era lo que menos llenaba"); 41,6–46,6 dos medias papas (agua azul vs aceite dorado); 46,6–50 CTA sobre el estómago de fritas (bucle con el plano 1).
- Giro: "con las mismas calorías, la cocida llena un plato y las fritas un puñado".
- Remate: "Así que la papa no tiene la culpa. La freidora le cambió el agua por aceite."
- CTA: "Envíaselo a ese amigo que pide papas fritas para llenarse."

## 3. Estilo visual
- Familia: **ilustración vectorial 2.5D con degradados y brillos** (explainer de nutrición "premium").
- Trazo: estómagos con contorno rosa brillante (neón suave) y relleno translúcido; objetos sin contorno, con volumen por degradado.
- Paleta: fondo azul pizarra con textura de nube (#1a1d20/#454e54), estómagos rosa-malva, papas doradas #d49841, agua azul, aceite naranja; escena de cocina con ladrillo verde azulado y fogones azules; mesa de madera oscura con foco cálido.
- Fondos: cuadrícula de estantes con estómagos (como frascos de laboratorio), pared de azulejos, mesa de madera, fondo dorado con burbujas para "aceite hirviendo".
- Luz: viñeta fuerte, foco puntual, brillo en el elemento ganador (glow rosa alrededor del estómago lleno).
- Textura: nubes/ruido en fondos, vetas de madera.

## 4. Personajes
- No hay personajes. Protagonistas = estómagos translúcidos (contenedores) y alimentos.

## 5. Texto y subtítulos
- Idéntico al del apio: subtítulo en **~0,18–0,20 del alto**, sans pequeña, palabras dichas en gris y **activa en blanco bold**, 1–5 palabras/página; caja de "selección de editor" azul con tiradores en la palabra clave ("llenan?", "cocida,", "ganó:", "tercio", "freidora?", "agua.", "aceite", "cuatro", "puñado.", "ocupa.", "rico", "culpa:", "llenarse.").
- Rótulos en escena: chips oscuros con texto blanco/dorado bajo cada contenedor ("pan", "papas fritas", "papa cocida", "chocolate", "donas", "croissant"); pill de cifra grande "240 kcal cada una", "79 % agua", contadores "312 kcal" dorados.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Solo 7 tomas; tomas largas (hasta 15,7 s) sostenidas con **zoom-out de revelación** (1 estómago → cuadrícula de 38) y **zoom-in a la comparación**.
- Cambios sin corte cada 0,5–1 s: alimentos que caen y se apilan (física), celdas que cambian de color, contadores que suben, glow que se enciende.
- Transiciones: cortes secos; final = plano inicial.

## 7. Audio
- Voz femenina, español latino neutro (misma que el apio), 3,0 p/s. TTS o locución: no confirmable.
- Música/efectos: no verificable.

## 8. Reproducible en el motor
- Estómago que se llena → falta template `container-fill` (silueta + partículas que caen y se apilan).
- Cuadrícula de 38 estómagos → falta `grid` de íconos con resaltado; aproximación: `chart` o `list`.
- "pan / fritas / cocida" con nivel → `chart` (`bars[]`) con etiquetas.
- Papa con 79 % agua → `stat` (`value: 79`, `suffix: " %"`, `label: "agua"`) sobre ilustración; las celdas que cambian de color no existen.
- Contadores kcal sobre platos → `versus` + `stat` doble (falta stat doble lado a lado).
- Ollas agua vs aceite → `versus` (`left`/`right`).
- Conclusión → `kinetic`; CTA → `cta`.
- Poses: no aplica.
- Falta en el motor: (1) contenedores translúcidos que se llenan con partículas físicas; (2) cuadrícula de N ítems con zoom-out de revelación y resaltado; (3) chips-etiqueta bajo objetos; (4) morph de color de celdas (agua → aceite); (5) ilustración de objetos con degradado (no íconos planos); (6) caja de énfasis "selección" en subtítulo.

## 9. Copiar / Evitar
- Copiar: misma unidad visual en todo el vídeo (el estómago) para comparar alimentos — el espectador aprende a leerla en 3 s.
- Copiar: zoom-out de 1 → N para mostrar el tamaño de un estudio ("38 comidas") y zoom-in al trío relevante.
- Copiar: igualar una variable en pantalla ("240 kcal" en ambos platos) para que la diferencia visual (plato vs puñado) haga el argumento.
- Copiar: cerrar el CTA sobre el plano del gancho (bucle).
- Evitar: primer frame negro (0–0,4 s): el gancho visual debe estar en el frame 0.
