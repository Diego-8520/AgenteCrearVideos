# Look — tienda-ropa-web

Formato: F07 prohibiciones en tríada · Tono: desafiante · Anterior: marca-cabezon · barberia · character 38 %.

## Variante de marca
Escenas de pantalla (chats, catálogo, web, dato) en `marca-ui`; escenas de tienda en `marca` (en las muestras es la que mejor lee la cara y el material; `marca-neon` satura de lima y queda descartada). Nunca `marca-cabezon` (anterior).

## Protagonista
Sin protagonista con nombre. La clienta aparece de 3/4 o espalda con el celular; la dueña de la tienda solo en manos/espalda detrás del mostrador.
Protagonista: warm · hair-long · coat · phone
(clienta; distinto a Hugo: cold · mustache · hoodie · phone)

## Metáfora visual central
Cada prohibición es una **etiqueta de precio colgando de una prenda** que se voltea: por delante la frase ("PRECIO POR INTERNO"), por detrás lo que le cuesta a la clienta (tarea, ilusión rota, trabajo). Callback: en el cierre la etiqueta muestra precio, talla y stock reales dentro de la web.

## Mundo
Locación: tienda-ropa
- `tienda-ropa` (receta nunca usada como mundo principal): madera, tablas, perchero, maniquíes, espejo, mostrador. Ambiente `hogar` (día) para prohibición 1-2.
- Chat de WhatsApp/Instagram en `phone` (15 fotos oscuras, 40 chats) con ambiente `tecno` de noche (las diez de la noche).
- Web del catálogo en `phone`/`objects` con tarjetas claras sobre fondo profundo (explicativo).
- Objeto principal con alto detalle: perchero y maniquí (tela con pliegues, costuras, etiqueta), celular con UI real (memoria: juez `detalle_objeto` ≥ 4).

## Color script
| Acto | Desde | Color | Fuerza | Emoción |
|---|---|---|---|---|
| Gancho: tríada | 0 | muted | 0.12 | reconocimiento |
| Prohibición 1 (día → noche) | "Precio por interno" | cold | 0.14 | espera |
| Prohibición 2 | "¿Qué talla" | muted | 0.12 | ilusión rota |
| Bucle + prohibición 3 (chat noche) | "Pero ninguna" | cold | 0.18 | saturación |
| Dato | "Más del setenta" | highlight | 0.12 | revelación |
| Solución web | "Una página" | warm | 0.12 | alivio |
| CTA | "Comenta" | signal | 0.16 | firma |

Respiro visual: plano detalle del perchero vacío en la talla M (≈1 s), sin texto.
Peso de marca: alto en etiquetas-frase, UI del celular, dato y firma; medido en la tienda (madera, tela con color local por prenda, sin baño de un tono). Cierre con `signature` sobre la etiqueta del maniquí (no plantilla `cta`, que tampoco usó el anterior… rotar).
