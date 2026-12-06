# Referencia Instagram: `morder-un-apio-es-casi-como-morder-un-vaso-de-agua-y-no-no-t` — "Morder un apio es casi como morder un vaso de agua"

> Referencia visual y de estructura. No copiar contenido.

## 1. Datos
- Duración: 46,9 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 7 (8,95/min) · toma media 5,85 s · mediana 5,12 s · mín 2,53 s · máx 10,07 s.
- Cámara en movimiento: 20,8 % (7 tramos, media 1,39 s; zoom-in 20,3 %, zoom-out 0,5 %, pan 5,8 %; zoom medio 2,27 %/s). Casi todo es zoom-in lento hacia el objeto.
- Voz: 143 palabras · 3,12 palabras/s · voz en el 83 % · 4 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,32, contraste 0,17, saturación 0,49, ligeramente frío (r−b −0,05). Paleta: #2d5554, #1c191f, #507c70, #5f3a3c, #989c7b, #acd1cb.

## 2. Guion
- Fórmula: **dato sorprendente en forma de "¿Sabías que…?" → mito popular → número que lo desmonta → "lo que sí hace" → mito secundario (jugo detox) → conclusión-frase → CTA "envíaselo a ese amigo que…"**.
- Gancho literal (0–3,8 s): "¿Sabías que morder un apio es casi como morder un vaso de agua?" Engancha por la comparación absurda y visual (el apio se convierte en vaso).
- Bloques: 0–3,8 gancho (apio → se vuelve transparente y lleno de agua); 3,8–9,2 mito "calorías negativas" (balanza "te da"/"gasta"); 9,2–14,1 datos (báscula 100 g → el agua se vierte al vaso → 95 g / 5 g, monedas = 16 calorías); 14,1–23 medición (balanza: "no resta, suma pero muy poquito"); 23–28 "lo que sí hace es llenar" (torso translúcido, estómago que se llena de agua y fibras); 28–34 jugo/colador/"DETOX" (la etiqueta DETOX se cae del vaso); 34–36,6 hígado y riñones se iluminan; 36,6–42 remate; 42–47 CTA.
- Giro: "Así que el apio no resta. Suma, pero muy poquito."
- Remate: "Es agua crujiente que te llena casi gratis."
- CTA: "Envíaselo a ese amigo que cree que masticar apio cuenta como ejercicio." Plano final = plano inicial (apio verde): bucle.

## 3. Estilo visual
- Familia: **ilustración vectorial 2.5D con degradados, brillos y bokeh** ("explainer de salud premium"); objetos-metáfora, no personajes.
- Trazo: sin contorno negro; bordes con línea clara/brillo (rim light); el torso es una silueta translúcida con contorno azul claro (estilo rayos X/holograma).
- Paleta por escena: verde azulado con bokeh (apio), morado-marrón con viñeta (balanza dorada), azulejo verde + encimera de mármol (cocina/báscula), azul marino (cuerpo). Acentos dorados (monedas = calorías), rosa (estómago), rojo oscuro (órganos).
- Fondos: desenfocados con partículas/bokeh, viñeta fuerte; superficies con textura (mármol, tierra).
- Luz: foco cálido cenital sobre la balanza, glow en monedas, burbujas brillantes.
- Textura: ruido suave/nubes en fondos.

## 4. Personajes
- No hay personajes. Protagonista = objeto (apio) que cambia de material (verde opaco → cristal con agua). Torso humano genérico sin rostro como "mapa" del cuerpo.
- Movimiento: objetos animados (monedas que caen y se apilan, agua que se vierte, display numérico que cuenta 100→5 g, fibras que se depositan, etiqueta que se despega y cae, órganos que pulsan en rojo).

## 5. Texto y subtítulos
- Subtítulos en **~0,18–0,20 del alto**, centrados, sans (tipo Inter/SF) pequeña. Palabras ya dichas en gris semitransparente, **palabra activa en blanco bold**; páginas de 1–5 palabras, a veces 2 líneas.
- Énfasis: palabra clave dentro de una **caja de selección azul con tiradores en las esquinas** (como cuadro de texto seleccionado en un editor: "negativas:", "todas.", "poquito.", "llenar:", "colador.", "crujiente", "ejercicio."). Minúsculas, con puntuación visible (":" y ".").
- Rótulos en escena: chips pequeños oscuros "te da" (blanco) y "gasta" (rojo) bajo los platillos; display digital cian "95 g"; etiqueta "DETOX"; insignias "+"/"−" sobre la balanza.
- Marca de agua: no visible.

## 6. Cámara y montaje
- 8 tomas, cada una = una metáfora visual. Dentro de la toma cambia algo cada 0,5–1,5 s (monedas, cifra, agua).
- Movimiento: zoom-in lento (~2 %/s) y un acercamiento fuerte a un platillo de la balanza (21,5 s) para el "+". Sin shake.
- Transiciones: cortes secos; la vuelta al apio al final repite el plano 1.
- Cambios sin corte: el apio se transforma en vaso (material morph), la báscula descuenta gramos mientras el agua sale.

## 7. Audio
- Voz femenina, español neutro-latino, ritmo constante (3,1 p/s), tono divulgativo. Posible TTS de calidad o locución; no confirmable.
- Música/efectos: no verificable desde los datos (probable "crunch" al morder en 1 s y 40 s — no confirmado).

## 8. Reproducible en el motor
- Apio que se vuelve vaso → `icon`/`image` con morph (no existe).
- Balanza "te da / gasta" → `versus` (left/right con `winner`) o mejor un nuevo template `scale` (balanza que se inclina).
- Báscula 100 g → 5 g → `stat` con `from: 100`, `value: 5`, `suffix: " g"`; las 16 calorías como monedas → `stat` + partículas.
- Torso con estómago/órganos → `diagram` no basta; falta template `body` (silueta translúcida + órganos que se iluminan).
- Colador y etiqueta DETOX que cae → `icon` + animación de caída (no existe).
- Remate → `kinetic`; CTA → `cta` (texto "envíaselo a…").
- Poses: no aplica (sin personajes).
- Falta en el motor: (1) objetos ilustrados con degradados/rim light (no íconos Lucide planos); (2) template `scale`/balanza; (3) silueta de cuerpo con órganos; (4) caja de énfasis tipo "selección de editor" con tiradores; (5) partículas (monedas, burbujas, gotas) que caen y se apilan; (6) morph de material/relleno de líquido; (7) fondos con bokeh y viñeta.

## 9. Copiar / Evitar
- Copiar: una metáfora física por idea (calorías = monedas doradas, agua = líquido que sale del objeto) y mantenerla en toda la toma.
- Copiar: chips "te da"/"gasta" en dos colores para comparar sin texto largo.
- Copiar: CTA "Envíaselo a ese amigo que…" + plano final igual al inicial.
- Copiar: palabra activa blanca bold sobre frase gris; caja de énfasis solo en 1 palabra cada 3–5 s.
- Evitar: tomas de 9–10 s sin cambio de escala; aquí funcionan solo porque el objeto cambia cada segundo.
