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
  return (
    <g>
      <rect x={0} y={horizon} width={W} height={H - horizon} fill={s.floor ?? s.ground} />
      {kind === "damero" &&
        Array.from({ length: Math.ceil((H - horizon) / 60) }, (_, r) =>
          Array.from({ length: Math.ceil(W / 60) }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 60} y={horizon + r * 60} width={60} height={60} fill={s.bgTop} opacity={0.35} /> : null)),
        )}
      {kind === "tablas" && Array.from({ length: Math.ceil((H - horizon) / 34) }, (_, r) => <path key={r} d={`M0,${horizon + r * 34} H${W}`} stroke={s.groundLine} strokeWidth={lw} opacity={0.5} />)}
      <path d={`M0,${horizon} H${W}`} stroke={s.groundLine} strokeWidth={s.lineWidth} />
    </g>
  );
};
