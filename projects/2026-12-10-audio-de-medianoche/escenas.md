# Escenas — "Soy un audio de 38 segundos"

19 tomas en ~56 s (media 2,9 s; algo cambia cada ≤ 3 s). Gancho visual en 3 planos durante los primeros 6 s. Ninguna escena copia el reel: allí todo es una sola toma de tarjetas conectadas; aquí hay personajes, lugares, cortes y una línea de metro.

| # | Frase (ancla) | Plano | Qué se ve | Plantilla / motor |
|---|---|---|---|---|
| 1 | "Soy un audio de treinta y ocho segundos." | primer plano | Negro total. Se enciende una cápsula de onda lima con ojos; sus barras "hablan" con la voz. Abajo, en mono: 0:38. | `character` objeto-onda **(nuevo)** |
| 2 | "…once y cuarenta y siete de la noche." | general | Ventana de un edificio a oscuras en la ciudad; un solo cuadro iluminado. Reloj grande 23:47 que cambia de dígito. | `kinetic` + set `city` |
| 3 | "El estudio de tatuajes ya había cerrado." | medio | Fachada del estudio con la persiana abajo; el letrero se apaga en la palabra "cerrado". | set `storefront` (receta tatuajes **nueva**) |
| 4 | "…pasé por cuatro paradas." | general aéreo | Aparece un mapa de metro: una línea gris con 4 estaciones numeradas; el audio, de vagón, en la salida. | `ruta` **(plantilla nueva)** |
| 5 | "La tercera es la que separa contestar de vender." | detalle | Zoom a la estación 3, que parpadea con un "?" lima; las demás se apagan. **Bucle abierto.** | `ruta` (foco) |
| 6 | "Mateo quiere un tatuaje pequeño…" | medio | Mateo acostado, luz del celular en la cara, mantiene pulsado el botón de grabar; boceto de un tatuaje en su antebrazo. | `character` (pose acostado) |
| 7 | "Otras noches, yo me quedaba aquí. Hasta mañana." | general | El audio, sentado solo en un andén vacío; el reloj del andén corre de 23:47 a 09:00 y se acumula polvo. | set `night` andén **(receta nueva)** |
| 8 | "[pausa] Esta vez no." | primer plano → corte | Silencio. En "no": se encienden las luces del andén y se abren las puertas del vagón. | `kinetic` + sonido de vagón |
| 9 | "Parada uno: me convierten en texto." | medio | Timbre de estación. Las barras de la onda se despliegan en letras: "quiero un tatuaje pequeño… ¿cuándo hay cita?". | `kinetic` (onda → texto) |
| 10 | "Parada dos: entienden qué quiere Mateo." | detalle | La frase pasa por un tamiz y caen tres sellos: TATUAJE PEQUEÑO · CITA · ESTA SEMANA. | `objects` + chips `stamp` |
| 11 | "Parada tres: buscan la respuesta donde el estudio la guarda." | general | La estación 3 es un archivo: dos puertas, una carpeta (Drive) y una agenda (calendario). La línea lima llega a las dos. **Cierra el bucle.** | `objects` (cable, pulsos) |
| 12 | "Los precios, en su Drive. Los horarios libres, en su calendario." | detalle ×2 (`shots`) | Corte 1: la carpeta se abre y aparece "lista de precios". Corte 2: en la agenda se encienden dos huecos libres. | `objects` detalle |
| 13 | "Sin esta parada, un bot solo sabe decir: ya te atendemos." | dividido | Izquierda: burbuja gris "¡Hola! Ya te atendemos", congelada, con un reloj que gira. Derecha: la línea lima sigue. | `versus` |
| 14 | "Parada cuatro: le responden con el precio, dos horarios y un enlace…" | detalle celular | Respuesta en WhatsApp: "Tatuaje pequeño · precio de lista", botones "Jue 4:00 p. m." y "Vie 11:00 a. m.", enlace "Reservar". | `phone` |
| 15 | "Mateo elige el jueves a las cuatro. Y se duerme." | sobre el hombro → medio | Su dedo toca "Jue 4:00"; la pantalla se apaga; Mateo se da la vuelta y se duerme. | `character` + `phone` |
| 16 | "A las nueve, el tatuador no encuentra un audio pendiente." | general → medio | Amanecer (`marca-claro`). Estudio abierto, el tatuador con su café abre el celular: "0 pendientes". | `character`, set estudio de día |
| 17 | "Encuentra una cita en la agenda." | detalle | Un bloque "JUE 4:00 · Mateo · tatuaje pequeño" cae en el calendario con un sello. | `objects` / `stamp` |
| 18 | "La diferencia no es contestar rápido. Es dejar al cliente un paso más cerca." | kinético | "CONTESTAR RÁPIDO" se tacha; entra "UN PASO MÁS CERCA" con el cuadrado-cursor lima de la marca. | `kinetic` (marca) |
| 19a | "Yo era un audio de treinta y ocho segundos. Ahora soy una cita el jueves." | primer plano | **Callback:** la cápsula de onda se pliega y se convierte en el bloque "JUE 4:00"; el 0:38 pasa a 4:00. | `character` objeto → `objects` |
| 19b | "Estas paradas se construyen. ¿Armamos las de tu negocio?" | — | Tarjeta CTA de marca + @dalejandromunoz. | `cta` |

## Reparto de plantillas (lint: ninguna > 40 %, mínimo 4)
objects 5 · character 5 · kinetic 4 · ruta 2 · phone 2 · versus 1 · cta 1 → máximo 26 %, 7 plantillas.
Planos: primer plano, general, medio, detalle, sobre el hombro y dividido (6 tipos).

## Lo que el motor no tiene (añadir como plantillas reutilizables tras tu aprobación)
1. **`ruta`**: línea con N estaciones, un viajero que avanza y foco por estación. Sirve para cualquier explicación por pasos.
2. **Personaje-objeto "onda"**: cápsula con ojos y barras que hablan en sincronía con la voz (F13 lo pide desde el catálogo).
3. **Recetas de locación**: estudio de tatuajes (de noche cerrado y de día abierto) y andén de metro.
4. **Pose acostado** para `character`.
