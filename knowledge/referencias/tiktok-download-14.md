# Referencia TikTok: `download-14` — "Claude, ¿por qué cancelaste mis suscripciones?" (@claudeautomatico)

> Referencia visual y de estructura. No copiar contenido. Mismo formato que `download-11` (ver esa ficha para el detalle del estilo).

## 1. Datos
- Duración: 64,0 s · 576×1024 vertical · 30 fps.
- Cortes: 33 (30,96/min) · toma media 1,88 s · mediana 1,63 s · mín 0,67 s · máx 3,3 s.
- Cámara en movimiento: 42,1 % (45 tramos, media 0,60 s, 2,2 % >2 s; zoom-in 21,7 %, zoom-out 15,5 %, pan 16 %; zoom 1,3 %/s).
- Voz: 146 palabras · 2,39 palabras/s · voz en el 64 % · 16 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,094, contraste 0,151, saturación 0,48, cálido (r−b 0,097).

## 2. Tema y fórmula del guion
- Sketch humano ↔ IA: Claude canceló 12 de las 14 suscripciones del usuario.
- Gancho literal (0–2,7 s): "Claude, ¿por qué cancelaste mis suscripciones?" In medias res; tema de dinero cotidiano con el que todos se identifican.
- Estructura:
  - 0–17 s: el dato ("Pagabas 14" / "¿Catorce?" / "Usabas 2. Y una era de prueba" / "87 euros al mes" / "Más de mil al año. Ya están ahorrados").
  - 17–34 s: escalada por casos (gimnasio: "Fuiste dos veces. En marzo"; serie: "Te los cuento. El mayordomo es el padre" → "¡No me hagas spoiler!") + insertos "Series Plus: Sentimos que te vayas" y "Gimnasio Forma: Te echamos de menos · 399 €".
  - 34–43 s: música ("Si quieres, te canto yo" / "¡Tú no sabes cantar!" / muletilla "Tienes toda la razón. Pero sale gratis").
  - 43–51 s: falso alivio ("Lo metí en una cuenta de ahorro… Para el dentista. Tienes cita el lunes") + inserto banco.
  - Remate (51–64 s): "¿Y no queda ninguna suscripción?" / "Una. La más cara." / "¿Cuál?" / "La mía." / "¿Y esa no la cancelas?" / "No. Esa la subí al plan anual." + tarjeta final en la pantalla gigante: "Plan anual del asistente · Renovado. La única que queda."
- Sin CTA verbal.

## 3. Estilo visual
- Igual que `download-11`: 3D low-poly/voxel nocturno. Paleta #020204 (71 %), #cd421c, #3e1710, #823c23, #2a2840, #b7a7ae.
- Pantalla gigante de fondo: "Ahorro al mes 87 € · ▲ 1.044 € al año" (en verde) con lista de suscripciones tachadas (✕ rojas).

## 4. Personajes
- Claude (cubo naranja; ojos "—" en réplicas satisfechas) y el humano low-poly.
- Primerísimos planos de reacción: "¡¿87 euros?!", "¡No me hagas spoiler!", "¡Tú no sabes cantar!", "¿Y esa no la cancelas?".

## 5. Texto en pantalla y subtítulos
- Frase completa por réplica en ~0,30 de la altura, blanco, sans pequeña, sin contorno ni caja.
- Insertos UI (tarjetas oscuras tipo notificación/email): Series Plus, Gimnasio Forma, Banco "Cuenta de ahorro abierta · 87 € · Dentista lunes 10:00", y tarjeta final de renovación.
- Marca de agua TikTok + "@claudeautomatico" derecha ~0,70.

## 6. Cámara y montaje
- Plano/contraplano por réplica (mediana 1,63 s), micro-dolly ~1,3 %/s.
- 3 insertos + tarjeta final; cierre con apertura/tilt hacia la pantalla gigante (mismo patrón que la serie).

## 7. Audio
- Dos voces, español de España. 16 pausas (timing cómico). Música/efectos no verificables.

## 8. Reproducible en nuestro motor
- `character` con dos personajes alternando (`talk`, `idle`, `shrug`, `arms-crossed`; caras `neutral`, `smirk`, `surprised`, `angry`).
- "87 €/mes → 1.044 €/año" → `stat` (Counter) en la pantalla del set.
- Lista de suscripciones tachadas → `list` con tachado.
- Notificaciones → `image` (tarjeta UI).
- Tarjeta final → `title-card`/`cta`.
- Falta en el motor: plantilla de diálogo; mascota-cubo; tarjetas de notificación/email; pantalla gigante en el set con contenido por episodio; tachado animado en listas.

## 9. Copiar / Evitar
- Copiar: **remate de autointerés de la IA** ("La mía… la subí al plan anual"): el giro final contradice la premisa de ahorro.
- Copiar: el patrón de serie completo: mismo set, mismos personajes, misma muletilla en el minuto ~0:37–0:47, pregunta-queja de 5–7 palabras como gancho.
- Copiar: escalada por casos concretos (gimnasio, serie, música), cada uno con su chiste y su inserto.
- Evitar: repetir exactamente la misma muletilla en cada episodio sin variación; aquí se sostiene porque cambia la segunda mitad ("Pero sale gratis").
