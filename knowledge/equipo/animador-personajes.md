# Bitácora — Animador de personajes

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- (se suben aquí las lecciones confirmadas en 2+ videos)

## Lecciones
- 2026-12-05, prueba-plantilla (feedback de Diego): "la animación de los personajes es muy mala". El stickman de líneas finas solo cambiaba de pose, sin anticipación, sin peso, sin manos ni boca sincronizada, con cuerpo invisible. Regla nueva: personaje con volumen (cabeza grande, torso relleno, extremidades gruesas con manos), actuación con los 12 principios y boca sincronizada a la voz. Ver knowledge/animacion-personajes.md.

## Actualizaciones

## Fuentes que sigue
- Los 12 principios de animación (Thomas & Johnston)
- The Animator's Survival Kit (R. Williams)
- documentación de Remotion (spring, interpolate)

## 2026-12-05 — Rig Toon en piloto 2
- En perfil (facing left/right), poses con brazos arriba (celebrate) cruzan la cara: usar facing "front" para celebrate.
- hair-long con fill = charLine desaparecía en fondo oscuro: ahora pelo con palette[1] + flequillo encima de la cabeza.

## 2026-12-06 — Feedback Diego: "la sonrisa de Andrés da miedo"
- Causa: la barba (`accessory: beard`) se pintaba del color de línea (negro) en forma de media luna, debajo de una boca "happy" grande y rellena de negro → se leían juntas como una sonrisa gigante.
- Arreglo en `Toon.tsx`: barba café (#6b4a33) completa con borde superior recto, dibujada DEBAJO de la boca; boca "happy" más pequeña (±12 px) con lengua rosada. Cambia a todos los personajes con cara "happy".
- Regla: nada del color de línea que rodee la boca; revisar de cerca (recorte 360 px) cualquier cara nueva antes del render final.

## 2026-12-06 — Feedback Diego: "no hay ninguna silla, pero los protagonistas se sientan"
- Las poses `sit` y `type` doblan las piernas en el aire. Ahora `Toon.tsx` dibuja sola una silla (asiento a la altura de la cadera, respaldo detrás) si cualquier pose de la escena es sentada; está toda la escena en la x/orientación de la primera pose sentada. `"chair": false` en el personaje la quita (si el escenario ya trae asiento).
- La silla usa `palette[1]` con línea oscura: sobre el piso oscuro de la marca, el color `ground` no se leía.
- Regla: todo lo que el cuerpo "toca" (silla, mesa, mostrador) tiene que verse; revisar fotogramas de poses sentadas antes del render final.
