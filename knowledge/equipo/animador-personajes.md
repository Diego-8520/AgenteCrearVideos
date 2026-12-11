# Bitácora — Animador de personajes

Memoria viva del rol. La lee antes de trabajar y la actualiza después.

## Reglas vigentes
- **Guía de color** (Diego, 2026-12-06): colores con intención y contraste en elemento, cuadro y video según `knowledge/color.md`; `lint_color` sin avisos o con justificación.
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
- **Marca como firma + doble criterio** (Diego, 2026-12-06, `knowledge/marca-firma.md`): ¿se reconoce la marca sin ahogar el contenido? ¿se sostiene interés, claridad y variedad? ≤ 50 % de poses de frente: usa 3/4 y perfil (`facing`) en diálogos, caminatas y reacciones; nunca la misma pose + orientación 3 escenas seguidas. El acento de marca en el personaje va en un solo detalle (prenda o accesorio), no en todo.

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

- 2026-12-06 · celular-narrador: nuevo actor no humano. `phone` con `mode: "face"`: ojos que parpadean, boca sincronizada con la voz (mismo método de vocales que Toon), `faces` (neutral/happy/sad/worried/sleepy/surprised/proud), `down` (boca abajo con volteo), `counts` (globo de notificaciones), `glow` (destello de pantalla), `messages` como notificaciones (`slot`, `untilWord`) y `set` detrás atenuado (`bgDim`, `phoneScale`, `phoneTop`). Todo se ancla a palabras con `anclar.py`.

- 2026-12-09 · Diego (celular-narrador v2): "Los ojos de cada persona tiene los parpados al contrario." Causa: cejas de Toon con la inclinación invertida (sad/worried bajaban la punta interior). Arreglo: punta interior arriba en sad/worried, abajo en angry, y párpado superior que sigue a la ceja; misma corrección en la cara del celular. Verificar con hoja de caras (projects/_pruebas/caras) cuando se toque la cara.
- 2026-12-09 · hugo-no-vuelve · Diego (textual): "Los personajes parece que estuvieran en el aire, agrega efectos de profundidad a cada escena, los ojos de los personajes se ven muy raros, las líneas negras que dibujan a cada personaje son muy gruesas".
  → Toon: trazo 3,5–5,5 px (antes hasta 9), ojos "frijol" (óvalo oscuro + brillo, sin esclerótica contorneada), párpados emocionales a 42 % para no cerrar el ojo, bigote café delgado (negro se leía como labios), sombra de contacto doble (penumbra difusa + núcleo bajo los pies). Locación: piso que se oscurece hacia cámara + oclusión pared-piso. Revisar cada cara nueva en recorte de 360 px antes del preview.
- 2026-12-09 · hugo-no-vuelve · Diego: "los personajes siguen caminando en el aire". Causa: en exteriores (`outdoor`, horizonte 0,8) el `y` por defecto (0,78) ponía los pies sobre la base de la pared. El motor ahora baja a la acera (horizonte + 0,07) a todo personaje de exterior que pise por encima del suelo. Al revisar, mirar dónde tocan los pies, no solo la sombra.
- 2026-12-09 · hugo-no-vuelve · Diego: "el cuerpo y cabeza se vean un poco mejor, los hombros están por delante de la cabeza. Los ojos se ven raros, agrega más naturalidad". → Toon: cuello visible (26 px) y cabeza apoyada encima, hombros 6 px más abajo (el brazo delantero ya no tapa la barbilla). Ojo natural: blanco con contorno fino, iris café con pupila y 2 brillos, línea de párpado superior, párpado inferior tenue. Sin punta de pestaña (se leía femenina en hombres). Los "ojos frijol" negros tampoco gustaron.
- 2026-12-09 · hugo-no-vuelve · Diego: "No me estás captando la idea. Quiero que los ojos se vean como en un inicio, simplemente organiza los párpados: iban de arriba a abajo y deberían ir horizontal". → CORRIGE las dos entradas anteriores de ojos: se vuelve al ojo ORIGINAL (blanco 12×15 con contorno, pupila negra con brillo). Los ojos frijol y los de iris café quedan DESCARTADOS. Lo único malo eran los párpados en diagonal: ahora el párpado es un borde recto horizontal con línea (triste 9 px, preocupado 6, enojado 8) y la emoción la lleva la ceja. Lección: cuando Diego diga que algo "se ve raro", preguntar o cambiar solo la pieza señalada, no rediseñar todo.
- 2026-12-09 · Diego (textual): "recuerda que todo objeto principal en pantalla debe tener un alto nivel de detalle y buena calidad". → Regla: el objeto principal de cada escena (personaje, celular, fachada, pieza héroe, diagrama) nunca es un bloque plano: volumen, materiales, partes secundarias (botones, bordes, texturas, brillos, sombra de contacto) y contorno limpio. El juez visual lo puntúa (`detalle_objeto`, mínimo 4/5 para aprobar). En personajes: ropa con pliegues/costuras, accesorio y mano con utilería detallada.
