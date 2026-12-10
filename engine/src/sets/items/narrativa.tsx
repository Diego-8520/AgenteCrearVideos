import React from "react";
import { accent, inkPen, pen, type ItemDef, type ItemProps } from "./types";
import type { NARRATIVA_NAMES } from "./names";

/* Piezas narrativas: objetos-personaje (nota de voz), agenda, hogar, transporte y oficio de tatuaje.
 * Mismas reglas que el resto: solo tokens del estilo, animación desde `frame`. */
type D = React.FC<ItemProps>;
const def = (draw: D, aspect: number, height: number, layer: ItemDef["layer"] = "medio"): ItemDef => ({ draw, aspect, height, layer, tags: ["oficio"] });

/** Nota de voz con ojos: cápsula, ojos cuadrados (cursor) y barras que "hablan". */
const notaVoz = (mood: "feliz" | "triste"): D => ({ style: s, w, h, frame, color }) => {
  const c = accent(s, color);
  const sad = mood === "triste";
  const bars = 7;
  return (
    <g>
      <rect x={0} y={h * 0.1} width={w} height={h * 0.9} rx={h * 0.45} fill={s.bgBottom} stroke={c} strokeWidth={s.lineWidth * 0.9} />
      {/* ojos */}
      {[0.32, 0.5].map((ex, i) => {
        const blink = Math.floor(frame / 3) % 40 === 0 ? 0.2 : 1;
        return <rect key={i} x={w * ex - h * 0.06} y={h * (sad ? 0.36 : 0.3) - h * 0.08 * blink} width={h * 0.12} height={h * 0.16 * blink} fill={c} />;
      })}
      {sad && <path d={`M${w * 0.27},${h * 0.24} l${h * 0.14},${h * 0.06} M${w * 0.55},${h * 0.24} l${-h * 0.14},${h * 0.06}`} stroke={c} strokeWidth={s.lineWidth * 0.5} strokeLinecap="round" />}
      {/* barras: boca y onda a la vez */}
      {Array.from({ length: bars }).map((_, i) => {
        const amp = sad ? 0.12 : 0.18 + 0.16 * Math.abs(Math.sin(frame / 3.2 + i * 1.3));
        const bx = w * (0.3 + (i / (bars - 1)) * 0.5);
        return <rect key={i} x={bx - w * 0.018} y={h * 0.68 - h * amp} width={w * 0.036} height={h * amp * 2} rx={w * 0.018} fill={c} opacity={sad ? 0.5 : 1} />;
      })}
      {/* botón de reproducir */}
      <path d={`M${w * 0.1},${h * 0.4} L${w * 0.19},${h * 0.55} L${w * 0.1},${h * 0.7} Z`} fill={c} opacity={0.9} />
    </g>
  );
};

/** Calendario semanal: 5 días × 4 franjas; `color` marca la franja libre/apartada (jueves 4 p. m.). */
const Calendario: D = ({ style: s, w, h, color, frame }) => {
  const c = accent(s, color);
  const cols = 5, rows = 4;
  const cw = w / cols, top = h * 0.2, rh = (h - top) / rows;
  const ocupadas = new Set(["0-0", "1-2", "2-1", "4-3", "0-3", "2-3", "1-0", "4-0"]);
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} fill={s.bgTop} {...pen(s)} />
      <rect x={0} y={0} width={w} height={top} fill={s.ground} {...pen(s)} />
      {["L", "M", "M", "J", "V"].map((d, i) => <text key={i} x={cw * (i + 0.5)} y={top * 0.7} textAnchor="middle" fontSize={top * 0.55} fontFamily="JetBrains Mono" fill={s.text}>{d}</text>)}
      {Array.from({ length: cols * rows }).map((_, k) => {
        const ci = k % cols, ri = Math.floor(k / cols);
        const libre = ci === 3 && ri === 2;
        const occ = ocupadas.has(`${ci}-${ri}`);
        return (
          <rect key={k} x={cw * ci + cw * 0.08} y={top + rh * ri + rh * 0.12} width={cw * 0.84} height={rh * 0.76}
            fill={libre ? c : occ ? s.groundLine : "none"} opacity={libre ? 0.55 + 0.45 * Math.abs(Math.sin(frame / 10)) : occ ? 0.35 : 1}
            stroke={libre ? c : s.groundLine} strokeWidth={s.lineWidth * 0.3} strokeDasharray={libre || occ ? undefined : "6 6"} />
        );
      })}
    </g>
  );
};

/** Carpeta de documentos (Drive): lista de precios asomando. */
const Carpeta: D = ({ style: s, w, h, color }) => (
  <g>
    <path d={`M0,${h * 0.15} H${w * 0.38} L${w * 0.46},${h * 0.28} H${w} V${h} H0 Z`} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.12} y={0} width={w * 0.7} height={h * 0.6} fill={s.bgTop} {...pen(s, 0.7)} />
    {[0.14, 0.27, 0.4].map((y, i) => (
      <g key={i}>
        <path d={`M${w * 0.2},${h * y} h${w * 0.32}`} stroke={s.ink} strokeWidth={s.lineWidth * 0.35} strokeLinecap="round" opacity={0.6} />
        <path d={`M${w * 0.62},${h * y} h${w * 0.12}`} stroke={accent(s, color)} strokeWidth={s.lineWidth * 0.45} strokeLinecap="round" />
      </g>
    ))}
    <path d={`M0,${h * 0.42} H${w} V${h} H0 Z`} fill={s.bgBottom} {...pen(s)} />
  </g>
);

/** Cama con almohada y cobija. */
const Cama: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={0} y={0} width={w * 0.06} height={h} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.03} y={h * 0.45} width={w * 0.95} height={h * 0.3} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.08} y={h * 0.28} width={w * 0.22} height={h * 0.2} rx={h * 0.08} fill={s.bgTop} {...pen(s, 0.7)} />
    <path d={`M${w * 0.32},${h * 0.42} Q${w * 0.6},${h * 0.3} ${w * 0.98},${h * 0.42} V${h * 0.62} H${w * 0.32} Z`} fill={accent(s, color)} opacity={0.25} {...pen(s, 0.7)} />
    <path d={`M${w * 0.06},${h * 0.75} V${h} M${w * 0.95},${h * 0.75} V${h}`} {...pen(s)} />
  </g>
);

/** Banco de andén. */
const Banco: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.25} fill={s.ground} {...pen(s)} />
    <rect x={0} y={h * 0.45} width={w} height={h * 0.2} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.1},${h * 0.65} V${h} M${w * 0.9},${h * 0.65} V${h}`} {...pen(s)} />
  </g>
);

/** Vagón de metro: ventanas iluminadas con `color`, puertas al centro. */
const Vagon: D = ({ style: s, w, h, color, frame }) => {
  const c = accent(s, color);
  return (
    <g>
      <rect x={0} y={h * 0.05} width={w} height={h * 0.85} rx={h * 0.08} fill={s.bgTop} {...pen(s, 1.1)} />
      {[0.06, 0.22, 0.62, 0.78].map((x, i) => (
        <rect key={i} x={w * x} y={h * 0.2} width={w * 0.14} height={h * 0.28} fill={c} opacity={0.25 + 0.1 * Math.sin(frame / 12 + i)} {...pen(s, 0.5)} />
      ))}
      <rect x={w * 0.42} y={h * 0.18} width={w * 0.08} height={h * 0.68} fill={s.ground} {...pen(s, 0.7)} />
      <rect x={w * 0.5} y={h * 0.18} width={w * 0.08} height={h * 0.68} fill={s.ground} {...pen(s, 0.7)} />
      <rect x={0} y={h * 0.6} width={w} height={h * 0.05} fill={c} />
      <circle cx={w * 0.2} cy={h * 0.95} r={h * 0.05} fill={s.ground} {...pen(s, 0.6)} />
      <circle cx={w * 0.8} cy={h * 0.95} r={h * 0.05} fill={s.ground} {...pen(s, 0.6)} />
    </g>
  );
};

/** Persiana metálica cerrada (negocio cerrado). */
const Persiana: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.08} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.02} y={h * 0.08} width={w * 0.96} height={h * 0.92} fill={s.bgTop} {...pen(s)} />
    {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${w * 0.02},${h * (0.16 + i * 0.075)} H${w * 0.98}`} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.3} opacity={0.6} />)}
    <rect x={w * 0.44} y={h * 0.9} width={w * 0.12} height={h * 0.04} fill={s.groundLine} />
  </g>
);

/** Máquina de tatuar (detalle sobre mesa). */
const MaquinaTatuaje: D = ({ style: s, w, h, color, frame }) => (
  <g transform={`translate(0 ${Math.sin(frame * 2.2) * h * 0.01})`}>
    <rect x={w * 0.05} y={h * 0.25} width={w * 0.55} height={h * 0.35} rx={h * 0.1} fill={s.ground} {...inkPen(s)} />
    <circle cx={w * 0.2} cy={h * 0.42} r={h * 0.12} fill={accent(s, color)} />
    <path d={`M${w * 0.6},${h * 0.42} L${w * 0.98},${h * 0.62}`} {...inkPen(s, 1.2)} />
    <path d={`M${w * 0.3},${h * 0.6} V${h}`} {...inkPen(s, 0.8)} />
  </g>
);

/** Pared de diseños (flash): cuadrícula de bocetos. */
const FlashTatuajes: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.bgTop} {...pen(s, 1.1)} />
    {Array.from({ length: 6 }).map((_, k) => {
      const cx = w * (0.2 + (k % 3) * 0.3), cy = h * (0.28 + Math.floor(k / 3) * 0.44), r = Math.min(w, h) * 0.11;
      const shapes = [
        `M${cx - r},${cy} Q${cx},${cy - r * 1.6} ${cx + r},${cy} Q${cx},${cy + r * 1.6} ${cx - r},${cy}`,
        `M${cx},${cy - r} L${cx + r * 0.3},${cy - r * 0.3} L${cx + r},${cy} L${cx + r * 0.3},${cy + r * 0.3} L${cx},${cy + r} L${cx - r * 0.3},${cy + r * 0.3} L${cx - r},${cy} L${cx - r * 0.3},${cy - r * 0.3} Z`,
        `M${cx - r},${cy + r * 0.6} L${cx},${cy - r} L${cx + r},${cy + r * 0.6} Z`,
      ];
      return <path key={k} d={shapes[k % 3]} fill="none" stroke={k === 4 ? accent(s, color) : s.ink} strokeWidth={s.lineWidth * 0.4} opacity={k === 4 ? 1 : 0.6} />;
    })}
  </g>
);

export const NARRATIVA: Record<(typeof NARRATIVA_NAMES)[number], ItemDef> = {
  "nota-voz": def(notaVoz("feliz"), 1.7, 0.12),
  "nota-voz-triste": def(notaVoz("triste"), 1.7, 0.12),
  "calendario": def(Calendario, 1.1, 0.2, "fondo"),
  "carpeta": def(Carpeta, 1.25, 0.14),
  "cama": def(Cama, 2.4, 0.16),
  "banco": def(Banco, 2.6, 0.07),
  "vagon": def(Vagon, 2.8, 0.26, "fondo"),
  "persiana": def(Persiana, 1.2, 0.3, "fondo"),
  "maquina-tatuaje": def(MaquinaTatuaje, 1.5, 0.05),
  "flash-tatuajes": def(FlashTatuajes, 1.35, 0.2, "fondo"),
};
