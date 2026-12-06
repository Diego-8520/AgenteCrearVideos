/**
 * Encuadre por tipo de plano (módulo puro: sin imports en runtime).
 * Devuelve la transformación de la locación: primero translate(x, y) en px de cuadro, luego scale
 * (punto p de la locación → p·scale + (x, y)).
 */
export type ShotType = "general" | "conjunto" | "entero" | "americano" | "medio" | "primer-plano" | "detalle" | "sobre-hombro" | "pov";
export type ShotAngle = "normal" | "picado" | "contrapicado";
export type Shot = { type: ShotType; angle?: ShotAngle; side?: "izq" | "der" };
export type Box = { x: number; y: number; w: number; h: number };
export type View = { W: number; H: number; locW: number; safeBottom: number; safeTop: number };
export type Framing = { scale: number; x: number; y: number; horizonShift: number };

/** Alto del sujeto como fracción del alto del cuadro. */
const FRAC: Record<string, number> = { entero: 0.55, americano: 0.75, medio: 1.1, "sobre-hombro": 0.9, pov: 0.8, "primer-plano": 2.2 };
/** Dónde cae el ojo del sujeto (15 % superior de su caja), en fracción del alto. */
const EYE: Record<string, number> = { "primer-plano": 0.3 };

export const unionBox = (boxes: Box[]): Box | null => {
  if (!boxes.length) return null;
  const x0 = Math.min(...boxes.map((b) => b.x)), y0 = Math.min(...boxes.map((b) => b.y));
  const x1 = Math.max(...boxes.map((b) => b.x + b.w)), y1 = Math.max(...boxes.map((b) => b.y + b.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};

export function frameShot(shot: Shot, subject: Box | null, v: View): Framing {
  const { W, H, locW } = v;
  const minScale = W / locW;
  const type = !subject && shot.type !== "general" ? "general" : shot.type;
  let scale: number;
  let cx: number; // punto de la locación que va al centro horizontal objetivo
  let ay: number; // punto de la locación que va a targetY
  let targetY: number;
  if (type === "general" || !subject) {
    scale = minScale;
    const x = 0;
    const y = (H - H * scale) * 0.55;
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
  if (H * scale >= H) y = Math.min(0, Math.max(H - H * scale, y));
  return { scale, x, y, horizonShift };
}
