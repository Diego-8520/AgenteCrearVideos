# Referencia Instagram: `deja-de-usar-fable-para-todo…` — "/advisor en Claude Code" (@carlosai_)

> Referencia visual y de estructura. No copiar contenido. Misma plantilla que `instagram-deja-de-mirar-a-claude…` (mesa de madera, UI crema, naranja, CTA de seguir a mitad).

## 1. Datos
- Duración: 53,7 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 6 (6,7/min) · toma media 7,65 s · mediana 5,63 s · mín 3,9 s · máx 21,67 s (muchos cambios por sustitución de tarjeta sobre el mismo fondo, el detector no los cuenta).
- Cámara en movimiento: 31,9 % (41 tramos, media 0,42 s, 0 % >2 s; zoom-in 2,4 %, **zoom-out 29,2 %**, pan 14,9 %; zoom 1,6 %/s).
- Voz: 170 palabras · 3,23 palabras/s · voz en el 81 % · 2 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,26, contraste 0,28, saturación 0,60, cálido (r−b 0,10).

## 2. Guion
- Fórmula: **objeción del público en primera persona entre comillas ("Fable no lo uso, que me fundo el límite en una tarde") → "Error." → existe una función oculta + "se configura en 10 segundos" → demo paso a paso → analogía (jefe de obras vs ladrillos) → CTA seguir a mitad → advertencia honesta ("Ojo, es experimental") → beneficio comparado → "Y lo bueno" (también con Pro) → "Guárdatelo"**.
- Gancho literal (0–3 s): "Fable no lo uso, que me fundo el límite en una tarde. Error." Visual: barra de uso "Fable 5.2" 42 % → 85 % → 100 % roja, chip "EN UNA TARDE", sello "ERROR".
- Bloques: 0–4 s barra de límite que se llena + sello ERROR · 4–10 s ventana de Claude Code, chip "/advisor", sello "10 SEGUNDOS" · 10–17 s demo: se teclea "/advisor", tecla "Enter ⏎", menú Fable/Opus/Sonnet, check en Fable, chip "FABLE = TU ASESOR" · 17–21 s "HACE EL TRABAJO": Opus 5.5 / Sonnet 5.5 · 21–26 s tarjetas "Opus·Sonnet trabajan" → flecha → "Fable asesora", triángulo de alerta, sello "LO DIFÍCIL" · 26–31 s **CTA intermedio** tarjeta perfil @carlosai_ + "1 %" + cursor sobre "Seguir" · 31–36 s casco amarillo "Fable decide" + ladrillos "Opus·Sonnet ponen ladrillos", chip "DECIDE" · 36–41 s "OJO" + terminal "Advisor Tool (experimental) is on and may use more tokens" con resaltado · 41–44 s barras comparadas "Fable para todo" (roja larga) vs "Opus o Sonnet + Fable asesor" (verde corta), sello "GASTA MENOS" · 44–49 s "LO BUENO", "Plan Pro", Fable tachado, "Sonnet trabaja → Opus asesor", sello "TAMBIÉN TE VALE" · 49–54 s "/advisor – GUÁRDATELO – Fable·Opus tu asesor".
- Remate: "Barra Advisor y un asesor más listo." CTA final: "Guárdatelo para tu próxima tarea larga" (guardar) + CTA de seguir a mitad.

## 3. Estilo visual
- Familia: **flat UI-mockup sobre escritorio ilustrado** (idéntica a `deja-de-mirar-a-claude…`).
- Paleta: #0d0803, #342011 (madera), #f1ebde (crema UI), #5a4b3c, #929686, #d97429 (naranja marca). Acentos: rojo (error, límite), verde (gasta menos, también te vale), amarillo (OJO, casco).
- Fondos: mesa de madera cenital fija con taza(s) de café, papel y lápiz en los bordes.
- Luz: viñeta fuerte, glow naranja en sellos finales.

## 4. Personajes
- No hay personajes ilustrados. Avatar fotográfico del creador en la tarjeta de perfil. Los modelos (Fable/Opus/Sonnet) se representan como **tarjetas-actor** con logo y rol ("trabajan", "asesora", "decide").
- Metáfora con props: casco de obra (decide) vs ladrillos (trabajo).

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,16–0,18 del alto**, sans bold blanco, 1–5 palabras; **palabra clave en caja naranja rellena** ("advisor", "diez", "Enter", "Fable", "Opus", "difícil", "decisiones", "ladrillos", "Ojo", "experimental", "avisa", "ahorras", "todo", "trabaja", "asesor", "Guárdatelo", "larga").
- Titular de portada arriba (0–3,5 s): "FABLE SIN QUEMAR TU LÍMITE / /ADVISOR EN CLAUDE CODE" (blanco + naranja) y píldora "EXPERIMENTAL · EN CLAUDE CODE".
- Sellos inclinados con contorno: "ERROR" (negro/rojo), "EN UNA TARDE" (rojo), "10 SEGUNDOS" (naranja), "FABLE = TU ASESOR", "LO DIFÍCIL" (rojo), "DECIDE", "OJO" (amarillo), "GASTA MENOS" (verde), "LO BUENO", "TAMBIÉN TE VALE" (verde), "GUÁRDATELO" (naranja neón).
- Marca de agua: no visible.

## 6. Cámara y montaje
- Micro-movimientos de cámara (0,42 s) al entrar cada elemento, sobre todo zoom-out (29 %); nunca tramos >2 s.
- Montaje por sustitución de tarjetas sobre fondo fijo; sellos entran con "golpe" (escala grande → 1 con rotación) y desenfoque de movimiento.
- Cambio visual cada ~0,5–1 s; texto tecleado letra a letra en el terminal.

## 7. Audio
- Voz masculina, español de España, 3,23 p/s, tono de tutorial directo. Probable voz real (no confirmable).
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Barra de límite 42 % → 100 % → `stat` (`suffix` " %", `from` 42, `value` 100) + `icon` alerta; mejor un `chart` de 1 barra horizontal (no existe).
- Teclear "/advisor" + menú → `code` (`lines`, `highlight`) o `terminal`.
- Opus·Sonnet → Fable → `diagram` (2–3 nodos, `layout: row`).
- Casco vs ladrillos → `versus` (`left` "Fable decide" icon hard-hat, `right` "Opus·Sonnet ponen ladrillos" icon brick-wall).
- "Fable para todo" vs "Opus/Sonnet + asesor" → `chart` (2 barras) o `versus` con `winner`.
- CTA a mitad → `cta` (`handle`, `button: "Seguir"`).
- Cierre "Guárdatelo" → `cta` (`text: "/advisor"`, `sub: "Guárdatelo"`).
- Falta en el motor: (1) **sello inclinado con golpe** (componente reutilizable, con colores semánticos); (2) mockup de ventana/terminal crema con tecleo y menú desplegable; (3) barra de progreso horizontal animada; (4) tarjeta de perfil con botón Seguir animado + cursor; (5) tachado sobre tarjeta; (6) subtítulo con caja naranja en palabra clave; (7) fondo-escritorio persistente.

## 9. Copiar / Evitar
- Copiar: gancho = **objeción literal del público entre comillas + "Error."** (corrige una creencia en 2 s).
- Copiar: "se configura en 10 segundos" como promesa de bajo esfuerzo + demo real tecla a tecla.
- Copiar: advertencia honesta ("Ojo, es experimental") antes del beneficio: sube la credibilidad.
- Copiar: sellos con código de color: rojo = problema, verde = solución, amarillo = atención, naranja = marca/acción.
- Evitar: repetir exactamente el mismo bloque de CTA intermedio en todos los vídeos sin variar el texto (aquí es idéntico al otro vídeo del canal).
