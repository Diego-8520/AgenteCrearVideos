# Referencia Instagram: `1-palta-al-dia-durante-6-meses…` — "¿Qué pasa si comes palta todos los días?"

> Referencia visual y de estructura. No copiar contenido.

## 1. Datos
- Duración: 46,5 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 13 (16,8/min) · toma media 3,31 s · mediana 2,28 s · mín 0,57 s · máx 9,47 s.
- Cámara en movimiento: 18 % (13 tramos, media 0,64 s; zoom-in 13,9 %, zoom-out 1,6 %, pan 10,3 %; zoom 1,6 %/s).
- Voz: 138 palabras · 3,05 palabras/s · voz en el 78 % · 5 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,37, contraste 0,26, saturación 0,47, cálido suave (r−b 0,08).

## 2. Guion
- Fórmula: **pregunta "¿qué pasa si…?" → experimento (dato) → expectativa numérica → resultado contrario ("Nada") → explicación → matiz → CTA de lead magnet**.
- Gancho literal (0–3 s): "¿Qué pasa si comes palta todos los días? Mil personas lo probaron." Engancha por curiosidad cotidiana + prueba social (estudio con 1000 personas).
- Bloques: 0–7,5 s pregunta y estudio (palta en zoom, contador de días 2→107→180) · 7,5–14 s expectativa: báscula acumula paltas, +0,0→+6,0 kg en rojo · 14–17 s giro "¿Y cuánto subieron? Nada." (paltas se desvanecen en partículas, +0,0 kg verde, cinta métrica en cintura) · 17–22 s explicación: la palta reemplaza tostada y galletas en el plato · 22–30 s beneficios (grasa = aceite de oliva, potasio 507 vs 358 mg vs plátano, LDL −2,5 mg/dL) · 30–38 s matiz: si la sumas, +280 kcal y plato se tiñe de rojo · remate "no engorda ni adelgaza, depende de lo que saca del plato".
- CTA (39–46 s): producto propio ("Plan NutriFit 30 días") con libro que se abre y páginas Día 1→3→23→30; "Comenta PLAN y te lo envío" (palabra gigante verde).

## 3. Estilo visual
- Familia: **ilustración 2.5D semirrealista de objetos** (food illustration con volumen, sombras suaves, sin personajes).
- Trazo: sin contorno negro; borde oscuro fino en la palta; degradados y brillo especular.
- Paleta: #15180c, #3a3c2c (verdes oscuros), #d7ddd7 (gris claro), #7f5f35 (madera), #4b6d7c (azul báscula), #bfba75 (pulpa). Acentos: verde lima para cifras positivas, rojo para cifras negativas, morado para el tubo LDL.
- Fondos: macro de palta, patrón repetido de rodajas de palta (escala de "mil personas"), baño con azulejos y báscula, mesa de madera vista cenital, fondo oscuro con suelo de piedra, bokeh azul (sangre).
- Luz: viñeta fuerte, foco central, glow sobre cifras. Textura: granulado suave en la piel de la palta.

## 4. Personajes
- No hay personajes; protagonista = objeto (palta). Los "personajes" son props: báscula, cinta métrica, plato, botella de aceite, plátano, tubo de ensayo.
- Movimiento: objetos que caen y se apilan, se deslizan sobre el plato, partículas al desaparecer.

## 5. Texto y subtítulos
- Subtítulos arriba, en **~0,17–0,19 del alto**, centrados, sans pequeño; palabras pasadas en gris claro, **palabra activa en blanco bold**, palabras clave con **caja azul oscura con borde azul** ("palta", "meses", "Nada", "sitio", "colesterol", "saca", "PLAN").
- 1–5 palabras por página, 1–2 líneas, minúsculas con puntuación.
- Etiquetas de dato dentro de la escena: chip oscuro redondeado con número grande en color + unidad pequeña ("180 días", "280 kcal", "+6,0 kg", "507 mg", "−2,5 mg/dL"). Los números cuentan (contador).
- CTA en texto gigante verde lima con glow ("PLAN"). Marca de agua: no visible.

## 6. Cámara y montaje
- Abre con macro de palta que se abre (split) y **zoom continuo hacia el hueso** que encadena con el patrón de mil paltas (zoom-out "a escala") y vuelve: transición por escala, sin corte duro.
- Escenas de la báscula y el plato: cámara fija, el cambio lo dan los objetos y los contadores.
- Transiciones: cortes y alguna cortinilla; la palta entra/sale del plato. Cambio visual cada ~0,5–1,5 s (cifra que cambia, objeto que entra).
- Final: zoom-in a la palta otra vez (cierra en el mismo motivo del inicio).

## 7. Audio
- Voz masculina, español chileno/latino ("palta"), ritmo medio (3,05 p/s), tono divulgativo. Posible TTS de calidad, no confirmable.
- Música y efectos: no verificable desde los datos.

## 8. Reproducible en el motor
- Pregunta inicial → `hook` (con `icon` palta o `image`).
- Contador de días/kg → `stat` (`from`, `suffix` " kg", color rojo/verde).
- Báscula que se llena → `stat` + pila de íconos (no existe: falta "acumulación de objetos").
- Plato con reemplazo → `versus` (antes/después) o `diagram` simple.
- Comparación potasio 507 vs 358 → `chart` (2 barras).
- LDL baja → `stat` con valor negativo.
- CTA "Comenta PLAN" → `cta` (`text`, `button`).
- Falta en el motor: (1) **objetos ilustrados 2.5D** (comida, báscula, tubo) más ricos que íconos Lucide; (2) acumulación/apilado de N objetos con física simple; (3) transición por **zoom de escala** (macro → patrón de mil); (4) chip de dato anclado a un objeto; (5) tinte de color de escena (plato se vuelve rojo); (6) subtítulos arriba con palabra clave en caja.

## 9. Copiar / Evitar
- Copiar: expectativa numérica visible (contador sube a +6 kg en rojo) antes de revelar "Nada" (vuelve a 0 en verde).
- Copiar: cada cifra hablada aparece como chip con número grande y unidad pequeña.
- Copiar: un solo objeto-protagonista y sus props, cámara fija, cambios por objeto cada ~1 s.
- Copiar: CTA con palabra-clave gigante para comentar ("Comenta X").
- Evitar: datos de salud sin fuente visible; si se usa `stat`, rellenar `source`.
