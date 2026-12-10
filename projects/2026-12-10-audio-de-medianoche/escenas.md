# Escenas v2 — "Soy un audio de 38 segundos" (voz medida: 64 s)

Cambios frente a v1 (feedback de Diego, 2026-12-10): gancho con la venta en riesgo, parada cinco (el sistema verifica, aparta la cita y confirma) y CTA sobre los mensajes sin responder.

| # | Frase (ancla) | Plano | Qué se ve | Plantilla / motor |
|---|---|---|---|---|
| 1 | "Soy un audio de treinta y ocho segundos." | primer plano | Negro. Se enciende la cápsula de onda lima con ojos; sus barras hablan. En mono: 0:38. | `character` objeto-onda **(nuevo)** |
| 2 | "Si nadie me responde antes de las nueve…" | detalle | Un temporizador 09:00 aparece sobre la onda y empieza a descontar; la onda tiembla un poco. | `kinetic` (cuenta regresiva) |
| 3 | "…Mateo se tatúa en otro estudio." | medio | **La pérdida, visible:** en la calle de enfrente se enciende el letrero de un estudio rival "ABIERTO 9 a. m." y en la agenda de ese estudio aparece "Mateo". | set `street` (dos fachadas) |
| 4 | "Me grabaron a las once y cuarenta y siete, con el estudio cerrado." | general | La ciudad a oscuras; 23:47 cambia de dígito; la persiana del estudio de Diego está abajo. | `kinetic` + set `storefront` (receta tatuajes **nueva**) |
| 5 | "Pasé por cinco paradas." | general aéreo | Mapa de metro: una línea gris con 5 estaciones numeradas; el audio, de vagón, en la salida. | `ruta` **(plantilla nueva)** |
| 6 | "La tercera es la que separa contestar de vender." | detalle | Zoom a la estación 3, que parpadea con un "?" lima; las demás se apagan. **Bucle abierto.** | `ruta` (foco) |
| 7 | "Mateo pregunta por un tatuaje pequeño y una cita." | medio | Mateo acostado, luz del celular en la cara, mantiene pulsado grabar; boceto en su antebrazo. | `character` (pose acostado) |
| 8 | "Otras noches me quedaba aquí. Y el cliente reservaba en otro lado." | general | El audio solo en un andén vacío; el reloj corre de 23:47 a 09:00; detrás, un tren con "Mateo" se va a la otra línea (la del rival). | set `night` andén **(receta nueva)** |
| 9 | "[pausa] Esta vez no." | primer plano → corte | Silencio; en "no" se encienden las luces del andén y se abren las puertas del vagón. | `kinetic` + sonido de vagón |
| 10 | "Parada uno: me convierten en texto." | medio | Timbre de estación. Las barras de la onda se despliegan en letras: "tatuaje pequeño… ¿cuándo hay cita?". | `kinetic` (onda → texto) |
| 11 | "Parada dos: entienden qué quiere." | detalle | La frase pasa por un tamiz y caen tres sellos: TATUAJE PEQUEÑO · CITA · ESTA SEMANA. | `objects` + `stamp` |
| 12 | "Parada tres: buscan en lo que el estudio ya usa. Precios en Drive. Horarios libres en el calendario." | general → detalle ×2 | La estación 3 es un archivo con dos puertas: la carpeta (aparece "lista de precios") y la agenda (se encienden dos huecos). La línea lima llega a las dos. **Cierra el bucle.** | `objects` (cable, pulsos) + `shots` |
| 13 | "Sin esta parada, un bot solo dice: ya te atendemos." | dividido | Izquierda: burbuja gris "¡Hola! Ya te atendemos", congelada, con un reloj girando. Derecha: la línea lima sigue. | `versus` |
| 14 | "Parada cuatro: le responden con precio y dos horarios." | detalle celular | WhatsApp: "Tatuaje pequeño · precio de lista" + botones "Jue 4:00 p. m." y "Vie 11:00 a. m.". | `phone` |
| 15 | "Mateo toca el jueves a las cuatro." | sobre el hombro | Su dedo toca "Jue 4:00"; el botón se ilumina en lima. | `phone` + `character` |
| 16 | "Parada cinco: verifican que siga libre…" | detalle | **El paso que faltaba, 1/3:** en el calendario del estudio, el hueco del jueves 4:00 se revisa con un barrido y queda una marca ✓ "libre". | `objects` (calendario) |
| 17 | "…apartan la cita en el calendario…" | detalle | **2/3:** un bloque "JUE 4:00 · Mateo · tatuaje pequeño" cae en el hueco y se bloquea con un candado; el hueco ya no se puede ofrecer a otro. | `objects` + `stamp` |
| 18 | "…y le envían la confirmación. Mateo lee 'confirmada' y se duerme." | detalle → medio | **3/3:** al celular de Mateo llega "Cita confirmada · jueves 4:00 p. m. · dirección"; la pantalla se apaga y Mateo se da la vuelta. | `phone` + `character` |
| 19 | "A las nueve, el tatuador no tiene un audio pendiente. Tiene la cita en su agenda." | general → detalle | Amanecer (`marca-claro`). El tatuador con su café abre el celular: chats "0 pendientes"; luego, la agenda con el bloque de Mateo. El letrero del rival, al fondo, sin Mateo. | `character`, set estudio de día |
| 20 | "Yo era un audio de treinta y ocho segundos. Ahora soy una cita el jueves." | primer plano | **Callback:** la onda se pliega en el bloque "JUE 4:00"; el 0:38 pasa a 4:00. | `character` objeto → `objects` |
| 21 | "¿Cuántos audios esperan en tu WhatsApp hasta mañana?" | general | **El problema del espectador:** una pantalla de chats con varias burbujas de audio grises y sus duraciones (0:12, 0:41, 0:08…), todas "sin responder", con la hora 23:47 arriba. | `phone` |
| 22 | "Conecto tu WhatsApp con tu agenda para que se respondan y se agenden de noche. Hablemos." | — | Las burbujas grises se vuelven lima una por una y entran a una agenda; tarjeta CTA de marca: "Hablemos" + @dalejandromunoz + cuadrado-cursor. | `objects` → `cta` |

## Reparto de plantillas (lint: ninguna > 40 %, mínimo 4)
objects 7 · phone 5 · character 5 · kinetic 4 · ruta 2 · versus 1 · street/cta 1 → máximo 32 %, 7 plantillas.
Planos: primer plano, general, medio, detalle, sobre el hombro y dividido (6 tipos).

## Lo que el motor no tiene (se añade como plantillas reutilizables)
1. `ruta`: línea con N estaciones, viajero y foco por estación.
2. Personaje-objeto "onda": cápsula con ojos y barras sincronizadas con la voz.
3. Recetas de locación: estudio de tatuajes (cerrado de noche y abierto de día), estudio rival en la misma calle y andén de metro.
4. Pose acostado para `character`.
5. Calendario como pieza de `objects` (hueco libre, barrido de verificación, bloque con candado).
