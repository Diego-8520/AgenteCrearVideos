import { z } from "zod";

/**
 * Contrato entre las skills (guion → storyboard) y el motor.
 * Tiempos en SEGUNDOS, alineados al audio de voz (los da scripts/tts.py).
 * Todas las rutas son relativas a public/ (build_project.py sincroniza el proyecto en public/projects/<slug>/).
 */

const Vec = z.object({ x: z.number().default(0), y: z.number().default(0), scale: z.number().default(1), rotate: z.number().default(0) });

export const CameraSchema = z.object({
  /** "push" acerca lento (por defecto), "pull" aleja, "pan" desplaza, "static" quieta, "keys" usa from/to. */
  move: z.enum(["push", "pull", "pan-left", "pan-right", "pan-up", "pan-down", "static", "keys", "shake"]).default("push"),
  /** Intensidad: fracción de escala o desplazamiento total en la escena (0.06 = 6 %). */
  amount: z.number().default(0.06),
  from: Vec.optional(),
  to: Vec.optional(),
  /** Golpes de zoom instantáneos (segundos relativos a la escena). */
  punches: z.array(z.number()).optional(),
  /** Velocidad continua (fracción por segundo, ej. 0.04 = 4 %/s) para push/pull/pan; sustituye a amount. Referencias: 2,7–10 %/s. */
  rate: z.number().optional(),
});

/** Elemento que salta sincronizado con una palabra (ícono, chip o cartel). Tiempos relativos a la escena. */
export const PopupSchema = z.object({
  at: z.number(),
  until: z.number().optional(),
  icon: z.string().optional(),
  text: z.string().optional(),
  /** Posición del centro (0–1). */
  x: z.number().default(0.5),
  y: z.number().default(0.5),
  color: z.string().optional(),
  size: z.number().default(1),
  kind: z.enum(["chip", "icon", "stamp", "tag"]).default("chip"),
  /** kind "tag": etiqueta de precio colgada de un hilo. `back`: texto del reverso; `flip`: segundo (en la escena) en que se voltea. */
  back: z.string().optional(),
  flip: z.number().optional(),
  /** Vibra al aparecer (2 pulsos, como el sonido "vibracion"): celulares, campanas, avisos. */
  shake: z.boolean().optional(),
  /**
   * Función del texto → jerarquía tipográfica (knowledge/marca-firma.md §4). Sin role: chip clásico.
   * enfasis: píldora de acento (la palabra clave; pocas por video) · dato: cifra grande sin caja, subrayado de acento ·
   * contexto: etiqueta mono pequeña y sobria (lugar, hora, fuente) · llamada: contorno de acento con flecha (CTA, "mira esto") ·
   * transicion: serif cursiva sin caja ("Mientras tanto…", "Pero…").
   */
  role: z.enum(["enfasis", "dato", "contexto", "llamada", "transicion"]).optional(),
  /** Inclinación en grados (sustituye la del sello, −8). Úsala con intención: no toda etiqueta va torcida. */
  rotate: z.number().optional(),
});

export const SfxSchema = z.object({ src: z.string(), at: z.number(), volume: z.number().default(0.6) });

/** Personaje stickman/figura plana. */
export const CharacterSchema = z.object({
  id: z.string(),
  /** Posición en el plano: x 0..1 (izq→der), y 0..1 (pie del personaje, 1 = suelo inferior). */
  x: z.number().default(0.5),
  y: z.number().default(0.78),
  scale: z.number().default(1),
  color: z.string().optional(),
  /** "toon" (cabezón con volumen, por defecto) o "stick" (palitos). */
  rig: z.enum(["toon", "stick"]).default("toon"),
  accessory: z.enum(["none", "cap", "glasses", "tie", "laptop", "helmet", "bow", "beard", "hair-long", "hair-bun", "chef", "apron", "mustache"]).default("none"),
  /** Variantes ilustradas (marca-cine): tono de piel, peinado, color de cabello y pantalón (nombres de brand.illustration). */
  skin: z.string().optional(),
  hair: z.enum(["auto", "none", "corto", "rizado", "largo", "mono", "rapado", "flequillo"]).optional(),
  hairColor: z.string().optional(),
  pants: z.string().optional(),
  /** Vestuario sobre el torso (se combina con `accessory`): dice el oficio de un vistazo. */
  outfit: z.enum(["none", "apron", "coat", "vest", "hoodie", "uniform"]).default("none"),
  /** Objeto en la mano delantera (utilería de oficio). */
  hold: z.enum(["none", "phone", "scissors", "clipper", "cup", "document", "tablet", "bag", "wrench", "coin", "pen", "megaphone"]).default("none"),
  /** Secuencia de poses: cada una empieza en `at` (segundos relativos a la escena). */
  poses: z
    .array(
      z.object({
        at: z.number().default(0),
        pose: z.enum(["idle", "talk", "point", "wave", "think", "shrug", "celebrate", "walk", "run", "sit", "sit-phone", "sit-sleep", "fall", "surprised", "type", "facepalm", "arms-crossed", "sad", "proud", "decide", "phone", "worried", "cut"]).default("idle"),
        face: z.enum(["neutral", "happy", "sad", "angry", "surprised", "worried", "smirk", "dead", "sleep"]).default("neutral"),
        facing: z.enum(["left", "right", "front"]).default("front"),
        /** Desplazamiento hasta x destino durante la pose (para walk/run). */
        toX: z.number().optional(),
        /** Cambia el objeto en la mano desde esta pose (si no, el `hold` del personaje). */
        hold: z.enum(["none", "phone", "scissors", "clipper", "cup", "document", "tablet", "bag", "wrench", "coin", "pen", "megaphone"]).optional(),
      }),
    )
    .default([{ at: 0, pose: "idle", face: "neutral", facing: "front" }]),
  /** Bocadillo opcional. */
  say: z.object({ text: z.string(), at: z.number().default(0), until: z.number().optional() }).optional(),
  label: z.string().optional(),
  /** Silla automática si alguna pose es sit/type: true/"silla" (comedor), "barberia", o false para quitarla. */
  chair: z.union([z.boolean(), z.enum(["silla", "barberia"])]).optional(),
  /** Solo dibuja la silla, sin persona (una silla vacía que cuenta algo). Requiere una pose sit. */
  empty: z.boolean().optional(),
  /** Capa de barbería sobre el cuerpo (cliente sentado en la silla de barbería). */
  cape: z.boolean().optional(),
});

/** Pieza colocada en una locación o escena `objects` (x en anchos de cuadro; y = base, fracción del alto). */
export const PlacedItemSchema = z.object({
  id: z.string().optional(),
  item: z.string(),
  x: z.number(),
  y: z.number().optional(),
  scale: z.number().optional(),
  flip: z.boolean().optional(),
  layer: z.enum(["fondo", "medio", "frente"]).optional(),
  at: z.number().optional(),
  /** Desaparece desde este segundo (relativo a la escena): transformaciones, objetos que se van. */
  until: z.number().optional(),
  fx: z.enum(["pulse", "blink", "spin", "emit", "shake", "glow", "off", "close", "open", "half"]).optional(),
  color: z.string().optional(),
  /** Texto corto que algunas piezas muestran (aviso-luminoso, letrero). */
  text: z.string().optional(),
});

export const ShotSchema = z.object({
  type: z.enum(["general", "conjunto", "entero", "americano", "medio", "primer-plano", "detalle", "sobre-hombro", "pov"]),
  subject: z.string().optional(),
  angle: z.enum(["normal", "picado", "contrapicado"]).optional(),
  side: z.enum(["izq", "der"]).optional(),
});

export const SceneSchema = z.object({
  id: z.string(),
  start: z.number(),
  end: z.number(),
  /** Plantilla de escena; ver src/scenes/index.ts. */
  template: z.enum(["hook", "kinetic", "character", "versus", "list", "stat", "icon", "diagram", "code", "quote", "chart", "cta", "title-card", "image", "phone", "objects", "three", "route"]),
  /** Props específicas de la plantilla (validadas por cada plantilla). */
  props: z.record(z.string(), z.any()).default({}),
  characters: z.array(CharacterSchema).optional(),
  /** Escenario de fondo para escenas con personajes. */
  set: z
    .object({
      kind: z.enum(["none", "ground", "room", "street", "office", "night", "space", "desk", "city", "shop", "storefront"]).default("ground"),
      /** Receta de locación (engine/src/sets/presets.ts): barberia, cafeteria, hogar, plano-tecnico… */
      preset: z.string().optional(),
      wall: z.enum(["liso", "azulejo", "madera", "ladrillo", "franja", "ninguna", "reticula", "mapa", "circuito"]).optional(),
      floor: z.enum(["liso", "damero", "tablas", "ninguno"]).optional(),
      /** Ancho de la locación en cuadros (1–3): permite encuadrar distintas partes del mismo lugar. */
      width: z.number().min(1).max(3).optional(),
      items: z.array(PlacedItemSchema).optional(),
      /** Quita piezas de la receta por nombre de pieza o id. */
      remove: z.array(z.string()).optional(),
      tint: z.string().optional(),
      dim: z.number().optional(),
      /** Ambiente de color del lugar (styles.ts AMBIENTES: calido, fresco, retro, rosa, taller, hogar, tecno, atardecer, dia, marca). Por defecto, el de la receta. */
      ambiente: z.string().optional(),
    })
    .optional(),
  /** Plano de la escena: encuadra al sujeto (id de personaje o de pieza). Ver engine/src/framing.ts. */
  shot: ShotSchema.optional(),
  /** Cortes internos: varios planos en la misma locación (at en segundos relativos a la escena). */
  shots: z.array(ShotSchema.extend({ at: z.number(), change: z.enum(["corte", "barrido", "zoom"]).default("corte") })).optional(),
  camera: CameraSchema.optional(),
  transitionIn: z.enum(["cut", "fade", "crossfade", "slide", "wipe", "curtain", "zoom", "whip", "iris", "match"]).default("cut"),
  /** Punto de interés (fracción del cuadro) para las transiciones iris y match: dónde está el sujeto. */
  focus: z.object({ x: z.number(), y: z.number() }).optional(),
  popups: z.array(PopupSchema).optional(),
  sfx: z.array(SfxSchema).optional(),
  /** Texto en pantalla extra (además de subtítulos). */
  /** Firma de la marca dentro de la escena (logo + handle desde brand.json): "sticker" pegado en el mundo o "firma" limpia. */
  signature: z.object({ at: z.number(), x: z.number().default(0.5), y: z.number().default(0.7), size: z.number().default(1), kind: z.enum(["sticker", "firma"]).default("sticker"), rotate: z.number().default(-4) }).optional(),
  overlay: z.object({ text: z.string(), position: z.enum(["top", "center", "bottom"]).default("top") }).optional(),
  /** Variante visual solo para esta escena (p. ej. "marca-ui" para una explicación dentro de un narrativo). */
  style: z.string().optional(),
});

/** Tinte global por acto (color script): desde `at` (s) la imagen toma `color` (hex o token de marca: signal, muted…). */
export const GradeSchema = z.object({
  at: z.number(),
  color: z.string(),
  strength: z.number().default(0.25),
  blend: z.enum(["soft-light", "multiply", "screen", "color", "overlay"]).default("soft-light"),
});

export const StoryboardSchema = z.object({
  /** Color script del director de arte (ver look.md del proyecto). */
  grade: z.array(GradeSchema).optional(),
  meta: z.object({
    title: z.string(),
    slug: z.string(),
    format: z.enum(["vertical", "landscape", "square", "feed"]).default("vertical"),
    fps: z.number().default(30),
    /** Estilo visual de knowledge/estilos/<style>.md; el motor lo usa como paleta/tema de escenas. */
    style: z.string().default("marca"),
    durationSeconds: z.number(),
    platform: z.enum(["tiktok", "instagram", "youtube-shorts", "youtube", "multi"]).default("multi"),
  }),
  audio: z.object({
    voice: z.string().optional(),
    music: z.object({ src: z.string(), volume: z.number().default(0.3), duckTo: z.number().default(0.2) }).optional(),
  }),
  captions: z.object({
    src: z.string().optional(),
    /** karaoke | keyword (A, arriba con palabra clave en caja) | word (B, una palabra) | phrase (C, frase) | block | none. Sin valor: el del brand pack. */
    style: z.enum(["karaoke", "keyword", "word", "phrase", "block", "none"]).optional(),
    position: z.enum(["top", "upper-middle", "middle", "lower", "body"]).optional(),
  }),
  progressBar: z.boolean().default(false),
  watermark: z.boolean().default(true),
  scenes: z.array(SceneSchema).min(1),
});

export type Storyboard = z.infer<typeof StoryboardSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type CharacterSpec = z.infer<typeof CharacterSchema>;
export type CameraSpec = z.infer<typeof CameraSchema>;
