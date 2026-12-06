import React from "react";
import type { VisualStyle } from "../styles";

export type WallKind = "liso" | "azulejo" | "madera" | "ladrillo" | "franja";
export type FloorKind = "liso" | "damero" | "tablas";

/** Pared de la locación: de y = 0 a `horizon`, ancho `W` (px de locación). Estática. */
export const Wall: React.FC<{ kind: WallKind; style: VisualStyle; W: number; horizon: number }> = ({ kind, style: s, W, horizon }) => {
  const lw = s.lineWidth * 0.35;
  const line = { stroke: s.groundLine, strokeWidth: lw, opacity: 0.55 };
  const rows = (step: number) => Array.from({ length: Math.ceil(horizon / step) }, (_, i) => i * step);
  return (
    <g>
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
          <path d={`M0,${horizon * 0.62} H${W}`} stroke={s.palette[0]} strokeWidth={s.lineWidth * 0.8} />
        </g>
      )}
      <rect x={0} y={horizon - 14} width={W} height={14} fill={s.ground} />
    </g>
  );
};

/** Piso: de `horizon` al alto `H`. */
export const Floor: React.FC<{ kind: FloorKind; style: VisualStyle; W: number; H: number; horizon: number }> = ({ kind, style: s, W, H, horizon }) => {
  const lw = s.lineWidth * 0.35;
  return (
    <g>
      <rect x={0} y={horizon} width={W} height={H - horizon} fill={s.ground} />
      {kind === "damero" &&
        Array.from({ length: Math.ceil((H - horizon) / 60) }, (_, r) =>
          Array.from({ length: Math.ceil(W / 60) }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 60} y={horizon + r * 60} width={60} height={60} fill={s.bgTop} opacity={0.35} /> : null)),
        )}
      {kind === "tablas" && Array.from({ length: Math.ceil((H - horizon) / 34) }, (_, r) => <path key={r} d={`M0,${horizon + r * 34} H${W}`} stroke={s.groundLine} strokeWidth={lw} opacity={0.5} />)}
      <path d={`M0,${horizon} H${W}`} stroke={s.groundLine} strokeWidth={s.lineWidth} />
    </g>
  );
};
