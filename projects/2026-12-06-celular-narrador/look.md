# Look — celular-narrador

Formato: F13 objeto narrador · Tono: humor resignado · Últimos 3 looks: marca · shop · character / marca(+marca-ui) · fachada · versus / marca-cabezon · salon/hogar/fachada · character

## Variante de marca
Candidatas (muestras): `marca-claro` (nunca usada; luz de día en la empanadería) y `marca-neon` (nunca usada; la noche de las 11:47). Plan: base `marca-claro`; el acto de noche en `marca-neon` como `style` por escena; explicación del dato en `marca-ui`.

## Protagonista
El protagonista es el celular (narrador con cara: pantalla = cara, dos ojos + boca simple que sigue la voz). El dueño ("tú") casi nunca de frente: manos, espalda, perfil, 3/4.
Protagonista: warm · cap · apron · none

## Metáfora visual central
El celular boca abajo sobre el mostrador = una voz tapada. Cada vibración es una puerta que se cierra (un cliente que sale de cuadro). Al final, boca arriba y la pantalla encendida "atiende".
Motivo: el reloj de pared marca 7:10 → 12:30 → 11:47 (la hora cambia entre actos); callback: el contador "23" de vibraciones.

## Mundo
Locación: empanaderia · azulejo · liso
Receta nueva (`empanaderia`): azulejo + piso liso, ambiente `dia` (nunca usado en el registro). Nada de tienda oscura: por la mañana luz blanca; de noche la misma locación apagada, solo la pantalla ilumina (neon).

## Color script
| Acto | Desde (s) | Color | Fuerza | Emoción |
|---|---|---|---|---|
| Gancho (celular boca abajo vibra) | 0 | signal | 0.2 | curiosidad |
| Mañana 7:10 | 8 | warm | 0.14 | rutina, luz de día |
| Almuerzo 12:30 | 18 | muted | 0.16 | caos, manos ocupadas |
| Noche 11:47 | 32 | cold | 0.22 | soledad, la pantalla es la única luz |
| Dato HBR | 48 | highlight | 0.2 | asombro (UI clara sobre fondo profundo) |
| Giro: el celular contesta | 58 | warm | 0.18 | alivio |
| Callback + firma | 70 | signal | 0.22 | firma |

Respiro visual: tras "A las seis le respondiste…" plano general vacío del local de madrugada, sin texto, 1,5 s.
Peso de marca: alto en el contador de vibraciones, la placa del dato y la firma `signature` en la carcasa; medido en el local (color local: azulejo blanco-verde, madera, vitrina dorada de empanadas).

## Composición y cámara
Plantilla dominante `phone`/`objects` ≤ 40 %; `character` solo para manos/espalda del dueño. Planos: detalle del celular (cara) ↔ general del local ↔ primer plano del reloj. Picado sobre el celular boca abajo (está "aplastado"); contrapicado cuando contesta solo.

## Brechas del motor
1. Celular con cara (ojos + boca con lipsync) y estado boca abajo/boca arriba → prop reutilizable (`face`, `faceDown`) en la escena `phone` y en la pieza `telefono`.
2. Contador de vibraciones (puede salir de `stat` o `popup`).
