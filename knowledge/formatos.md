# Catálogo de formatos

Lo mantiene el **investigador** (explorador creativo). El guionista escribe a partir de un formato de este catálogo, nunca desde cero. Fuentes: `referencias/_resumen-*.md` y las fichas (`referencias/*.md`, `referencias/creativa-*.md`). Los ganchos en detalle están en `hooks.md` y `guiones-formulas.md` §1.

**Estados:** `probado` (ya se usó y gustó) · `nuevo` (medido en referencias, aún no lo usamos) · `experimento` (en prueba en el video actual) · `descartado` (rechazado 2 veces, con el motivo).
**Regla de uso:** cada video usa un formato distinto al anterior y lleva 1 experimento. Las reglas de variedad están en `equipo/investigador.md`. Lo usado se anota en `registro-creativo.md`.

Escenas del motor (`engine/src/storyboard.ts`): hook, kinetic, character, versus, list, stat, icon, diagram, code, quote, chart, cta, title-card, image, phone.

---

## F01 · Historia de protagonista — `probado`
- **Molde:** gancho (0–8 %) → mundo y deseo (8–25 %) → 3 golpes (25–55 %) → decisión (55–70 %) → callback (70–92 %) → CTA.
- **Gancho natural:** "Este [arquetipo] + logro + paradoja", o cifra + causa inocente.
- **Referencia:** `instagram-aqnu-…` (capítulos por edad), `instagram-este-hombre-entraba-a-las-casas…`.
- **Marca:** herramienta que el protagonista elige en el giro.
- **Motor:** character, stat, phone. Reglas completas en `narrativa.md`.
- **Ojo:** ya se usó en 3 de los 4 primeros videos. Está saturado: solo usarlo si el ángulo es muy distinto.

## F02 · Segunda persona inmersiva ("te pasa a ti") — `nuevo`
- **Molde:** situación normal en "tú" → anomalía concreta → amenaza que escala (2–4 frases en 0–8 s) → regla o explicación → salida → pregunta al espectador.
- **Gancho natural:** "[Haces algo normal] y [anomalía]. Y [amenaza]."
- **Referencia:** `instagram-coges-el-ultimo-taxi…`, `instagram-te-banas-en-una-cala…`, `instagram-tu-unico-trabajo-es-apretar…`.
- **Marca:** el espectador ES el dueño del negocio: "Abres tu negocio el lunes y tu teléfono no suena. Ni uno."
- **Motor:** character (POV), phone, kinetic. No hay protagonista con nombre: la cámara eres tú.

## F03 · "¿Qué pasa si…?" / "¿Por qué…?" — `nuevo`
- **Molde:** pregunta con número → expectativa común → dato que la rompe → por qué (mecanismo en 2–3 pasos) → "hasta que…" (giro) → remate.
- **Gancho natural:** "¿Qué pasa si [hábito] todos los días? [respuesta inesperada]."
- **Referencia:** `instagram-1-palta-al-dia…`, `instagram-por-que-las-papas-fritas…`, `instagram-tu-cafe-tiene-2-calorias…`.
- **Marca:** pregunta del oficio del cliente ("¿Qué pasa si no contestas un WhatsApp en 1 hora?").
- **Motor:** stat, diagram, chart, icon. Sin personaje o con mascota.

## F04 · Caso real / historia verificable — `nuevo`
- **Molde:** fecha o lugar + coste concreto → contexto mínimo → decisión absurda o inesperada → consecuencia → la lección (bisagra "lo que casi nadie sabe") → pregunta.
- **Gancho natural:** "Es [año] y [persona] [decisión que le cuesta X]." / "Este hombre [acción absurda]."
- **Referencia:** `instagram-el-teniente-hiroo-onoda…`, `instagram-por-que-este-hombre-metio-flechas…`, `instagram-se-chocaba-con-los-carros…`.
- **Marca:** el caso ilustra el principio que vende la marca. Datos con fuente en `fuentes.md`, sin inventar.
- **Motor:** character, title-card (año grande), stat, image.

## F05 · Objeto inocente + consecuencia extrema — `nuevo`
- **Molde:** objeto cotidiano en pantalla → consecuencia grave → mecanismo → matiz (cuándo sí, cuándo no) → regla práctica.
- **Gancho natural:** "Es [objeto común]. Y [consecuencia grave]."
- **Referencia:** `instagram-es-el-spray-de-frio…`, `instagram-hay-una-pastilla-legal…`, `instagram-su-efecto-dura-dos-minutos…`.
- **Marca:** objeto del negocio: "Es un botón de 'Enviar'. Y te puede costar el cliente más grande del año."
- **Motor:** icon, image, diagram. Un objeto protagonista, un escenario.

## F06 · Mito vs. realidad ("Error.") — `nuevo`
- **Molde:** creencia común (en boca del público o entre comillas) → "Error." → por qué la gente lo cree → lo que de verdad pasa (dato) → qué hacer → remate en antítesis.
- **Gancho natural:** "Todo el mundo te dice que [X]. Error." / "'[objeción]'. Error."
- **Referencia:** `instagram-deja-de-usar-fable-para-todo…`, `tiktok` "Para que Claude gaste menos, todo el mundo te dice…".
- **Marca:** derriba una creencia que frena la compra ("Una web es cara").
- **Motor:** versus, quote, kinetic, stat.

## F07 · Prohibiciones en tríada — `nuevo`
- **Molde:** "Nunca A. Ni B. Ni C." (0–6 s) → A con su porqué → B → C (la peor) → la regla que lo resume → CTA.
- **Gancho natural:** tríada de prohibiciones concretas.
- **Referencia:** `instagram-nunca-dejes-que-claude-revise…`.
- **Marca:** tres errores del cliente que la marca evita.
- **Motor:** list, icon, kinetic, code/phone.

## F08 · Lista / ranking con promesa — `nuevo`
- **Molde:** orden negativa o promesa + número → ítem 1 → ítem 2 → CTA de seguir a mitad ("ahora viene lo que nadie te cuenta") → ítem 3 (el mejor) → remate.
- **Gancho natural:** "No [hagas X]. Estas [N] [cosas] lo hacen gratis."
- **Referencia:** `tiktok-download-3`, `tiktok-download-15`.
- **Marca:** el ítem 3 es lo que hace la marca, o la marca recomienda los 3 (autoridad).
- **Motor:** list, icon, stat, cta.

## F09 · Por dentro (cómo funciona) — `probado`
- **Molde:** acción cotidiana del espectador → "parece magia, pero son N piezas" → pieza a pieza (una toma cada una) → dónde falla → qué revisar tú.
- **Gancho natural:** escena sensorial en "tú" + promesa de N piezas.
- **Referencia:** `instagram-cualquier-museo-de-30-esquinas…`, piloto `2026-12-05-como-funciona-una-web`.
- **Marca:** experto que explica sin vender. El CTA de oficio va al final.
- **Motor:** diagram, icon, phone, list.

## F10 · Diálogo in medias res — `nuevo`
- **Molde:** pregunta acusadora a un personaje u objeto ("[X], ¿por qué hiciste…?") → respuesta absurda pero lógica → réplica → escalada de réplicas (3) → remate del personaje.
- **Gancho natural:** "[Personaje], ¿por qué [hiciste algo absurdo]?"
- **Referencia:** serie TikTok `tiktok-download-11` a `-14` ("Claude, ¿por qué me llegó un vuelo a Lisboa?").
- **Marca:** el personaje es la herramienta (web, bot, formulario) que se defiende con humor.
- **Motor:** character ×2, phone, quote. Pide **dos voces** (revisar con el diseñador de sonido).

## F11 · Historia con elección A/B (serie) — `nuevo`
- **Molde:** situación en "tú" → dilema → opción A / opción B en pantalla → "comenta A o B" → la siguiente parte abre con "Ganó la B…".
- **Gancho natural:** 2.ª persona + regla rara. En la siguiente parte: resultado de la votación.
- **Referencia:** `instagram-el-revisor-solo-te-da…`, `instagram-la-telecabina…`, `instagram-te-banas…`.
- **Marca:** dilemas reales del dueño de negocio. El final de la serie lleva la lección.
- **Motor:** versus, character, cta. Requiere planear 2–3 partes.

## F12 · Ironía de identidad / "no es tan malo" — `nuevo`
- **Molde:** afirmación que suena a queja → 3 ventajas inesperadas con dato → giro irónico → remate.
- **Gancho natural:** "[Condición que parece mala] no es tan malo."
- **Referencia:** `tiktok` "Nacer en diciembre en México no es tan malo".
- **Marca:** "Tener un negocio pequeño no es tan malo…" y la ventaja que la marca potencia.
- **Motor:** list, stat, character.

## F13 · Objeto narrador — `nuevo` (propuesta propia, sin referencia medida)
- **Molde:** un objeto habla en 1.ª persona ("Soy el celular de Andrés. Vibré once veces hoy y nadie me miró.") → su día → su frustración → cambio → callback con su frase inicial.
- **Gancho natural:** confesión del objeto con cifra.
- **Referencia:** técnica clásica de narrador no humano. Validar con una referencia en `research/bandeja/` antes de darla por `probado`.
- **Marca:** el objeto vive el antes y el después.
- **Motor:** icon/image con cara (revisar con el animador de personajes), phone.

## F14 · Dos caminos (antes/después en paralelo) — `nuevo` (propuesta propia)
- **Molde:** mismo personaje, misma mañana, dos decisiones → pantalla dividida o alternada → divergen en 3 momentos → el final de cada camino → "¿cuál eres tú?".
- **Gancho natural:** "Dos panaderos abren el mismo día. Uno cierra en seis meses."
- **Referencia:** familia "versus" de los resúmenes. Buscar una referencia en la bandeja.
- **Marca:** el camino que gana usa lo que ofrece la marca, sin nombrarla hasta el final.
- **Motor:** versus (necesita versión narrativa: posible brecha del motor).
