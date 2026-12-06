/**
 * Encuadre por tipo de plano (módulo puro: sin imports en runtime).
 * Devuelve la transformación de la locación: primero translate(x, y) en px de cuadro, luego scale
 * (punto p de la locación → p·scale + (x, y)).
 */
export type ShotType = "general" | "conjunto" | "entero" | "americano" | "medio" | "primer-plano" | "detalle" | "sobre-hombro" | "pov";
export type ShotAngle = "normal" | "picado" | "contrapicado";
export type Shot = { type: ShotType; angle?: ShotAngle; side?: "izq" | "der" };
export type Box = { x: number; y: number; w: number; h: number };
export type View = { W: number; H: number; locW: number; safeBottom: number; safeTop: number; /** Borde superior de la banda de subtítulos (px); cara y torso quedan por encima. */ capTop?: number };
export type Framing = { scale: number; x: number; y: number; horizonShift: number };

/** Alto del sujeto como fracción del alto del cuadro. */
// calibrado con el rig Toon (cabeza ≈ 45 % del alto): medio = cintura arriba, primer plano = cara
const FRAC: Record<string, number> = { entero: 0.45, americano: 0.6, medio: 0.8, "sobre-hombro": 0.7, pov: 0.65, "primer-plano": 1.4 };
/** Dónde cae el ojo del sujeto (15 % superior de su caja), en fracción del alto. */
const EYE: Record<string, number> = { "primer-plano": 0.3 };

/** Fracción del sujeto (desde arriba) que nunca tapan los subtítulos: cabeza en primer plano, cabeza + torso en el resto. */
const PROTEGE: Partial<Record<ShotType, number>> = { "primer-plano": 0.45, medio: 0.75, americano: 0.75, entero: 0.75, "sobre-hombro": 0.75, pov: 0.75, conjunto: 0.75, general: 0.75 };

/**
 * Subtítulos debajo del torso (directiva 2026-12-06): si la parte protegida del sujeto baja de la banda de
 * subtítulos, sube el encuadre; si para eso la cabeza tendría que salirse por arriba, aleja la cámara.
 */
export function protegerSubtitulos(fr: Framing, shot: ShotType, subject: Box | null, v: View): Framing {
  const p = PROTEGE[shot];
  if (!subject || p === undefined || v.capTop === undefined) return fr;
  const { W, H, locW } = v;
  const limite = v.capTop - H * 0.01;
  const techo = v.safeTop * 0.6; // la cabeza puede rozar la zona de pestañas de arriba, nunca salirse
  const fondo = (subject.y + subject.h * p) * fr.scale + fr.y;
  if (fondo <= limite) return fr;
  const cabeza = subject.y * fr.scale + fr.y;
  const subir = fondo - limite;
  if (cabeza - subir >= techo) return { ...fr, y: fr.y - subir };
  const minScale = W / locW;
  const scale = Math.max(minScale, Math.min(fr.scale, (limite - techo) / (subject.h * p)));
  const cxF = (subject.x + subject.w / 2) * fr.scale + fr.x;
  const x = Math.min(0, Math.max(W - locW * scale, cxF - (subject.x + subject.w / 2) * scale));
  const y = Math.min(techo - subject.y * scale, limite - (subject.y + subject.h * p) * scale);
  return { ...fr, scale, x, y };
}

export const unionBox = (boxes: Box[]): Box | null => {
  if (!boxes.length) return null;
  const x0 = Math.min(...boxes.map((b) => b.x)), y0 = Math.min(...boxes.map((b) => b.y));
  const x1 = Math.max(...boxes.map((b) => b.x + b.w)), y1 = Math.max(...boxes.map((b) => b.y + b.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};

export function frameShot(shot: Shot, subject: Box | null, v: View): Framing {
  const { W, H, locW } = v;
  const minScale = W / locW;
  // caja degenerada (escala 0): mínimo 1 px para no dividir por cero
  if (subject) subject = { ...subject, w: Math.max(1, subject.w), h: Math.max(1, subject.h) };
  const type = !subject && shot.type !== "general" ? "general" : shot.type;
  let scale: number;
  let cx: number; // punto de la locación que va al centro horizontal objetivo
  let ay: number; // punto de la locación que va a targetY
  let targetY: number;
  if (type === "general" || !subject) {
    // vertical: mostrar casi toda la locación sin que todo quede diminuto (mín. 0,7); horizontal: encajar el ancho
    scale = Math.min(1, Math.max(minScale, W < H ? 0.7 : 0));
    const x = (W - locW * scale) / 2;
    const y = scale < 1 ? H * 0.86 - H * 0.8 * scale : 0;
    return { scale, x, y, horizonShift: 0 };
  }
  if (type === "conjunto") {
    scale = Math.min((W * 0.85) / subject.w, (H * 0.6) / subject.h);
    cx = subject.x + subject.w / 2;
    ay = subject.y + subject.h / 2;
    targetY = H * 0.55;
  } else if (type === "detalle") {
    scale = Math.min((H * 0.6) / subject.h, (W * 0.8) / subject.w);
    cx = subject.x + subject.w / 2;
    ay = subject.y + subject.h / 2;
    targetY = H * 0.5;
  } else {
    scale = ((FRAC[type] ?? 0.55) * H) / subject.h;
    cx = subject.x + subject.w / 2;
    ay = subject.y + subject.h * 0.15;
    targetY = H * (EYE[type] ?? 0.38);
  }
  let horizonShift = 0;
  if (shot.angle === "picado") { scale *= 0.92; horizonShift = -0.08 * H; }
  if (shot.angle === "contrapicado") { scale *= 1.08; horizonShift = 0.08 * H; }
  scale = Math.max(scale, minScale);
  const side = shot.side ?? (type === "sobre-hombro" || type === "pov" ? "der" : undefined);
  const targetX = side === "izq" ? W * 0.38 : side === "der" ? W * 0.62 : W / 2;
  let x = targetX - cx * scale;
  let y = targetY - ay * scale + horizonShift * 0.5;
  // sin bordes vacíos: la locación cubre el cuadro en x (y en y cuando es más alta que el cuadro)
  x = Math.min(0, Math.max(W - locW * scale, x));
  // planos de cuerpo: los pies no bajan a la franja de subtítulos (el piso se dibuja hasta 2H, no hay vacío abajo)
  if (type === "entero" || type === "americano" || type === "conjunto") {
    const pies = (subject.y + subject.h) * scale + y;
    if (pies > v.safeBottom) y -= pies - v.safeBottom;
  }
  if (H * scale >= H) y = Math.min(0, y);
  return { scale, x, y, horizonShift };
}
