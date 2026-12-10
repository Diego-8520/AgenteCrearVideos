# Bitácora — Animador de personajes

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Nada tapa la cara** (2026-12-10): ni el celular (pose `phone` lo sostiene frente al pecho) ni los rótulos (chips junto a la cabeza, x≈0,7, y≈0,34–0,36, nunca sobre los ojos).
- **Sentarse donde la historia lo pide** (Mateo en la cama): `chair: false` y el personaje de pie en el piso frente al mueble, para que quede sentado en su borde; poses `sit-phone` (lee el celular frente a la cara) y `sit-sleep` (cabeza caída, manos en el regazo). Nunca subir `y` para "ponerlo encima" del mueble: flota.
- **La cámara sigue a quien camina:** en planos cerrados el sujeto usa la posición destino del último `toX` ya iniciado (motor); verifica con un still después del paseo.
- **Personajes ilustrados (look cine, 2026-12-10):** cada personaje define `skin`, `hair`, `hairColor`, `color` y `pants` de la paleta `illustration` del brand pack; cara con orejas, iris con brillos, nariz y rubor; sombreado y luz de borde los pone el rig.
- **Objetos-personaje (Diego 2026-12-10, "mejora el diseño del personaje Audio"):** si un objeto habla o actúa, recibe el mismo cuidado que un personaje: volumen, ojos con escleras, pupilas y brillos, cejas que actúan, boca que habla con el audio, rubor, extremidades y estados de ánimo (feliz/triste con párpados, lágrima, postura). Referencia: `nota-voz` en `engine/src/sets/items/narrativa.tsx`.
- **Volumen y actuación** (feedback 2026-12-05 "la animación es muy mala"): rig Toon con 12 principios y boca sincronizada.
- **Identidad por video** (2026-12-06, juez visual): el protagonista nunca repite color + accesorio + vestuario del video anterior; siempre `outfit` y `hold` del oficio (tabla en `animacion-personajes.md`). El lint del storyboard lo comprueba.
- **Un gesto cada 1,5–3 s** y planos variados (entero, medio, detalle).
- **Caras:** nada del color de línea rodeando la boca; revisar de cerca (recorte 360 px) toda cara nueva antes del final (Diego: "la sonrisa de Andrés da miedo").
- **Lo que el cuerpo toca se ve** (silla, mesa, mostrador): `sit`/`type` traen silla automática (Diego: "no hay ninguna silla").
- **El oficio manda la acción:** antes de sentar a alguien, ¿quién se sienta en la vida real? Silla del oficio (`chair: "barberia"`), el protagonista trabaja (pose `cut`), el cliente se sienta con `cape`.
- **Lo que suena se mueve:** puerta → alguien entra caminando; llamada → saca el celular en la palabra; vibración → `shake` (ver `knowledge/sonido-efectos.md`).
- **Composiciones descritas por Diego:** pedir o usar foto de referencia; resolvió en un intento lo que la descripción no.

## Lecciones
- 2026-12-05, prueba-plantilla (feedback de Diego): "la animación de los personajes es muy mala". El stickman de líneas finas solo cambiaba de pose, sin anticipación, sin peso, sin manos ni boca sincronizada, con cuerpo invisible. Regla nueva: personaje con volumen (cabeza grande, torso relleno, extremidades gruesas con manos), actuación con los 12 principios y boca sincronizada a la voz. Ver knowledge/animacion-personajes.md.

- 2026-12-06, rediseño: se añadieron al rig `outfit` (delantal, bata, chaleco, buzo, uniforme) y `hold` (11 objetos, también por pose) en `Toon.tsx`, sin tocar la silla automática que otra sesión estaba ajustando. Pendiente (brecha #13): sets por oficio con el motion designer.

### 2026-12-05 — Rig Toon en piloto 2
- En perfil (facing left/right), poses con brazos arriba (celebrate) cruzan la cara: usar facing "front" para celebrate.
- hair-long con fill = charLine desaparecía en fondo oscuro: ahora pelo con palette[1] + flequillo encima de la cabeza.

### 2026-12-06 — Feedback Diego: "la sonrisa de Andrés da miedo"
- Causa: la barba (`accessory: beard`) se pintaba del color de línea (negro) en forma de media luna, debajo de una boca "happy" grande y rellena de negro → se leían juntas como una sonrisa gigante.
- Arreglo en `Toon.tsx`: barba café (#6b4a33) completa con borde superior recto, dibujada DEBAJO de la boca; boca "happy" más pequeña (±12 px) con lengua rosada. Cambia a todos los personajes con cara "happy".
- Regla: nada del color de línea que rodee la boca; revisar de cerca (recorte 360 px) cualquier cara nueva antes del render final.

### 2026-12-06 — Feedback Diego: "no hay ninguna silla, pero los protagonistas se sientan"
- Las poses `sit` y `type` doblan las piernas en el aire. Ahora `Toon.tsx` dibuja sola una silla (asiento a la altura de la cadera, respaldo detrás) si cualquier pose de la escena es sentada; está toda la escena en la x/orientación de la primera pose sentada. `"chair": false` en el personaje la quita (si el escenario ya trae asiento).
- La silla usa `palette[1]` con línea oscura: sobre el piso oscuro de la marca, el color `ground` no se leía.
- Regla: todo lo que el cuerpo "toca" (silla, mesa, mostrador) tiene que verse; revisar fotogramas de poses sentadas antes del render final.

### 2026-12-06 — Feedback Diego: "si Andrés es barbero, la silla debe ser de barbería y el que está sentado es un cliente"
- La silla tiene que ser la del oficio y el protagonista hace su trabajo, no se sienta porque sí. Antes de usar `sit`/`type`, preguntar: ¿quién se sienta en esta escena en la vida real?
- Motor: `"chair": "barberia"` (pedestal cromado, cojín, cabecero, apoyabrazos, reposapiés); `"empty": true` dibuja solo la silla (la "silla de Mateo vacía" se ve, no solo se dice); pose `cut` (de pie, brazo a la altura del pelo, tijereteo).
- Composición barbero + cliente: cliente sentado con `scale` 0,92, barbero de pie a Δx ≈ 0,24 mirando hacia él; más cerca, la herramienta le tapa la cara. Personajes en x ≥ 0,22 cuando la cámara hace push (si no, se cortan en el borde).

### 2026-12-06 — Feedback Diego (con foto de referencia): "silla de lado, cliente sentado y Andrés en la parte de atrás"
- Composición de barbería que funciona (como la foto): cliente de perfil (`facing: right`, `scale` 0,86) con `"cape": true`, silla `barberia` de perfil (respaldo bajo, sin cabecero para no tapar al barbero), barbero DETRÁS de la silla (en el arreglo va antes que el cliente → se dibuja detrás), a Δx ≈ 0,16, pose `cut` con las manos sobre el pelo.
- Pedir/usar foto de referencia cuando la persona describe una composición: la foto resolvió en un intento lo que la descripción no.

## Actualizaciones

## Fuentes que sigue
- Los 12 principios de animación (Thomas & Johnston)
- The Animator's Survival Kit (R. Williams)
- documentación de Remotion (spring, interpolate)
