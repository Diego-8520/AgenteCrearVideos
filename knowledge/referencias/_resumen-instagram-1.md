# Resumen lote Instagram 1 (19 Reels virales de animación)

> Reglas sacadas de 19 fichas `instagram-*.md`. Son referencias de forma y estructura: no se copia el contenido. Las alturas son fracción del alto del frame (0 = arriba, 1 = abajo).

## 1. Métricas por vídeo

| # | slug (corto) | dur. (s) | cortes/min | toma media (s) | cámara % | palabras/s | estilo |
|---|---|---|---|---|---|---|---|
| 1 | 1-palta-al-dia… | 46,5 | 16,77 | 3,31 | 18,0 | 3,05 | 2.5D ilustración comida |
| 2 | aprieta-una-marraqueta… | 48,0 | 3,75 | 11,98 | 13,2 | 2,91 | 2.5D ilustración comida |
| 3 | aqnu-0zv9… (diciembre MX) | 71,1 | 11,81 | 4,73 | 39,4 | 3,35 | papercraft flat |
| 4 | aqoh… (Club Neurona MDMA) | 47,8 | 3,77 | 11,92 | 0,0 | 3,27 | neón oscuro (Club Neurona) |
| 5 | aqpw… (4 edificios) | 46,2 | 9,09 | 5,76 | 85,8 | 3,06 | stickman cabezón |
| 6 | casi-un-tercio… (Benford) | 55,2 | 3,26 | 13,78 | 28,9 | 2,91 | 3D infografía |
| 7 | coges-el-ultimo-taxi… | 118,8 | 12,63 | 4,57 | 30,1 | 2,78 | low-poly 3D terror |
| 8 | cualquier-museo-de-30… | 60,6 | 1,98 | 20,14 | 43,9 | 2,75 | 3D isométrico toy |
| 9 | deja-de-mirar-a-claude… | 50,5 | 15,46 | 3,60 | 34,4 | 3,41 | UI-mockup sobre mesa |
| 10 | deja-de-usar-fable… | 53,7 | 6,71 | 7,65 | 31,9 | 3,23 | UI-mockup sobre mesa |
| 11 | el-agua-subio… (cueva) | 74,1 | 17,81 | 3,22 | 73,9 | 2,35 | personajes Cyanide + 3D cel-shaded |
| 12 | el-revisor… (tren, parte 1) | 112,5 | 12,80 | 4,50 | 54,7 | 2,77 | low-poly 3D terror |
| 13 | el-teniente-hiroo-onoda | 122,4 | 0,98* | 40,74* | 82,4 | 2,66 | stickman cabezón |
| 14 | es-el-spray-de-frio… | 49,4 | 2,43* | 16,43* | 0,0 | 3,79 | neón oscuro (Club Neurona) |
| 15 | este-hombre-entraba… | 76,4 | 27,51 | 2,12 | 89,0 | 3,35 | stickman cabezón (sitcom) |
| 16 | este-millonario-vive… | 62,8 | 6,69* | 7,83* | 78,9 | 2,87 | stickman cabezón |
| 17 | hay-una-pastilla-legal… | 60,1 | 0,00* | 60,09* | 0,0 | 3,84 | neón oscuro (Club Neurona) |
| 18 | la-telecabina-se-para… | 116,0 | 8,79 | 6,44 | 30,4 | 3,00 | low-poly 3D terror |
| 19 | miras-por-la-rendija… (parte 2) | 112,5 | 0,00* | 112,5* | 8,4 | 2,91 | low-poly 3D terror |

\* **El detector se queda corto**: no ve los fundidos cruzados (Onoda, millonario), los cambios sobre fondo negro fijo (Club Neurona) ni los planos oscuros parecidos (rendija). El cambio visual real en esos vídeos va cada **~1,5–3 s**.

**Medianas (19 vídeos):** duración **60,6 s** · cortes/min **6,7** (real ≥ 12) · toma media **7,65 s** (mediana de medianas 4,6 s) · cámara en movimiento **31,9 %** · **3,0 palabras/s** · brillo 0,26.

Dos tipos de vídeo según la duración:
- **Explicadores**: 46–63 s, mediana ~50 s.
- **Historias** (terror, Onoda, este-hombre): 74–122 s.

## 2. Familias de estilo (cuántos vídeos)

| Familia | n | Vídeos | Rasgos medibles |
|---|---|---|---|
| **Stickman cabezón 2D** (cabeza blanca enorme, cuerpo óvalo de color, contorno negro, fondos cartoon) | 4 | aqpw, Onoda, este-hombre, millonario | cámara 79–89 % (push-in 2,7–4,6 %/s), 1 palabra por subtítulo a ~0,65, fundidos cruzados, iconos y carteles pop-up |
| **Low-poly 3D terror** (@paralisisaldormir) | 4 | taxi, revisor, telecabina, rendija | 112–119 s, brillo 0,13–0,19, 2,8–3,0 p/s, 24–30 pausas, tarjetas A/B + "Sígueme para ver cómo sigue" |
| **Neón oscuro "Club Neurona"** | 3 | aqoh, spray, pastilla | cámara 0 %, brillo 0,08–0,17, 3,3–3,8 p/s, mascota cerebro, título pixel arriba, CTA "próximo episodio" |
| 2.5D ilustración de comida | 2 | palta, marraqueta | sin personajes; los objetos aparecen cuando se nombran |
| 3D infografía / toy isométrico | 2 | Benford, museo | un solo escenario que cambia de estado, color = significado |
| UI-mockup sobre mesa de madera | 2 | 2× @carlosai_ | micro-movimientos de 0,4 s (zoom-out 25–29 %), sellos inclinados, CTA de seguir a mitad |
| Papercraft flat | 1 | aqnu | capítulos por edad, el más parecido a nuestro `character` |
| Cabezón tipo Cyanide sobre 3D cel-shaded | 1 | cueva | sin subtítulos, ruleta de apertura, mapa en corte transversal |

**Las más cercanas a nuestro motor:** stickman cabezón (4), Club Neurona (3) y UI-mockup (2). Son 9 de 19.

## 3. Patrones de gancho (con ejemplos literales)

1. **"Este [arquetipo] + logro o decisión imposible + paradoja"** (4)
   - "Este tipo es dueño de cuatro edificios… y nunca sacó un dólar de su bolsillo."
   - "Este millonario vendió su residencia y ahora vive todo el año en cruceros… porque le sale muchísimo más barato."
   - "Todas las noches, este hombre entraba a una casa y movía cada mueble 3 centímetros a la izquierda."
2. **Segunda persona + situación cotidiana que falla + regla rara** (4, terror)
   - "Coges el último taxi del aeropuerto y el taxímetro no marca euros. Marca una cuenta atrás."
   - "Coges el último tren nocturno y el revisor te da una norma muy rara."
   - "La telecabina se para a mitad de la montaña y por el cable viene algo corriendo hacia vosotros, a cuatro patas."
3. **Objeto inocente + consecuencia extrema o paradoja** (3, Club Neurona)
   - "Es el spray de frío de los masajistas del fútbol. Y en una fiesta puede parar tu corazón."
   - "Hay una pastilla legal que hace lo mismo que la cocaína, y es precisamente por eso por lo que funciona como medicina."
   - "Hay una droga que te hace querer abrazar a desconocidos, y tu cerebro te lo cobra el martes."
4. **Pregunta "¿Qué pasa si…?" / "¿Sabías que…?" con número** (4)
   - "¿Qué pasa si comes palta todos los días? Mil personas lo probaron."
   - "¿Sabías que cualquier museo de 30 esquinas se vigila entero con 10 guardias?"
   - "¿Sabías que casi un tercio de los números… empiezan por uno?"
   - "¿Por qué comer mucho pan engorda?…"
5. **Fecha + coste en años** (1): "Es 1944 y un hombre recibe una orden que va a destruirle 30 años de vida."
6. **Objeción del público entre comillas + "Error."** (1): "Fable no lo uso, que me fundo el límite en una tarde. Error."
7. **Resultado deseable + N pasos** (1): "6 Claudes trabajando a la vez y se llevan desde el móvil."
8. **Episodio de serie**:
   - Abrir con la votación anterior: "Ganó la B…"
   - Ritual de apertura: "¡Gírala, gírala!…"
9. **Ironía de identidad** (1): "Nacer en diciembre en México no es tan malo."

Lo que se repite en los ganchos:
- Hay un número concreto en la frase de gancho en **7 de 19** (mil personas, 4 edificios, 1/3, 30 esquinas/10 guardias, 6 Claudes, 30 años, 3 cm). Casi todos los demás meten uno antes de los 20 s (12 grados, 80 metros, 30:00, 1954…).
- El gancho dura 3–8 s.
- La voz arranca en 0,0 s en 17 de 19; en los otros 2 hay como mucho 0,5 s de negro.
- Bisagra a mitad de vídeo: **"Lo que casi nadie sabe"** (3 de 3 Club Neurona) o una pregunta puente ("¿Cómo le hace exactamente?", "¿Su secreto?").

## 4. Convenciones de subtítulos

| Sistema | n | Posición | Forma |
|---|---|---|---|
| **Karaoke arriba** | 10 | **~0,17–0,19** | 1–8 palabras, 1–2 líneas. Lo ya dicho en gris, la palabra activa en blanco bold, la palabra clave en caja de color: azul (comida/infografía), negra con marquitas de esquina (terror) o naranja rellena (UI) |
| **Una palabra en el cuerpo** | 4 | **~0,62–0,68** | Una sola palabra en MAYÚSCULAS, bold cursiva con contorno negro, en amarillo (aqpw, Onoda) o blanco (este-hombre, millonario). Encima, titular-dato con número grande + subtítulo pequeño a ~0,08–0,12 |
| **Frase completa + mascota** | 3 | **~0,65** | Frase acumulada, blanco pequeño; palabra activa en caja rosa o cian, alternando por frase; mascota a la izquierda; etiqueta-título en fuente pixel a ~0,17 que cambia por bloque |
| Mayúsculas abajo | 1 | ~0,80 | Palabra clave en amarillo (aqnu) |
| Sin subtítulos | 1 | — | Cueva. Peor práctica del lote |

Otros datos de texto:
- **Marca de agua** persistente a ~0,72 en los 4 de terror. Los demás no tienen marca visible.
- **Tildes rotas** ("DéCADAS", "MAñANA") en 3 vídeos stickman: usar una fuente con tildes.
- El texto diegético (cintas, carteles, calendarios, marcadores, móviles) hace de rótulo en 12 de 19.

## 5. Reglas de cámara (con números)

- **Stickman cabezón**:
  - Cámara en movimiento **79–89 %** del tiempo.
  - **Push-in lento de 2,7–4,6 %/s** en casi todas las tomas; en este-hombre se suma un paneo (78,6 %).
  - Transición: fundido cruzado de ~0,5 s.
- **Club Neurona / neón**:
  - **Cámara 0 %.**
  - El movimiento lo hacen los elementos: pop, pulso, cambio de color, gráficos que se dibujan.
  - Cambio visual cada ~2 s.
- **UI-mockup**:
  - Movimiento 32–34 % del tiempo, en **micro-tramos de ~0,43 s**, sobre todo **zoom-out (25–29 %)** cada vez que entra una tarjeta.
  - Nunca hay un tramo de más de 2 s.
- **Terror low-poly**:
  - Movimiento 30–55 %.
  - Push-in lento de **~1,4–1,6 %/s** hacia puertas, marcadores y caras; mediana de toma ~2,8–3,2 s.
  - Una excepción en el lote: la rendija, con 8 % de movimiento y planos fijos largos.
- **Infografía 3D**:
  - Movimiento 29–44 %.
  - Zoom a una región y vuelta al plano general (~1,6 %/s).
- **Todo el lote**:
  - Mediana de cámara en movimiento: **31,9 %**.
  - Cortes rápidos (**≥15 cortes/min**) en palta, carlosai, cueva y este-hombre (**27,5/min**, toma de 2,1 s): son los de ritmo más alto.

## 6. Top 10 reglas que podemos reproducir

1. **Número concreto en el gancho y en pantalla** (7/19 en la frase de gancho, casi todos antes de 20 s). Se dice pronto y aparece como `stat` u `overlay`.
2. **Voz desde 0,0 s y gancho de ≤ 8 s**. Fórmula: "este [arquetipo] + paradoja", "objeto inocente + consecuencia extrema" o "tú + situación que falla".
3. **Un elemento gráfico cada 1,5–3 s** aunque no haya corte: icono, chip, número o cartel que salta justo al nombrarlo (sincronizado con `words.json`).
4. **Subtítulos karaoke** con palabra activa resaltada y palabra clave en caja de color.
   - Formato A: arriba a ~0,18.
   - Formato B: una palabra a ~0,65 encima del personaje.
   - Nunca sin subtítulos.
5. **Stickman + push-in lento constante** (`camera.move: push`, ~3 %/s) con **fundido cruzado** entre escenas. Es la estética viral más cercana a la nuestra.
6. **Explicador neón con cámara fija**: un icono central que cambia de estado (corazón rojo → hielo → gris) y una etiqueta-título arriba por bloque.
7. **Bisagra a mitad** ("Lo que casi nadie sabe…", "¿Cómo le hace exactamente?") hacia el 45–55 % del vídeo.
8. **Cierre en tríada o con frase-etiqueta** ("Un frío que quema. Un apagón de un minuto. Y un corazón que puede no aguantar." / "Lo llaman jubilarse en alta mar.").
9. **CTA de serie**: "Sígueme, en el próximo: [tema concreto]" o un dilema A/B con "Sígueme para ver cómo sigue". Alternativa UI: CTA de seguir hacia el 40 %. Seis de los 19 no tienen CTA, así que se puede mejorar.
10. **Color = significado, siempre igual**: rojo = gasto/peligro, verde = ahorro/medicina, amarillo = titular o atención, naranja = marca/acción. Se aplica a sellos, números y barras.

## 7. Lo que le falta al motor (por prioridad)

1. **Pop-ups sincronizados con la palabra** (icono, chip o cartel sobre o junto al personaje, varios a la vez, entrada con rebote). Base de 3 familias (9 vídeos).
2. **Subtítulos karaoke configurables**: posición 0,18 / 0,65, modo una palabra o frase acumulada, gris → blanco, caja de color en la palabra clave (azul, negra con esquinas, naranja, rosa/cian alternos).
3. **Titular-dato superior** (número grande + subtítulo, color según significado) encima de una escena con personaje.
4. **Gráficos animados**:
   - curvas o líneas que se dibujan con un contador en el eje (2 series + línea de referencia);
   - barra horizontal de progreso;
   - lista con columna de precio y fila TOTAL;
   - calendario con días tachados.
5. **Mockup de móvil**: pantalla de bloqueo con notificaciones que se apilan, chat con burbujas que entran o se borran, llamada entrante. Aparece en 5 vídeos (terror ×3, carlosai ×2).
6. **Tarjetas de elección A/B temáticas** (billete, ticket, con miniatura), resaltadas al leer cada opción, más la plantilla "resultado de votación" (Ganó la B) para series.
7. **Props sostenidos y accesorios nuevos**:
   - props: cartel, pizarra, bate, maletas, llave, cofre de billetes, espada, rifle, móvil;
   - accesorios: antifaz, bigote, gorra militar, moño;
   - caras: ojos en espiral, lágrimas.
8. **Fundido cruzado entre escenas + push-in continuo por toma** (combinado con pan). Además, escala de plano por toma: detalle, primer plano de cara, plano general.
9. **Sello inclinado con golpe** (colores con significado) y **tachado animado** sobre un icono o un precio.
10. **Marcador digital de 7 segmentos / cuenta atrás mm:ss** como plano-motivo (soporte de formato mm:ss en `stat`).
11. **Mascota fija junto al subtítulo** y **marca de agua persistente** (handle a ~0,72).
12. **Escenarios nuevos**: salón sitcom con muebles que se mueven, selva/playa, cubierta de crucero, ciudad de rascacielos, ladera nevada de noche, mesa de madera con objetos en el borde.
13. **Más de 3 personajes** (multitudes y familias de 4–8) y un **cambio de estado sobre el mismo dibujo** sin corte (capas que se activan con el tiempo).
14. **Efectos**: lluvia de billetes y partículas, destellos ✦, flash de pantalla completa, beat de negro intencional de ~1 s.
