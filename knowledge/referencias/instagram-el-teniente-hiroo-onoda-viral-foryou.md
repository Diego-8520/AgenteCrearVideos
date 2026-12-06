# Referencia Instagram: `el-teniente-hiroo-onoda…` — "30 años luchando una guerra terminada"

> Referencia visual y de estructura. No copiar contenido. Misma familia "stickman cabezón" que `instagram-aqpw821o8j…`. **El más cercano a nuestro motor `character` + `icon` del lote.**

## 1. Datos
- Duración: 122,4 s · 720×1280 vertical 9:16 · 30 fps.
- Cortes: 2 (0,98/min) · toma media 40,74 s · mediana 20,43 s. **El detector infra-cuenta**: hay ~15 cambios de escenario reales (campamento, playa, selva, noche, pueblo, cabaña, biblioteca, mar con avión, ciudad), casi todos por **fundido cruzado** (doble exposición visible), que no se detecta como corte.
- Cámara en movimiento: 82,4 % (zoom-in 78,4 %, 4,59 %/s, tramos medios 2,19 s): push-in lento casi permanente sobre cada escena.
- Voz: 2,66 palabras/s · 20 pausas >0,5 s · arranca en 0,0 s.
- Luz: brillo 0,42, saturación 0,64. Paleta #2f6d12 (verde selva), #27211c, #589fdc (cielo), #cdd8e2, #74633a (oliva uniforme), #b9a47b.

## 2. Guion
- Fórmula: **fecha + "un hombre" + orden que le destruirá X años (spoiler del coste) → la orden ("nunca te rindas, pase lo que pase") → misión en una isla (mapa) → la guerra termina pero él no lo cree (periódico / folletos "falsos") → compañeros caen uno a uno (lápida) → años pasan (calendario 1945→1972) → un desconocido le encuentra (Norio Suzuki) → condición absurda: solo se rinde si su antiguo oficial se lo ordena en persona → el oficial, ya anciano y librero, viaja → orden de rendirse (29 años) → entrega espada y rifle → vuelve a un Japón irreconocible**.
- Gancho literal (0–3 s): "Es 1944 y un hombre recibe una orden que va a destruirle 30 años de vida." Año + coste concreto + misterio de la orden.
- Remate: "…una nación moderna que apenas lo recuerda." CTA: no hay.
- Bloques (aprox.): 0–10 s orden en el campamento · 10–25 s isla Lubang (mapa con pin) · 25–50 s fin de la guerra negado (periódico tachado, avión con folletos, sello "FALSO") · 50–75 s pérdida de compañeros, selva de noche con hoguera · 75–96 s Suzuki en la playa y selva; carteles de nombre; burbujas con iconos (Onoda, panda, yeti "abominable hombre de las nieves") · 96–100 s biblioteca: anciano "EX OFICIAL LIBRERO" · 100–102 s avión sobre el mar · 102–113 s orden "ORDEN: RENDIRSE", calendario "AÑOS 29", entrega de espada, rifle y balas, "DÉCADAS 3" · 113–122 s ciudad moderna de rascacielos, gente y coches; calendario "1944" tachado.

## 3. Estilo visual
- Familia: **stickman cabezón 2D con contorno negro** sobre fondos cartoon detallados (árboles baniano con lianas, palmeras, playa, ciudad de rascacielos en morado/azul) con ligero relieve/sombras suaves.
- Paleta por escena: selva verde saturado, cielo azul, ciudad violeta/azul nocturna; uniformes oliva; civil en rojo.
- Luz: día plano; versión noche con luna y hoguera; destellos blancos (✦) alrededor de objetos importantes (espada, rifle, caja de balas).

## 4. Personajes
- Tipo: cabeza blanca redonda grande, ojos de rendija/punto, boca simple; cuerpo óvalo de color (oliva con correas cruzadas = soldado; rojo con botones = civil Suzuki; marrón oscuro con gafas y bigote = oficial anciano); piernas y brazos de línea fina. Gorra militar con estrella; Suzuki con pelo negro tipo casco.
- Expresiones: ceño fruncido serio, boca "O" (sorpresa), sonrisa con ojos cerrados (alegría), lágrima azul (tristeza al entregar la espada).
- Poses: de pie frontal (casi todo el vídeo), saludar con la mano (Suzuki), sostener rifle vertical, entregar objeto. Casi sin animación corporal: la acción la cuentan los iconos.
- Por toma: 1–2 en selva; 4–8 en la ciudad final (multitud).
- Carteles de nombre enmarcados sobre la cabeza: "TENIENTE HIROO ONODA", "SOLDADO KOZUKA", "JOVEN JAPONÉS NORIO SUZUKI", "EX OFICIAL LIBRERO".

## 5. Texto y subtítulos
- **Una sola palabra** por vez, amarillo bold cursiva con contorno negro, centrada en **~0,65–0,68 del alto** (sobre el cuerpo del personaje). Acentos a veces mal renderizados ("DéCADAS", "RENDIRá").
- Gráficos de texto: calendario de hoja con cabecera roja ("AÑOS 29", "DÉCADAS 3", "1944" con aspa roja), pergaminos ("¡NUNCA TE RINDAS!", "PASE LO QUE PASE", "EN PERSONA", "ORDEN: RENDIRSE" con sello rojo), periódico "LA GUERRA TERMINÓ" tachado, folleto "AVISO… FALSO".
- **Burbujas de pensamiento circulares** con mini-retratos/iconos (cabeza de Onoda, panda, yeti) que aparecen una a una arriba al nombrar cada cosa.
- Marca de agua: no visible.

## 6. Cámara y montaje
- Push-in lento y continuo (≈4,6 %/s) en casi cada escena; reencuadre a plano medio cuando hablan dos.
- Transiciones: **fundido cruzado** entre escenarios (~0,5 s) como norma; muy pocos cortes secos (al mar con avión, a la ciudad).
- Cambio visual cada ~1–2 s por aparición de iconos/carteles con "pop", no por cortes.
- Fondos reutilizados (la selva aparece en ≥4 bloques con variaciones día/noche/hoguera).

## 7. Audio
- Voz masculina en español, 2,66 p/s, tono narrativo documental con pausas (20). TTS no confirmable.
- Música / efectos: no verificable.

## 8. Reproducible en el motor
- Gancho "Es 1944…" → `hook` o `title-card` con año grande; o `character` + `stat` (`value` 30, `suffix` " años").
- Soldado / civil / anciano → `character` (`accessory: cap` / `hair-bun` aprox. / `glasses`+`beard`), poses `idle`, `wave`, `point`; faces `angry`, `surprised`, `happy`, `sad`.
- Escenarios → `set.kind: ground` (selva aprox.), `night` (hoguera), `city` (final), `room` (biblioteca).
- Orden en pergamino → `quote` o `overlay`; mapa con pin "LUBANG" → `icon` (map-pin) con `label` o `image`.
- Calendario que avanza 1945→1974 → `stat` (`from`/`value` sin separador de miles).
- Entrega de espada → `character` + `icon` (sword) con destellos.
- Push-in lento → `camera.move: push`; fundidos → `transitionIn: fade`.
- Falta en el motor: (1) **burbuja/icono flotante sobre la cabeza** (pop-in en el instante de la palabra), varios a la vez; (2) **cartel de nombre enmarcado** sobre el personaje; (3) calendario de hoja con año y aspa de tachado; (4) prop sostenido (rifle, espada) y entregar objeto entre personajes; (5) escenarios selva/playa/biblioteca/ciudad con rascacielos; (6) lágrima como detalle de cara; (7) >3 personajes (multitud final); (8) subtítulo de 1 palabra sobre el cuerpo.

## 9. Copiar / Evitar
- Copiar: gancho con **año + coste en años** ("va a destruirle 30 años de vida"): spoiler que crea intriga.
- Copiar: contar con **iconos que aparecen al nombrar** (calendario, pergamino, periódico) mientras el personaje casi no se mueve: barato y claro.
- Copiar: carteles de nombre para presentar personajes en historias reales.
- Copiar: cerrar con contraste de mundo (selva 1944 → ciudad moderna) como remate visual.
- Evitar: 122 s sin CTA ni pregunta; acentos mal renderizados en subtítulos (usar fuente con tildes).
