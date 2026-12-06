# Referencia Instagram: `que-esconden-los-embutidos-no-es-un-mito-ni-una-exageracion-` — "¿Qué esconden los embutidos?"

> Referencia visual y de estructura. No copiar contenido.

## 1. Datos
- Duración: 38,5 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 9 (14,0/min) · toma media 3,84 s · mediana 3,3 s · mín 0,43 s · máx 9,33 s.
- Cámara en movimiento: 42,1 % (11 tramos, media 1,47 s; zoom-in 39,3 %, zoom-out 2,9 %, pan 10,8 %; zoom 4,35 %/s). Casi solo zoom-in (push) hacia el objeto.
- Voz: 146 palabras · **3,87 palabras/s** · voz en el 89 % · 0 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo **0,60** (el más claro del lote), contraste 0,17, saturación 0,53, frío (r−b −0,15). Paleta: #dca395, #2c91e9, #74bef8, #b56756, #4b1710, #f6f1ea.

## 2. Guion
- Fórmula: **"Esto es lo que le pasa a tu X cuando Y" → autoridad (OMS, misma lista que el cigarro) → matiz ("ojo, no es igual de peligroso…") → mecanismo en 3 pasos (nitritos → hierro → sustancias que dañan células) → "una vez no pasa nada, el problema es todos los días" → dosis-riesgo con número → CTA envíaselo**.
- Gancho literal (0–3,2 s): "Esto es lo que le pasa a tu intestino cuando comes embutidos." Engancha con segunda persona + órgano propio + comida cotidiana, sobre una imagen de intestino con salchichas.
- Bloques: 0–4,2 intestino 3D con embutidos y señal ⚠; 4,2–10,3 tarjeta "LISTA DE LA OMS" que se rellena (Cigarro, Alcohol, Asbesto, Embutidos) + sello rojo "GRUPO 1" + ✓; 10,3–14 balanza embutido vs cigarro con "=" → "≠" tachado → ✓; 14–19,6 jamón, salchicha, tocino + salero "NITRITOS" que los vuelve rosados + calendario "DÍA 6 → DÍA 30"; 19,6–24,7 túnel intestinal: chips "NITRITOS" + "HIERRO" → "SUSTANCIAS" (bolas verdes); 24,7–29,5 pared de células ("PARED DEL INTESTINO"), células dañadas, ⚠, semana L-M-X… marcada y pantalla roja; 29,5–32,2 báscula "50 g AL DÍA" 0 → 50 g; 32,2–34,9 colon con "+2 % → +18 %" y chip "CÁNCER DE COLON"; 34,9–38,5 CTA: plato de desayuno con avión de papel (enviar) + chip "TODOS LOS DÍAS", vuelve al intestino (bucle).
- Giro: "Ojo, no es que sean igual de peligrosos que fumar. Es que ya no hay duda."
- Remate: "Cada 50 gramos diarios… sube en 18 % tu riesgo de cáncer de colon."
- CTA: "Envíaselo a ese amigo que desayuna salchichas diario." (ícono avión de papel = enviar).

## 3. Estilo visual
- Familia: **3D estilizado "clay/plástico" (render tipo Blender toon)** sobre fondo azul degradado; tarjetas UI planas superpuestas.
- Trazo: sin contorno; volumen por iluminación suave, brillos especulares.
- Paleta: fondo azul cielo #2c91e9→#74bef8, carnes rosa salmón #dca395 / rojo #b56756, acentos amarillo (tarjeta resaltada, chips), rojo (sello, alertas), verde (✓, sustancias).
- Fondos: degradado azul liso (estudio), y macro-escenas interiores (túnel intestinal, mosaico de células).
- Luz: clave suave, sombras de contacto, sin viñeta.
- Textura: no visible (superficies limpias).

## 4. Personajes
- No hay personajes. Protagonistas = alimentos y órganos 3D.

## 5. Texto y subtítulos
- Subtítulo **centrado a ~0,70 del alto** (bajo el objeto), **2 palabras por página** (a veces 1), sans redondeada bold blanca con contorno/sombra oscura fina, minúsculas. Sin color activo.
- Rótulos en escena: chips/pills redondeados (rosa "NITRITOS", granate "HIERRO", verde "SUSTANCIAS", blanco "PARED DEL INTESTINO", amarillo "50 g AL DÍA", rojo "CÁNCER DE COLON"); cifra grande blanca con flecha roja "+18%"; sello de goma rojo "GRUPO 1"; símbolos "=", "≠", ✓, ⚠; calendario "DÍA 6/30"; tira de días L M X J V S D.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Zoom-in (push) constante ~4 %/s en casi todas las tomas; sin shake.
- Cambio dentro de la toma cada 0,5–1 s: ítem nuevo en la lista, sello que golpea, símbolo que cambia, chip que aparece, número que sube.
- Transiciones: cortes secos; el plano final repite el inicial (bucle).

## 7. Audio
- Voz masculina, español latino (México por "cigarro", "tocino"), rápida (3,87 p/s, sin pausas). TTS o locución: no confirmable.
- Música/efectos: no verificable (probable "golpe" del sello).

## 8. Reproducible en el motor
- Intestino con embutidos → `image`/`icon` + overlay ⚠ (falta objeto 3D).
- Lista de la OMS que se rellena + sello GRUPO 1 → `list` (`title`, `items` con `icon`, `at`) + falta "sello" (stamp) animado.
- Balanza = / ≠ → `versus` (`left`/`right`) + `icon` (`equal`, `equal-not`, `check`).
- Nitritos en carnes → `icon` + chip; calendario 6 → 30 → `stat` (`from: 6`, `value: 30`, `prefix: "Día "`).
- Nitritos + hierro → sustancias → `diagram` (3 nodos con flechas).
- Células dañadas → falta macro-escena.
- Báscula 0 → 50 g → `stat` (`value: 50`, `suffix: " g"`, `label: "al día"`).
- +18 % riesgo → `stat` (`from: 2`, `value: 18`, `prefix: "+"`, `suffix: "%"`, `source: "OMS/IARC"`).
- CTA con avión de papel → `cta` (`icon: send`).
- Poses: no aplica.
- Falta en el motor: (1) estilo 3D clay o ilustración con volumen; (2) sello/stamp que golpea; (3) chips de etiqueta flotantes sobre objetos; (4) símbolos que se transforman (= → ≠); (5) macro-escenas de órganos/células; (6) subtítulo de 2 palabras en ~0,70 de alto.

## 9. Copiar / Evitar
- Copiar: autoridad visual concreta (tarjeta "Lista de la OMS" + sello "GRUPO 1") en los primeros 10 s.
- Copiar: matiz con símbolos (= tachado → ≠ → ✓) para corregir el malentendido sin texto largo.
- Copiar: cifra de riesgo animada con contador y flecha roja + chip de la enfermedad.
- Copiar: 2 palabras por página de subtítulo a casi 4 p/s; un cambio visual cada ≤1 s.
- Evitar: tono alarmista sin fuente en pantalla; añadir `source` al stat.
