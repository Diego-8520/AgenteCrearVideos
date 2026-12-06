/** Geometría de conexiones entre piezas (módulo puro). Cajas en px de locación. */
export type Box = { x: number; y: number; w: number; h: number };
export type LinkKind = "cable" | "fibra" | "wifi" | "flecha" | "rayo" | "orbita";
type Pt = { x: number; y: number };

const c = (b: Box): Pt => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

/** Puntos de salida/llegada en los bordes de las cajas (lados enfrentados según la dirección dominante). */
export function edgePoints(a: Box, b: Box): [Pt, Pt] {
  const A = c(a), B = c(b);
  const dx = B.x - A.x, dy = B.y - A.y;
  if (Math.abs(dx) >= Math.abs(dy)) {
    const s = Math.sign(dx) || 1;
    return [{ x: A.x + (s * a.w) / 2, y: A.y }, { x: B.x - (s * b.w) / 2, y: B.y }];
  }
  const s = Math.sign(dy) || 1;
  return [{ x: A.x, y: A.y + (s * a.h) / 2 }, { x: B.x, y: B.y - (s * b.h) / 2 }];
}

/** Path SVG de la conexión. */
export function linkPath(a: Box, b: Box, kind: LinkKind): string {
  const [p, q] = edgePoints(a, b);
  if (kind === "orbita") {
    const B = c(b), A = c(a);
    const r = Math.max(1, Math.hypot(A.x - B.x, A.y - B.y));
    return `M${B.x - r},${B.y} A${r},${r * 0.35} 0 1 0 ${B.x + r},${B.y} A${r},${r * 0.35} 0 1 0 ${B.x - r},${B.y}`;
  }
  if (kind === "cable" || kind === "fibra") {
    const sag = Math.max(40, Math.hypot(q.x - p.x, q.y - p.y) * 0.18);
    const horiz = Math.abs(q.x - p.x) >= Math.abs(q.y - p.y);
    const c1 = horiz ? `${p.x + (q.x - p.x) * 0.35},${p.y + sag}` : `${p.x + sag},${p.y + (q.y - p.y) * 0.35}`;
    const c2 = horiz ? `${p.x + (q.x - p.x) * 0.65},${q.y + sag}` : `${q.x + sag},${p.y + (q.y - p.y) * 0.65}`;
    return `M${p.x},${p.y} C${c1} ${c2} ${q.x},${q.y}`;
  }
  if (kind === "rayo") {
    const n = 6, len = Math.max(1, Math.hypot(q.x - p.x, q.y - p.y));
    const nx = -(q.y - p.y) / len, ny = (q.x - p.x) / len;
    const pts = Array.from({ length: n - 1 }, (_, i) => {
      const t = (i + 1) / n, o = (i % 2 ? -1 : 1) * Math.min(40, len * 0.06);
      return `L${p.x + (q.x - p.x) * t + nx * o},${p.y + (q.y - p.y) * t + ny * o}`;
    });
    return `M${p.x},${p.y} ${pts.join(" ")} L${q.x},${q.y}`;
  }
  return `M${p.x},${p.y} L${q.x},${q.y}`;
}

/** Arcos de wifi que viajan de a hacia b (t = fase 0..1). Ángulo `dir` en radianes hacia b. */
export function wifiArcs(a: Box, b: Box, t: number, n = 3): { cx: number; cy: number; r: number; opacity: number; dir: number }[] {
  const A = c(a), B = c(b);
  const dist = Math.max(1, Math.hypot(B.x - A.x, B.y - A.y) - Math.max(b.w, b.h) / 2);
  const dir = Math.atan2(B.y - A.y, B.x - A.x);
  return Array.from({ length: n }, (_, i) => {
    const ph = (((t - i / n) % 1) + 1) % 1;
    return { cx: A.x, cy: A.y, r: Math.max(a.w, a.h) * 0.3 + ph * dist, opacity: 1 - ph * 0.85, dir };
  });
}

/** Path de un arco de wifi centrado en (cx, cy), abierto ±0,55 rad alrededor de `dir`. */
export const arcPath = (cx: number, cy: number, r: number, dir: number, open = 0.55): string => {
  const a0 = dir - open, a1 = dir + open;
  return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
};
