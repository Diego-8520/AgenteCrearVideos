import React from "react";
import { shade } from "../../styles";

/**
 * Prenda dibujada con detalle (cuello, costuras, botones, pliegues y sombra de tela) en la caja (0,0)-(w,h).
 * La usan el perchero y el maniquí del escenario, el catálogo del celular (modo "shop") y las fotos del chat.
 * Color local por prenda (knowledge/color.md): el que pida quien la usa, nunca un baño de un solo tono.
 */
export type PrendaKind = "blusa" | "camisa" | "vestido" | "pantalon" | "chaqueta";
export const PRENDAS: PrendaKind[] = ["blusa", "camisa", "vestido", "pantalon", "chaqueta"];

type Props = { kind: PrendaKind; w: number; h: number; fill: string; line: string; lw?: number; hanger?: boolean; sway?: number };

export const Prenda: React.FC<Props> = ({ kind, w, h, fill, line, lw = 3, hanger = false, sway = 0 }) => {
  const shadow = shade(fill, -0.22);
  const light = shade(fill, 0.18);
  const st = { stroke: line, strokeWidth: lw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const seam = { stroke: shade(fill, -0.38), strokeWidth: lw * 0.45, strokeDasharray: `${lw * 1.4} ${lw * 1.2}`, fill: "none" };
  const fold = { stroke: shadow, strokeWidth: lw * 0.8, fill: "none", strokeLinecap: "round" as const };
  const top = hanger ? h * 0.14 : 0;
  const H = h - top;
  const X = (k: number) => w * k;
  const Y = (k: number) => top + H * k;
  let body: React.ReactNode;
  if (kind === "pantalon") {
    body = (
      <g>
        <path d={`M${X(0.2)},${Y(0.02)} H${X(0.8)} L${X(0.86)},${Y(1)} H${X(0.56)} L${X(0.5)},${Y(0.3)} L${X(0.44)},${Y(1)} H${X(0.14)} Z`} fill={fill} {...st} />
        <rect x={X(0.2)} y={Y(0.02)} width={X(0.6)} height={H * 0.07} fill={shadow} {...st} />
        <path d={`M${X(0.5)},${Y(0.09)} V${Y(0.3)}`} {...seam} />
        <path d={`M${X(0.27)},${Y(0.12)} q${X(0.06)},${H * 0.08} ${X(0.14)},${H * 0.05} M${X(0.73)},${Y(0.12)} q${-X(0.06)},${H * 0.08} ${-X(0.14)},${H * 0.05}`} fill="none" stroke={shade(fill, -0.38)} strokeWidth={lw * 0.6} />
        <path d={`M${X(0.3)},${Y(0.4)} L${X(0.27)},${Y(0.95)} M${X(0.7)},${Y(0.4)} L${X(0.73)},${Y(0.95)}`} {...fold} />
        <path d={`M${X(0.15)},${Y(0.92)} H${X(0.43)} M${X(0.57)},${Y(0.92)} H${X(0.85)}`} {...seam} />
      </g>
    );
  } else {
    const long = kind === "vestido";
    const sleeveLong = kind === "camisa" || kind === "chaqueta";
    const hem = long ? 1 : 0.92;
    const flare = long ? 0.06 : 0;
    // torso + mangas
    const torso = `M${X(0.34)},${Y(0.04)} Q${X(0.5)},${Y(0.12)} ${X(0.66)},${Y(0.04)} L${X(0.84)},${Y(0.1)} ${sleeveLong ? `L${X(0.98)},${Y(0.62)} L${X(0.86)},${Y(0.66)} L${X(0.78)},${Y(0.32)}` : `L${X(0.96)},${Y(0.3)} L${X(0.82)},${Y(0.38)} L${X(0.76)},${Y(0.3)}`} ${long ? `L${X(0.72)},${Y(0.42)} L${X(0.84 + flare)},${Y(hem)} L${X(0.16 - flare)},${Y(hem)} L${X(0.28)},${Y(0.42)}` : `L${X(0.76)},${Y(hem)} L${X(0.24)},${Y(hem)}`} L${X(0.24)},${Y(0.3)} ${sleeveLong ? `L${X(0.22)},${Y(0.32)} L${X(0.14)},${Y(0.66)} L${X(0.02)},${Y(0.62)}` : `L${X(0.18)},${Y(0.38)} L${X(0.04)},${Y(0.3)}`} L${X(0.16)},${Y(0.1)} Z`;
    body = (
      <g>
        <path d={torso} fill={fill} {...st} />
        {/* luz de un lado y sombra del otro: volumen de tela */}
        <path d={`M${X(0.3)},${Y(0.14)} Q${X(0.27)},${Y(0.5)} ${X(long ? 0.24 : 0.28)},${Y(hem - 0.03)}`} stroke={light} strokeWidth={lw * 1.6} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d={`M${X(0.7)},${Y(0.16)} Q${X(0.73)},${Y(0.55)} ${X(long ? 0.78 : 0.72)},${Y(hem - 0.03)}`} {...fold} />
        {/* costuras de hombro y ruedo */}
        <path d={`M${X(0.24)},${Y(0.3)} L${X(0.18)},${Y(0.11)} M${X(0.76)},${Y(0.3)} L${X(0.82)},${Y(0.11)}`} {...seam} />
        <path d={long ? `M${X(0.18 - flare)},${Y(hem - 0.04)} H${X(0.82 + flare)}` : `M${X(0.25)},${Y(hem - 0.04)} H${X(0.75)}`} {...seam} />
        {kind === "camisa" && (
          <g>
            <path d={`M${X(0.36)},${Y(0.05)} L${X(0.44)},${Y(0.16)} L${X(0.5)},${Y(0.09)} L${X(0.56)},${Y(0.16)} L${X(0.64)},${Y(0.05)}`} fill={light} {...st} strokeWidth={lw * 0.8} />
            <path d={`M${X(0.5)},${Y(0.1)} V${Y(hem)}`} stroke={line} strokeWidth={lw * 0.6} />
            {[0.22, 0.4, 0.58, 0.76].map((k) => <circle key={k} cx={X(0.53)} cy={Y(k)} r={lw * 0.9} fill={light} stroke={line} strokeWidth={lw * 0.4} />)}
            <rect x={X(0.6)} y={Y(0.24)} width={X(0.1)} height={H * 0.09} fill="none" stroke={shade(fill, -0.38)} strokeWidth={lw * 0.6} />
          </g>
        )}
        {kind === "chaqueta" && (
          <g>
            <path d={`M${X(0.4)},${Y(0.07)} L${X(0.47)},${Y(0.5)} L${X(0.5)},${Y(hem)} M${X(0.6)},${Y(0.07)} L${X(0.53)},${Y(0.5)} L${X(0.5)},${Y(hem)}`} fill="none" stroke={line} strokeWidth={lw * 0.7} />
            <path d={`M${X(0.4)},${Y(0.07)} L${X(0.33)},${Y(0.22)} L${X(0.45)},${Y(0.3)} M${X(0.6)},${Y(0.07)} L${X(0.67)},${Y(0.22)} L${X(0.55)},${Y(0.3)}`} fill={shadow} stroke={line} strokeWidth={lw * 0.7} />
            {[0.58, 0.72].map((k) => <circle key={k} cx={X(0.47)} cy={Y(k)} r={lw} fill={shadow} stroke={line} strokeWidth={lw * 0.4} />)}
            <path d={`M${X(0.28)},${Y(0.66)} h${X(0.12)} M${X(0.6)},${Y(0.66)} h${X(0.12)}`} stroke={line} strokeWidth={lw * 0.7} />
          </g>
        )}
        {kind === "blusa" && (
          <g>
            <path d={`M${X(0.4)},${Y(0.07)} Q${X(0.5)},${Y(0.2)} ${X(0.6)},${Y(0.07)}`} fill="none" stroke={shadow} strokeWidth={lw * 0.9} />
            {[0.2, 0.32].map((k) => <circle key={k} cx={X(0.5)} cy={Y(k)} r={lw * 0.7} fill={light} stroke={line} strokeWidth={lw * 0.35} />)}
            <path d={`M${X(0.4)},${Y(0.55)} q${X(0.03)},${H * 0.15} 0,${H * 0.3} M${X(0.58)},${Y(0.5)} q${-X(0.03)},${H * 0.18} 0,${H * 0.36}`} {...fold} strokeWidth={lw * 0.55} />
          </g>
        )}
        {kind === "vestido" && (
          <g>
            <path d={`M${X(0.28)},${Y(0.42)} Q${X(0.5)},${Y(0.46)} ${X(0.72)},${Y(0.42)}`} fill="none" stroke={line} strokeWidth={lw * 0.7} />
            <path d={`M${X(0.4)},${Y(0.07)} Q${X(0.5)},${Y(0.22)} ${X(0.6)},${Y(0.07)}`} fill="none" stroke={shadow} strokeWidth={lw * 0.9} />
            {[0.34, 0.5, 0.66].map((k) => <path key={k} d={`M${X(k)},${Y(0.47)} L${X(k + (k - 0.5) * 0.25)},${Y(0.95)}`} {...fold} strokeWidth={lw * 0.6} />)}
          </g>
        )}
      </g>
    );
  }
  return (
    <g transform={sway ? `rotate(${sway} ${w / 2} 0)` : undefined}>
      {hanger && (
        <g>
          <path d={`M${X(0.5)},${top * 0.45} q${X(0.06)},${-top * 0.45} 0,${-top * 0.4} q${-X(0.05)},0 ${-X(0.05)},${top * 0.12}`} fill="none" {...st} strokeWidth={lw * 0.8} />
          <path d={`M${X(0.5)},${top * 0.45} L${X(0.14)},${top + H * 0.08} H${X(0.86)} Z`} fill="none" {...st} strokeWidth={lw * 0.8} />
        </g>
      )}
      {body}
    </g>
  );
};

/** Etiqueta de precio colgada con hilo: la usan prendas del escenario y el popup "tag". */
export const EtiquetaMini: React.FC<{ x: number; y: number; s: number; paper: string; line: string; lw: number }> = ({ x, y, s, paper, line, lw }) => (
  <g transform={`translate(${x} ${y}) rotate(12)`}>
    <path d={`M0,0 q${s * 0.2},${s * 0.4} ${s * 0.1},${s * 0.8}`} fill="none" stroke={line} strokeWidth={lw * 0.4} />
    <path d={`M${s * 0.1},${s * 0.8} l${s * 0.25},${-s * 0.15} h${s * 0.5} v${s * 0.9} h${-s * 0.75} v${-s * 0.6} z`} fill={paper} stroke={line} strokeWidth={lw * 0.5} />
    <circle cx={s * 0.3} cy={s * 0.85} r={s * 0.06} fill={line} />
  </g>
);
