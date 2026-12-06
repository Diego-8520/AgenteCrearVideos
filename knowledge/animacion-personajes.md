# Animación de personajes — reglas del equipo

Nace del feedback "la animación de los personajes es muy mala". El objetivo no es cambiar de pose: es **actuar** la emoción del guion.

## Diseño del personaje (rig `Toon`, engine/src/characters/Toon.tsx)
- Proporción "cabezón": cabeza ≈ 40 % del alto, torso relleno en forma de gota, brazos y piernas gruesos tipo manguera (curvas bezier, no segmentos rígidos), manos redondas, pies tipo zapato.
- Contorno grueso del color de tinta del estilo; relleno plano; un color de vestuario identitario por personaje (`color`) + accesorio fijo (`accessory`). Así se reconoce en cada escena.
- Ojos grandes con pupila que mira a un objetivo (`look`), cejas que actúan la emoción, boca con formas por vocal.

## Los 12 principios aplicados en código
| Principio | Implementación |
|---|---|
| Squash & stretch | el cuerpo se aplasta al aterrizar/al llegar a una pose y se estira al anticipar (escala Y/X conservando volumen) |
| Anticipación | antes de cada pose nueva, 4 cuadros en dirección contraria |
| Staging | personaje de 3/4 hacia el otro o hacia cámara; nunca dos personajes tapándose |
| Pose a pose + overshoot | transición con `spring` (rebota levemente al llegar) |
| Seguimiento y solapamiento | cabeza y manos llegan 2–3 cuadros después que el torso; accesorios con inercia |
| Slow in / slow out | todas las transiciones con spring o easing, nunca lineales |
| Arcos | las manos viajan en arco (bezier) entre poses |
| Acción secundaria | respiración, parpadeo (cada 2,5–4 s, aleatorio con semilla), micro-movimiento de cabeza |
| Timing | gestos de habla cada ~0,6 s sincronizados a palabras de `voz.json` |
| Exageración | expresiones marcadas: ojos grandes en sorpresa, cuerpo hundido en tristeza |
| Dibujo sólido | contornos consistentes, sin deformar al rotar |
| Atractivo | formas redondeadas, silueta legible en negro puro |

## Sincronía labial
La boca se abre según las palabras de la voz (`voz.json`): abierta en vocales, cerrada entre palabras; formas A/E/O/U/M por letra dominante de la sílaba. Solo habla el personaje con `talking: true` o la pose `talk` durante su línea.

## Actuar emociones (mapa rápido)
| Emoción | Cuerpo | Cara |
|---|---|---|
| Orgullo/felicidad | pecho afuera, barbilla arriba, brazos abiertos | ojos curvos, sonrisa amplia |
| Preocupación | hombros arriba, manos juntas, peso atrás | cejas en ángulo, boca pequeña |
| Tristeza/derrota | torso caído, cabeza baja, brazos colgando | cejas caídas, ojos medio cerrados |
| Sorpresa | salto atrás, brazos arriba | ojos y boca enormes |
| Decisión | paso adelante, puño cerrado | cejas bajas, boca firme |
