# Look · local-arrendado (F06, ironía)
Metáfora visual: Instagram = local arrendado (luz rosada, lleno, ajeno); la web = local propio (luz fría y tranquila, tuyo).
Paredes en color local (neutras/crema con temperatura) y utilería que rota colores (directiva 2026-12).

## Color por tramo (knowledge/color.md)
| Tramo | Ambiente | Protagonista | grade | Por qué cambia |
|---|---|---|---|---|
| Gancho "¿Solo IG? Error." | chat en el celular (escena animada + texto en frame 1) | — | warm 0,16 | sin locación: aquí sí puede ir tinte de temperatura |
| Local arrendado | rosa (luz rosada, cálido) | `ok` (verde) | cold 0,2 | tinte opuesto a la luz del lugar |
| El dueño decide | tecno (oficina de noche, frío) | dueño `warm` | muted 0,2 | giro de temperatura: poder ajeno |
| Te cierran la cuenta | atardecer (fachada + reja, cálido) | `cold` | highlight 0,25 | clímax: oscurece sin bañar de rojo |
| Respiro "Tu web es el local propio" | sin locación, texto | — | cold 0,14 | limpio antes de la solución |
| Local propio | fresco (tienda, luz fría) | `ok` (verde) | muted 0,16 | frío tranquilo tras el clímax cálido |
| Atraer vs quedarte | versus (UI) | — | highlight 0,2 | comparación |
| Cierre | marca | — | signal 0,22 | firma |

Acento lima solo en: "Error.", placa de énfasis del clímax, letreros, VS y cierre.
Temperatura por tramo: rosa (cálido) → tecno (frío) → atardecer (cálido) → fresco (frío).
Lección: con `grade` cálido sobre rosa/hogar y `danger` sobre atardecer, `color_monochrome_check` falló (88-98 % en un tono); con tinte opuesto o neutro, PASS.
Avisos justificados del lint: `character` 4/8 (el arco de color necesita 4 locaciones); s1 3,5 s sin corte (los mensajes del chat entran uno a uno).
