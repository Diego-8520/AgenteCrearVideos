# Referencia TikTok: `download` — "La skill Nº 1" (find-skills, @carlosai_)

> Referencia visual y de estructura. No copiar contenido. Los últimos ~3,7 s (62,0–65,7 s) son la cortinilla de "TikTok Lite" que añade la descarga: no forman parte del vídeo.

## 1. Datos
- Duración: 65,7 s (≈62 s útiles) · 576×1024 vertical 9:16 · 30 fps.
- Cortes: 16 (14,6/min) · toma media 3,87 s · mediana 3,6 s · mín 0,6 s · máx 8,8 s.
- Cámara en movimiento: 5,6 % (2 tramos, media 1,83 s; casi todo es pan/zoom-out suave al cerrar). Diferencia media entre frames 0,0036: casi todo el movimiento ocurre dentro de la escena (UI que aparece), no en la cámara.
- Voz: 207 palabras · 3,36 palabras/s · voz en el 75 % del tiempo · 5 pausas >0,5 s · empieza a hablar en 0,0 s.
- Luz: brillo 0,09, contraste 0,14, saturación 0,45: muy oscuro con un único acento cálido.

## 2. Tema y fórmula del guion
- Tema: qué "skill" de Claude instalar y cómo comprobarla antes. Fórmula: **explicativo + giro de seguridad + lista de 3 pasos**.
- Gancho literal (0–3 s): "Hay más de un millón y medio de skills. Tú no sabes cuál te sirve." Engancha por la **cifra enorme** que sube en pantalla (contador 0 → 1.528.982) y por la acusación directa en "tú".
- Bloques:
  - 0–8 s: problema (cifra + "la instalas sin leerla" + "una skill le da órdenes a tu Claude").
  - 8–26 s: solución (find-skills, nº 1 de skills.sh, demo en terminal de Claude Code).
  - 26–31 s: CTA intermedio de follow ("Trato: … tú solo sígueme, que ahora viene lo que nadie te cuenta").
  - 31–45 s: **giro**: la nº 1 tiene aviso de seguridad (Snyk: riesgo medio); "una skill no es un programa, es texto que Claude obedece".
  - 45–56 s: lista "3 comprobaciones" (quién la publica / cuántas estrellas / ábrela y léela).
  - 56–62 s: remate ("Instalar es una línea. Elegir bien es lo que haces antes.") + CTA: "El comando y las 3 comprobaciones en la descripción".

## 3. Estilo visual
- Familia: **motion graphics de UI / infografía oscura** (sin personajes). Tarjetas tipo app, terminal estilo macOS, listas numeradas, chips.
- Trazo: bordes de tarjeta finos (1–2 px) gris oscuro; la tarjeta activa recibe borde naranja de ~2 px con resplandor.
- Paleta: fondo #070408 / #161014 (≈89 %), marrón cálido #3f291f (halos), texto #e6e4e0, acento naranja #ca6d24 (resaltes, botones, "TRATO"), rojo para avisos, verde para "Safe"/checks, gris verdoso #76857d.
- Fondos: negro con una retícula de puntos/rectángulos de colores muy tenue (primer plano) y viñeta; luego negro liso con **halo radial cálido** detrás del elemento central.
- Luz: resplandor (glow) naranja alrededor de botones y del avatar; sin sombras duras.
- Textura: ninguna visible (plano, limpio).

## 4. Personajes
- No hay personajes ilustrados. Única figura: **foto circular del creador** con anillo naranja (bloque "TRATO"), con botón "Seguir" que cambia a "✓ Siguiendo" y un cursor que lo pulsa.
- Iconos: documento SKILL.md, logo de Claude (asterisco naranja), GitHub, estrella, escudos de auditoría, signos "?" flotando.

## 5. Texto en pantalla y subtítulos
- Subtítulos arriba, en **~0,17 de la altura**, centrados, blanco, sans bold (grotesca tipo Inter/Archivo), minúsculas/sentence case, sin contorno.
- Se construyen **palabra a palabra** (karaoke acumulativo), páginas de 2–6 palabras; la palabra clave lleva **caja naranja #ca6d24 detrás** (no toda palabra activa, solo la clave: "skill", "órdenes", "número uno", "riesgo medio", "descripción").
- Títulos grandes en MAYÚSCULAS ("LA SKILL Nº 1", "TRATO") y cifras monoespaciadas grandes (contador). Etiquetas-chip con borde redondeado ("¿CUÁL TE SIRVE?", "ÓRDENES PARA TU CLAUDE", "TRES COMPROBACIONES", "EN LA DESCRIPCIÓN").
- Texto de UI en monoespaciada pequeña (terminal, rankings).
- Marca de agua: logo de TikTok + "@carlosai_" abajo a la derecha (~0,95 alto) y arriba a la izquierda al inicio (añadido por la plataforma).

## 6. Cámara y montaje
- Cámara casi fija (5,6 %). El ritmo lo dan **apariciones de elementos cada 0,5–1,5 s** dentro de la misma toma: contador que sube, botón que se pulsa, tarjetas que se iluminan, filas que entran, checks verdes.
- Transiciones: cortes secos y fundidos rápidos (la cifra hace fade a la vez que sube). El terminal "se escribe" letra a letra. La lista de 3 se apila: cada ítem nuevo entra y el anterior gana un check.
- Escenas largas (hasta 8,8 s) sostenidas por micro-animaciones constantes.

## 7. Audio
- Voz masculina joven, español de España, tono cercano y rápido (3,4 p/s), pocas pausas. Probable voz real (no se puede confirmar si es TTS).
- Música: no se puede afirmar desde la transcripción; no visible. Efectos: inferibles clics en el cursor (botón Seguir/Instalar) — sin confirmar.

## 8. Reproducible en nuestro motor
- Contador "0 → 1.528.982 SKILLS" → `stat` (Counter).
- Ranking de skills / tarjeta de auditoría → `list` + `chart` ligera; tarjeta activa con borde de acento (Highlight/Glow).
- Terminal Claude Code escribiéndose → `code` (Terminal / MonoType).
- SKILL.md → flecha → logo Claude ("le da órdenes") → `diagram` (FlowLine + Icon).
- Bloque "TRATO" con avatar + Seguir → `cta` (FollowCTA, Cursor).
- "TRES COMPROBACIONES" apilada con checks → `list`.
- Cierre "EN LA DESCRIPCIÓN ▼" → `cta`.
- Poses de personaje: ninguna (vídeo sin stickman). Si se añade, `point` o `think` en el giro.
- Falta en el motor: (1) caja de color detrás de la **palabra clave** del subtítulo, no de la palabra activa; (2) botón con estado (Seguir → ✓ Siguiendo) y clic de cursor con onda; (3) fondo de retícula tenue de "apps" de colores; (4) chips de estado tipo auditoría (Safe / alerts / Med Risk); (5) avatar circular con foto (requiere `image`).

## 9. Copiar / Evitar
- Copiar: abrir con una **cifra que cuenta en pantalla** mientras suena la frase-gancho.
- Copiar: escena casi estática pero con **un cambio visual cada ≤1,5 s** (elemento nuevo, resalte, check).
- Copiar: CTA de follow a mitad (~45 % del vídeo) con promesa de "lo que nadie te cuenta" antes del giro.
- Copiar: lista final que se apila y marca con check el ítem anterior; remate en antítesis corta ("Instalar es una línea. Elegir bien es lo que haces antes.").
- Evitar: subtítulo con una caja de color en cada palabra; aquí solo 1 palabra clave por página.
