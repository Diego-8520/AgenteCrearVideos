import React from "react";
import type { VisualStyle } from "../styles";

export type WallKind = "liso" | "azulejo" | "madera" | "ladrillo" | "franja" | "ninguna" | "reticula" | "mapa" | "circuito";
export type FloorKind = "liso" | "damero" | "tablas" | "ninguno";

/** Pared de la locación: de y = 0 a `horizon`, ancho `W` (px de locación). Estática. */
export const Wall: React.FC<{ kind: WallKind; style: VisualStyle; W: number; horizon: number; H?: number; top?: number }> = ({ kind, style: s, W, horizon, H = horizon, top = 0 }) => {
  const lw = s.lineWidth * 0.35;
  const line = { stroke: s.groundLine, strokeWidth: lw, opacity: 0.55 };
  const rows = (step: number) => Array.from({ length: Math.ceil(horizon / step) }, (_, i) => i * step);
  if (kind === "ninguna") return null;
  if (kind === "reticula" || kind === "mapa" || kind === "circuito") {
    const step = kind === "reticula" ? 60 : kind === "mapa" ? 180 : 90;
    return (
      <g transform={top ? `translate(0 ${top})` : undefined}>
        {kind === "reticula" && Array.from({ length: Math.ceil(W / step) }, (_, i) => <path key={`v${i}`} d={`M${i * step},0 V${H}`} stroke={s.groundLine} strokeWidth={i % 5 ? lw * 0.6 : lw * 1.4} opacity={0.5} />)}
        {kind === "reticula" && Array.from({ length: Math.ceil(H / step) }, (_, i) => <path key={`h${i}`} d={`M0,${i * step} H${W}`} stroke={s.groundLine} strokeWidth={i % 5 ? lw * 0.6 : lw * 1.4} opacity={0.5} />)}
        {kind === "mapa" && (
          <g>
            {Array.from({ length: Math.ceil(W / step) + 1 }, (_, c) => Array.from({ length: Math.ceil(H / step) + 1 }, (_, r) => <rect key={`${c}-${r}`} x={c * step + 18} y={r * step + 18} width={step - 36} height={step - 36} rx={10} fill={(c * 3 + r) % 4 === 0 ? (s.palette[2] ?? s.ground) : s.ground} opacity={0.75} />))}
            <path d={`M0,${H * 0.55} C${W * 0.3},${H * 0.45} ${W * 0.6},${H * 0.7} ${W},${H * 0.6}`} stroke={s.cold} strokeWidth={s.lineWidth * 3} fill="none" opacity={0.6} />
          </g>
        )}
        {kind === "circuito" &&
          Array.from({ length: 26 }, (_, i) => {
            const x = (Math.abs(Math.sin(i * 12.9)) * W) | 0;
            const y = (Math.abs(Math.cos(i * 7.3)) * H) | 0;
            const dx = (i % 2 ? 1 : -1) * step * (1 + (i % 3));
            return (
              <g key={i} opacity={0.6}>
                <path d={`M${x},${y} h${dx} v${step * (i % 2 ? 1 : -1)}`} fill="none" stroke={s.groundLine} strokeWidth={lw * 1.6} />
                <circle cx={x} cy={y} r={7} fill={s.palette[0]} opacity={0.7} />
              </g>
            );
          })}
      </g>
    );
  }
  return (
    <g transform={top ? `translate(0 ${top})` : undefined}>
      {kind === "azulejo" && (
        <g>
          {rows(70).map((y) => <path key={`h${y}`} d={`M0,${y} H${W}`} {...line} />)}
          {Array.from({ length: Math.ceil(W / 70) }, (_, i) => <path key={`v${i}`} d={`M${i * 70},0 V${horizon}`} {...line} />)}
        </g>
      )}
      {kind === "madera" && Array.from({ length: Math.ceil(W / 90) }, (_, i) => <path key={i} d={`M${i * 90},0 V${horizon}`} {...line} />)}
      {kind === "ladrillo" &&
        rows(46).map((y, r) => (
          <g key={y}>
            <path d={`M0,${y} H${W}`} {...line} />
            {Array.from({ length: Math.ceil(W / 110) + 1 }, (_, i) => <path key={i} d={`M${i * 110 + (r % 2) * 55},${y} v46`} {...line} />)}
          </g>
        ))}
      {kind === "franja" && (
        <g>
          <rect x={0} y={horizon * 0.62} width={W} height={horizon * 0.38} fill={s.ground} opacity={0.7} />
          <path d={`M0,${horizon * 0.62} H${W}`} stroke={s.warm} strokeWidth={s.lineWidth * 0.8} />
        </g>
      )}
      <rect x={0} y={horizon - 14} width={W} height={14} fill={s.ground} />
    </g>
  );
};

/** Piso: de `horizon` al alto `H`. */
export const Floor: React.FC<{ kind: FloorKind; style: VisualStyle; W: number; H: number; horizon: number }> = ({ kind, style: s, W, H, horizon }) => {
  const lw = s.lineWidth * 0.35;
  if (kind === "ninguno") return null;
  // profundidad: piso en perspectiva de un punto (fuga al centro, sobre el horizonte); las juntas
  // horizontales se juntan al alejarse y el piso se aclara a lo lejos (perspectiva atmosférica)
  const vx = W / 2;
  const vy = horizon - H * 0.32;
  const depth = H - horizon;
  const gid = `piso-${Math.round(W)}-${Math.round(horizon)}`;
  const rowY = (k: number, n: number) => horizon + depth * Math.pow(k / n, 1.9);
  const rays = (step: number) => Array.from({ length: Math.ceil((W * 3) / step) + 1 }, (_, k) => -W + k * step);
  // punto del rayo que nace en xb (al pie del cuadro, y = H) a la altura y
  const along = (xb: number, y: number) => vx + (xb - vx) * ((y - vy) / (H - vy));
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.bgTop} stopOpacity={0.28} />
          <stop offset="0.35" stopColor={s.bgTop} stopOpacity={0.06} />
          <stop offset="1" stopColor="#000" stopOpacity={0.22} />
        </linearGradient>
      </defs>
      <rect x={0} y={horizon} width={W} height={depth} fill={s.floor ?? s.ground} />
      {kind === "damero" &&
        Array.from({ length: 9 }, (_, r) =>
          rays(150).map((xb, c) => {
            if ((r + c) % 2) return null;
            const y0 = rowY(r, 9), y1 = rowY(r + 1, 9);
            const pts = [[along(xb, y0), y0], [along(xb + 150, y0), y0], [along(xb + 150, y1), y1], [along(xb, y1), y1]];
            return <polygon key={`${r}-${c}`} points={pts.map((q) => q.join(",")).join(" ")} fill={s.bgTop} opacity={0.3} />;
          }),
        )}
      {kind === "tablas" && (
        <g stroke={s.groundLine} strokeWidth={lw} opacity={0.5}>
          {rays(110).map((xb, k) => <path key={`r${k}`} d={`M${along(xb, horizon)},${horizon} L${xb},${H}`} />)}
          {Array.from({ length: 7 }, (_, k) => <path key={`h${k}`} d={`M0,${rowY(k + 1, 8)} H${W}`} opacity={0.5} />)}
        </g>
      )}
      {kind === "liso" && (
        <g stroke={s.groundLine} strokeWidth={lw * 0.8} opacity={0.22}>
          {rays(260).map((xb, k) => <path key={`r${k}`} d={`M${along(xb, horizon)},${horizon} L${xb},${H}`} />)}
        </g>
      )}
      <rect x={0} y={horizon} width={W} height={depth} fill={`url(#${gid})`} />
      {/* oclusión: sombra suave donde la pared toca el piso, y zócalo */}
      <rect x={0} y={horizon - H * 0.035} width={W} height={H * 0.035} fill="#000" opacity={0.1} />
      <rect x={0} y={horizon} width={W} height={H * 0.03} fill="#000" opacity={0.16} />
      <path d={`M0,${horizon} H${W}`} stroke={s.groundLine} strokeWidth={s.lineWidth} />
    </g>
  );
};
