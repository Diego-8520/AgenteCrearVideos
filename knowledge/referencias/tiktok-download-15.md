# Referencia TikTok: `download-15` — "Claude ya tiene WhatsApp y coge tus llamadas" (@carlosai_)

> Referencia visual y de estructura. No copiar contenido. Mismo creador que `download` y `download-3`. Desde ~67,5 s es la cortinilla "TikTok Lite" de la descarga.

## 1. Datos
- Duración: 71,5 s (≈67 s útiles) · 576×1024 vertical · 30 fps.
- Cortes: 23 (19,3/min) · toma media 2,98 s · mediana 2,4 s · mín 0,5 s · máx 7,67 s.
- Cámara en movimiento: 4,7 % (13 tramos, media 0,26 s; zoom-in 2,2 %, zoom-out 2,3 %, pan 3,7 %): cámara fija; solo micro-saltos al entrar tarjetas.
- Voz: 231 palabras · 3,47 palabras/s · voz en el 80 % · 1 pausa >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,20, contraste 0,26, saturación 0,45, neutro.

## 2. Tema y fórmula del guion
- Tema: montar un agente de Claude que atiende WhatsApp y llamadas. Fórmula: **novedad + escena-demo ("11 de la noche, suena tu móvil y tú ni lo tocas") → 3 pasos sin programar → CTA follow a mitad → "2 cosas que otros vídeos se callan" → CTA de guardar**.
- Gancho literal (0–3,2 s): "Claude ya tiene WhatsApp. Y hasta coge tus llamadas." Engancha por novedad + beneficio tangible; el titular está escrito en pantalla desde el frame 0.
- Bloques:
  - 0–3 s: titular "CLAUDE YA TIENE WHATSAPP / Y COGE TUS LLAMADAS" + diagrama Claude ─●─ WhatsApp.
  - 3–13 s: mini-historia demo: reloj "23:00 NOCHE", llamada entrante, "TÚ NI TOCAS EL MÓVIL", "AGENTE EN MARCHA" con onda de voz, cita apuntada en el calendario.
  - 13–33 s: 3 pasos (tracker de 3 pestañas arriba): Kapso (cuenta + conexión oficial), Claude Code (pegar una línea en la terminal), prompt en español (lista responder/atender/apuntar con checks).
  - 33–39 s: CTA follow: tarjeta de perfil "@carlosai_ · Seguir" + "1 %" gigante naranja; el cursor pulsa → "✓ Siguiendo".
  - 39–59 s: **giro**: "2 COSAS QUE OTROS VÍDEOS SE CALLAN" (alerta roja, botón "SIN HUMO · LEE ESTO ANTES"): 1) mensajes con tu número de siempre, llamadas con número aparte (tarjeta con móvil tachado); 2) "EL PRECIO REAL" (Kapso free 0 €/mes 2.000 mensajes; Claude Code + voz de pago).
  - CTA final (59–67 s): "Te dejo la línea exacta y los dos prompts en la descripción… Guárdatelo antes de tocar tu número" (tarjeta "TODO EN LA DESCRIPCIÓN ↓" + "GUÁRDATELO").

## 3. Estilo visual
- Familia: **motion graphics de tarjetas UI con neón** (sin personajes), una tarjeta grande centrada por toma.
- Trazo: tarjetas con borde de 2 px de color + **glow** del mismo color; esquinas redondeadas.
- Paleta: fondo #0a090d (71 %) con retícula tenue, texto #edf3f1, oscuros #282d24; acentos **por sección**: verde WhatsApp #408663/verde neón (demo, paso 3, "lo que sí es gratis"), naranja #c57a30 (Claude, paso 2, pago, CTA), violeta (Kapso, precio real), rojo (alerta "se callan"), gris azulado #93adb0.
- Fondos: negro con rejilla cuadriculada muy tenue y viñeta; halo del color de la sección detrás de la tarjeta.
- Luz: glow neón; destello amarillo en "GUÁRDATELO".
- Textura: ninguna.

## 4. Personajes
- Sin personajes. Única figura: foto circular del creador en la tarjeta de perfil (CTA follow), con cursor que pulsa "Seguir".
- Iconos: logo de Claude (asterisco naranja), WhatsApp, Kapso ("K" violeta), icono de Claude Code (pixel naranja), triángulo de alerta, móvil tachado, onda de audio, checks verdes.

## 5. Texto en pantalla y subtítulos
- Subtítulo superior en **~0,17 de la altura**, blanco bold sans, karaoke acumulativo 1–6 palabras, **palabra clave con caja naranja** (#c57a30) — idéntico sistema a `download`.
- Titulares dentro de la tarjeta en MAYÚSCULAS bold (verde/naranja/rojo/violeta según sección).
- **Chip-resumen inferior** en ~0,90 de la altura bajo cada tarjeta, MAYÚSCULAS pequeñas con borde del color de sección ("23:00 · TÚ NI TOCAS EL MÓVIL", "PASO 1 · CONECTA WHATSAPP EN KAPSO", "KAPSO FREE: 0 € (2.000 MSG/MES)"): resume la toma para quien no escucha.
- Tracker de pasos arriba de la tarjeta (3 píldoras: activa coloreada, completadas con ✓).
- Marca de agua TikTok + "@carlosai_" a la derecha (~0,40 izq. al inicio; ~0,80–0,85 dcha.).

## 6. Cámara y montaje
- Cámara fija (4,7 %). El cambio visual lo dan: tarjetas que entran con pop/escala, filas que se marcan, terminal que se escribe, glow que pulsa, cambio de color de sección.
- Corte cada ~2,4 s; cambio interno cada 0,5–1 s.
- Transiciones: corte con cambio de color del halo; fundido rápido de la tarjeta.

## 7. Audio
- Voz masculina joven, español de España ("coge", "móvil", "ordenador"), muy fluida (3,47 p/s, 1 pausa). No confirmable si es TTS.
- Música/efectos: no verificables; el clic del cursor sugiere SFX.

## 8. Reproducible en nuestro motor
- Titular + diagrama Claude─WhatsApp → `hook` + `diagram` (FlowLine + Icon).
- Reloj 23:00 + llamada entrante + onda → `stat` + `icon` (onda de audio).
- Calendario con cita → `list` (Highlight).
- 3 pasos con tracker → `list` (StepTag/ProgressBar) + `code` (Terminal).
- CTA follow con "1 %" → `cta` (FollowCTA + Cursor + OutlineNumber).
- "2 cosas que se callan" → `title-card` con alerta.
- Móvil tachado vs número aparte → `versus`.
- Precio 0 €/mes vs de pago → `stat` + `versus`.
- "Todo en la descripción / Guárdatelo" → `cta`.
- Falta en el motor: (1) **color de acento por sección** (tema que cambia por bloque); (2) chip-resumen inferior persistente; (3) tracker de pasos con estado (activo/✓); (4) tarjetas UI de llamada entrante, calendario y perfil; (5) caja de color en palabra clave del subtítulo; (6) botón Seguir → Siguiendo con clic.

## 9. Copiar / Evitar
- Copiar: **mini-historia demo de 10 s** justo después del gancho ("11 de la noche… tú ni lo tocas") antes de explicar los pasos.
- Copiar: chip-resumen en la parte baja de cada tarjeta: el vídeo se entiende sin sonido.
- Copiar: un color por sección (verde = gratis/sí, naranja = Claude/pago, rojo = aviso, violeta = precio).
- Copiar: bloque "lo que otros vídeos se callan" después del CTA follow para premiar a quien se queda.
- Evitar: CTA "si quieres pertenecer al 1 %…" demasiado largo (≈6 s); en nuestro motor ≤3 s.
