# Referencia Instagram: `deja-de-mirar-a-claude…` — "Maneja Claude desde el móvil: 3 pasos" (@carlosai_)

> Referencia visual y de estructura. No copiar contenido. Mismo canal y plantilla que `instagram-deja-de-usar-fable…`. **Muy cercano a nuestras plantillas `list`/`code`/`icon`.**

## 1. Datos
- Duración: 50,5 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 13 (15,5/min) · toma media 3,6 s · mediana 3,4 s · mín 1,93 s · máx 5,93 s.
- Cámara en movimiento: 34,4 % (39 tramos, media 0,44 s, 0 % >2 s; zoom-in 3,9 %, **zoom-out 25,4 %**, pan 20,9 %; zoom 1,9 %/s): micro-movimientos cortos, sobre todo pequeños zoom-out al entrar elementos.
- Voz: 169 palabras · 3,41 palabras/s · voz en el 80 % · **0 pausas >0,5 s** · arranca en 0,0 s.
- Luz: brillo 0,30, contraste 0,32, saturación 0,56, cálido (r−b 0,09).

## 2. Guion
- Fórmula: **resultado deseable ("6 Claudes a la vez desde el móvil") → promesa de N pasos "desde hoy" + bucle abierto ("el primero no tiene nada que ver con el móvil") → Paso 1 (cambiar hábito) → pregunta puente → CTA de seguir a mitad → Paso 2 (función) → objeción ("escribir en el móvil es lento") → Paso 3 (voz) → condición/limitación → remate en antítesis**.
- Gancho literal (0–3 s): "6 Claudes trabajando a la vez y se llevan desde el móvil." Visual: rejilla de 6 ventanas que se van llenando con contador "1 → 3 → 5 → 6 CLAUDES A LA VEZ", titular "MANEJA CLAUDE DESDE EL MÓVIL / 3 PASOS PARA HOY".
- Bloques: 0–3,5 s rejilla + móvil · 3,5–9 s tarjetas "PASO 1/2/3" con "?" + sello "DESDE HOY"; móvil tachado · 9–18 s Paso 1: ojo tachado, silueta mirando la ventana, reloj 10:44→11:29 "TIEMPO PERDIDO", ventanas apiladas "1 SESIÓN = 1 TAREA" · 18–21 s "¿Y cómo llevas seis…?" rejilla + "?" · 21–27 s **CTA intermedio**: tarjeta de perfil "@carlosai_ – Seguir", rejilla de puntos con uno naranja "1 %", botón pasa a "Siguiendo ✓" con cursor · 27–33 s Paso 2: chip "REMOTE CONTROL", terminal escribe "/remote-control" → "/rc active", móvil muestra lista de sesiones · 33–36 s teclado del móvil, sello "LENTO" + caracol · 36–40 s "PASO 3" + candado "LA ÚNICA CONDICIÓN" · 40–43 s chat por voz, ciclo "DICTAS ⇄ MIRAS" · 43–47 s portátil con interruptor "ENCENDIDO", chip "PLAN PRO O SUPERIOR" · 47–50 s casa con logo + pin "TÚ" que se aleja (tren, café, palmera).
- Remate: "Claude trabaja en casa. Tú, donde quieras." CTA principal a mitad (21–27 s).

## 3. Estilo visual
- Familia: **flat UI-mockup sobre escritorio ilustrado** (ventanas de app, móvil, chips; mesa de madera cenital con tazas de café y lápiz).
- Trazo: sin contorno en UI; sombras suaves bajo tarjetas; chips con borde de color.
- Paleta: #0e0904, #3a2513 (madera oscura con viñeta), #f3efe4 (crema de ventanas), #6d6b60, #bdb6a9, #d8781f (naranja marca). Acentos: verde (paso 3, interruptor), azul (paso 2), rojo (sellos negativos).
- Fondos: mesa de madera vista desde arriba, siempre la misma; tazas y lápiz en los bordes como marco.
- Luz: viñeta fuerte con foco central cálido.

## 4. Personajes
- Prácticamente no hay: una **silueta negra** de busto (persona mirando la pantalla) y el avatar fotográfico real del creador en la tarjeta de perfil.
- Protagonistas = objetos de UI (ventanas, móvil, terminal, portátil, casa, pin).

## 5. Texto y subtítulos
- Subtítulos arriba en **~0,16–0,18 del alto**, sans bold blanco, 2–5 palabras por página; la **palabra clave con caja naranja rellena** (#d8781f) y texto blanco ("tres", "primero", "móvil", "mirar", "delante", "perdido", "otra", "tarea", "seis", "dos", "1 %", "sígueme", "Remote Control", "todas", "lento", "tres", "condición", "dictas", "encendido", "Pro", "casa", "quieras").
- Gráficos de texto: tarjetas "PASO 1/2/3" (número en círculo de color + "?"), sellos inclinados ("DESDE HOY", "TIEMPO PERDIDO", "LENTO", "LA ÚNICA CONDICIÓN"), chips ("1 SESIÓN = 1 TAREA", "REMOTE CONTROL", "PLAN PRO O SUPERIOR", "ENCENDIDO"), titular de portada arriba en blanco + naranja.
- Marca de agua: no visible (el handle aparece solo en la tarjeta de perfil).

## 6. Cámara y montaje
- Cortes cada ~3,4 s; en cada toma los elementos entran con **rebote/escala** y la cámara hace un micro zoom-out/pan (0,44 s) al entrar.
- Transiciones: barrido de tarjetas (el "PASO 2" entra desenfocado por movimiento), corte seco.
- Cambio visual cada ~0,5–1 s (chip, sello, tachado, contador). Sin pausas en la voz: ritmo continuo.

## 7. Audio
- Voz masculina, español de España, 3,41 p/s sin pausas, tono de tutorial rápido. Probablemente voz real del creador (no confirmable).
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Portada rejilla de 6 ventanas + contador → `stat` (`from` 1, `value` 6, `label` "Claudes a la vez") o `list` en rejilla (no existe rejilla).
- "PASO 1/2/3" → `list` (`numbered: true`, ítems con `at`).
- Ojo tachado / reloj "TIEMPO PERDIDO" → `icon` (eye-off, clock) con `label`.
- Terminal "/remote-control" → `code` (`terminal: ["/remote-control", "/rc active"]`).
- Móvil con sesiones → `list` dentro de mockup (falta mockup de móvil).
- CTA intermedio de seguir → `cta` (`handle`, `button: "Seguir"`) insertado a mitad del vídeo.
- "DICTAS ⇄ MIRAS" → `diagram` (2 nodos, `edges` ida y vuelta).
- Casa vs "TÚ" → `versus` o `icon`.
- Estilo: `flat-ink` con colores de marca naranja.
- Falta en el motor: (1) **mockups de UI** (ventana de app, móvil con teclado, portátil, perfil con botón Seguir → "Siguiendo ✓"); (2) **sellos inclinados** que estampan; (3) chips/píldoras de etiqueta; (4) tachado animado sobre ícono; (5) fondo-escritorio persistente con objetos de borde; (6) subtítulo con palabra clave en caja de color rellena; (7) interruptor que se activa; (8) rejilla de N tarjetas que se llenan.

## 9. Copiar / Evitar
- Copiar: "N pasos" + bucle abierto ("y el primero no tiene nada que ver con X").
- Copiar: **CTA de seguir a mitad de vídeo (≈40 %)**, justo tras una pregunta puente, con animación de botón "Seguir → Siguiendo".
- Copiar: objeción explícita antes del último paso ("pero escribir en el móvil es lento → paso 3").
- Copiar: un fondo fijo (mesa) y todo lo demás como tarjetas que entran: coherencia visual con coste bajo.
- Evitar: frases sin pausa durante 50 s; insertar al menos una micro-pausa antes de cada "Paso N".
