import React from "react";
import { accent, pen, type ItemDef, type ItemProps } from "./types";
import type { TECNOLOGIA_NAMES } from "./names";

/* Piezas de tecnología y objetos para explicativos: mismas reglas que las de oficio. */
type D = React.FC<ItemProps>;
const def = (draw: D, aspect: number, height: number, layer: ItemDef["layer"] = "medio"): ItemDef => ({ draw, aspect, height, layer, tags: ["tecnologia"] });

const Led: React.FC<{ x: number; y: number; r: number; on: string; frame: number; i: number }> = ({ x, y, r, on, frame, i }) => (
  <circle cx={x} cy={y} r={r} fill={on} opacity={0.45 + 0.55 * Math.abs(Math.sin(frame / 6 + i * 1.7))} />
);

const Router: D = ({ style: s, w, h, frame, color }) => (
  <g>
    <path d={`M${w * 0.22},${h * 0.55} L${w * 0.15},0 M${w * 0.78},${h * 0.55} L${w * 0.85},0`} {...pen(s, 1.1)} />
    <rect x={0} y={h * 0.5} width={w} height={h * 0.4} rx={h * 0.1} fill={s.ground} {...pen(s)} />
    {[0, 1, 2, 3].map((i) => <Led key={i} x={w * (0.2 + i * 0.12)} y={h * 0.7} r={w * 0.025} on={accent(s, color)} frame={frame} i={i} />)}
    <rect x={w * 0.1} y={h * 0.9} width={w * 0.12} height={h * 0.1} fill={s.groundLine} />
    <rect x={w * 0.78} y={h * 0.9} width={w * 0.12} height={h * 0.1} fill={s.groundLine} />
  </g>
);

const OndasWifi: D = ({ style: s, w, h, frame, color }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const r = w * (0.18 + i * 0.16);
      const op = 0.3 + 0.7 * Math.max(0, Math.sin(frame / 8 - i * 0.9));
      return <path key={i} d={`M${w / 2 - r * 0.8},${h * 0.85 - r * 0.6} A${r},${r} 0 0 1 ${w / 2 + r * 0.8},${h * 0.85 - r * 0.6}`} fill="none" stroke={accent(s, color)} strokeWidth={s.lineWidth * 1.1} strokeLinecap="round" opacity={op} />;
    })}
    <circle cx={w / 2} cy={h * 0.88} r={w * 0.07} fill={accent(s, color)} />
  </g>
);

const Servidor: D = ({ style: s, w, h, frame, color }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={8} fill={s.bgBottom} {...pen(s)} />
    {Array.from({ length: 5 }).map((_, i) => (
      <g key={i}>
        <rect x={w * 0.08} y={h * (0.05 + i * 0.18)} width={w * 0.84} height={h * 0.14} rx={4} fill={s.ground} {...pen(s, 0.6)} />
        <Led x={w * 0.2} y={h * (0.12 + i * 0.18)} r={w * 0.04} on={accent(s, color)} frame={frame} i={i} />
        <path d={`M${w * 0.4},${h * (0.12 + i * 0.18)} h${w * 0.42}`} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.4} strokeDasharray="6 6" />
      </g>
    ))}
  </g>
);

const Nube: D = ({ style: s, w, h }) => (
  <path d={`M${w * 0.22},${h * 0.95} A${w * 0.2},${h * 0.3} 0 0 1 ${w * 0.2},${h * 0.4} A${w * 0.25},${h * 0.38} 0 0 1 ${w * 0.62},${h * 0.25} A${w * 0.22},${h * 0.32} 0 0 1 ${w * 0.82},${h * 0.95} Z`} fill={s.bgTop} {...pen(s)} />
);

const Laptop: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={w * 0.1} y={0} width={w * 0.8} height={h * 0.78} rx={8} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.16} y={h * 0.07} width={w * 0.68} height={h * 0.62} fill={s.cold} opacity={0.45} />
    <path d={`M${w * 0.22},${h * 0.2} h${w * 0.3} M${w * 0.22},${h * 0.32} h${w * 0.45} M${w * 0.22},${h * 0.44} h${w * 0.2}`} stroke={accent(s, color)} strokeWidth={s.lineWidth * 0.5} strokeLinecap="round" />
    <path d={`M0,${h} L${w * 0.08},${h * 0.8} H${w * 0.92} L${w},${h} Z`} fill={s.bgTop} {...pen(s)} />
  </g>
);

const Telefono: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={w * 0.18} fill={s.bgBottom} {...pen(s)} />
    <rect x={w * 0.1} y={h * 0.08} width={w * 0.8} height={h * 0.82} rx={w * 0.08} fill={s.cold} opacity={0.4} />
    <rect x={w * 0.35} y={h * 0.03} width={w * 0.3} height={h * 0.025} rx={4} fill={s.groundLine} />
    <rect x={w * 0.2} y={h * 0.2} width={w * 0.6} height={h * 0.12} rx={8} fill={accent(s, color)} opacity={0.9} />
    <rect x={w * 0.2} y={h * 0.38} width={w * 0.45} height={h * 0.08} rx={8} fill={s.text} opacity={0.5} />
  </g>
);

const Monitor: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.72} rx={8} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.05} y={h * 0.06} width={w * 0.9} height={h * 0.58} fill={s.cold} opacity={0.4} />
    <path d={`M${w * 0.15},${h * 0.5} L${w * 0.35},${h * 0.35} L${w * 0.55},${h * 0.42} L${w * 0.8},${h * 0.18}`} fill="none" stroke={accent(s, color)} strokeWidth={s.lineWidth * 0.7} strokeLinecap="round" />
    <path d={`M${w / 2},${h * 0.72} V${h * 0.92} M${w * 0.3},${h} H${w * 0.7}`} {...pen(s, 1.2)} />
  </g>
);

const TorreAntena: D = ({ style: s, w, h }) => (
  <g>
    <path d={`M${w * 0.1},${h} L${w / 2},${h * 0.1} L${w * 0.9},${h} M${w * 0.25},${h * 0.66} H${w * 0.75} M${w * 0.35},${h * 0.42} H${w * 0.65} M${w * 0.25},${h * 0.66} L${w * 0.65},${h * 0.42} M${w * 0.75},${h * 0.66} L${w * 0.35},${h * 0.42}`} fill="none" {...pen(s)} />
    <circle cx={w / 2} cy={h * 0.08} r={w * 0.07} fill={s.palette[0]} />
  </g>
);

const Satelite: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={h * 0.35} width={w * 0.32} height={h * 0.3} fill={s.cold} {...pen(s, 0.7)} />
    <rect x={w * 0.68} y={h * 0.35} width={w * 0.32} height={h * 0.3} fill={s.cold} {...pen(s, 0.7)} />
    <path d={`M${w * 0.32},${h / 2} H${w * 0.68}`} {...pen(s)} />
    <rect x={w * 0.38} y={h * 0.25} width={w * 0.24} height={h * 0.5} rx={6} fill={s.ground} {...pen(s)} />
    <path d={`M${w / 2},${h * 0.25} L${w / 2},${h * 0.05}`} {...pen(s, 0.6)} />
    <circle cx={w / 2} cy={h * 0.05} r={w * 0.03} fill={s.palette[0]} />
  </g>
);

const CableRollo: D = ({ style: s, w, h }) => (
  <g>
    {[0.42, 0.32, 0.22].map((r) => <circle key={r} cx={w / 2} cy={h / 2} r={w * r} fill="none" stroke={s.palette[0]} strokeWidth={s.lineWidth * 0.9} />)}
    <path d={`M${w * 0.92},${h / 2} q${w * 0.1},${h * 0.3} ${-w * 0.05},${h * 0.48}`} fill="none" stroke={s.palette[0]} strokeWidth={s.lineWidth * 0.9} strokeLinecap="round" />
  </g>
);

const Chip: D = ({ style: s, w, h, color }) => (
  <g>
    {Array.from({ length: 5 }).map((_, i) => (
      <g key={i}>
        <path d={`M${w * (0.25 + i * 0.125)},0 v${h * 0.2} M${w * (0.25 + i * 0.125)},${h} v${-h * 0.2} M0,${h * (0.25 + i * 0.125)} h${w * 0.2} M${w},${h * (0.25 + i * 0.125)} h${-w * 0.2}`} {...pen(s, 0.6)} />
      </g>
    ))}
    <rect x={w * 0.18} y={h * 0.18} width={w * 0.64} height={h * 0.64} rx={8} fill={s.bgBottom} {...pen(s)} />
    <rect x={w * 0.34} y={h * 0.34} width={w * 0.32} height={h * 0.32} rx={4} fill={accent(s, color)} opacity={0.85} />
  </g>
);

const BaseDatos: D = ({ style: s, w, h }) => (
  <g>
    <path d={`M0,${h * 0.12} V${h * 0.88} A${w / 2},${h * 0.12} 0 0 0 ${w},${h * 0.88} V${h * 0.12}`} fill={s.ground} {...pen(s)} />
    <path d={`M0,${h * 0.4} A${w / 2},${h * 0.12} 0 0 0 ${w},${h * 0.4} M0,${h * 0.64} A${w / 2},${h * 0.12} 0 0 0 ${w},${h * 0.64}`} fill="none" {...pen(s, 0.7)} />
    <ellipse cx={w / 2} cy={h * 0.12} rx={w / 2} ry={h * 0.12} fill={s.palette[0]} {...pen(s)} />
  </g>
);

const Candado: D = ({ style: s, w, h, color }) => (
  <g>
    <path d={`M${w * 0.25},${h * 0.45} V${h * 0.28} A${w * 0.25},${h * 0.25} 0 0 1 ${w * 0.75},${h * 0.28} V${h * 0.45}`} fill="none" {...pen(s, 1.4)} />
    <rect x={w * 0.05} y={h * 0.42} width={w * 0.9} height={h * 0.58} rx={10} fill={accent(s, color)} {...pen(s)} />
    <circle cx={w / 2} cy={h * 0.66} r={w * 0.07} fill={s.bgBottom} />
    <rect x={w * 0.47} y={h * 0.68} width={w * 0.06} height={h * 0.15} fill={s.bgBottom} />
  </g>
);

const Llave: D = ({ style: s, w, h }) => (
  <g>
    <circle cx={w * 0.22} cy={h / 2} r={w * 0.2} fill={s.warm} {...pen(s)} />
    <circle cx={w * 0.22} cy={h / 2} r={w * 0.07} fill={s.bgBottom} />
    <path d={`M${w * 0.42},${h / 2} H${w} M${w * 0.82},${h / 2} v${h * 0.25} M${w * 0.68},${h / 2} v${h * 0.18}`} fill="none" {...pen(s, 1.2)} />
  </g>
);

const PaqueteDatos: D = ({ style: s, w, h, color }) => (
  <g>
    <path d={`M${w / 2},0 L${w},${h * 0.25} V${h * 0.75} L${w / 2},${h} L0,${h * 0.75} V${h * 0.25} Z`} fill={accent(s, color)} {...pen(s)} />
    <path d={`M0,${h * 0.25} L${w / 2},${h / 2} L${w},${h * 0.25} M${w / 2},${h / 2} V${h}`} fill="none" {...pen(s, 0.7)} />
  </g>
);

const Sobre: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={6} fill={s.bgTop} {...pen(s)} />
    <path d={`M0,0 L${w / 2},${h * 0.55} L${w},0`} fill="none" {...pen(s)} />
  </g>
);

const GloboTierra: D = ({ style: s, w, h, frame, fx }) => {
  const off = fx === "spin" ? ((frame * 1.5) % w) : 0;
  const id = `globo-${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs><clipPath id={id}><circle cx={w / 2} cy={h / 2} r={w * 0.46} /></clipPath></defs>
      <circle cx={w / 2} cy={h / 2} r={w * 0.46} fill={s.cold} />
      <g clipPath={`url(#${id})`}>
        {[-w, 0].map((dx) => (
          <g key={dx} transform={`translate(${dx + off} 0)`}>
            <path d={`M${w * 0.2},${h * 0.3} q${w * 0.15},${-h * 0.15} ${w * 0.3},0 t${w * 0.1},${h * 0.2} q${-w * 0.2},${h * 0.1} ${-w * 0.35},${-h * 0.05} z`} fill={s.palette[2] ?? s.warm} />
            <path d={`M${w * 0.6},${h * 0.6} q${w * 0.12},${-h * 0.05} ${w * 0.2},${h * 0.08} q${-w * 0.05},${h * 0.15} ${-w * 0.18},${h * 0.1} z`} fill={s.palette[2] ?? s.warm} />
          </g>
        ))}
      </g>
      <circle cx={w / 2} cy={h / 2} r={w * 0.46} fill="none" {...pen(s)} />
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.2} ry={w * 0.46} fill="none" {...pen(s, 0.4)} />
      <path d={`M${w * 0.04},${h / 2} H${w * 0.96}`} {...pen(s, 0.4)} />
    </g>
  );
};

const Casa: D = ({ style: s, w, h }) => (
  <g>
    <path d={`M${w * 0.05},${h * 0.45} L${w / 2},${h * 0.05} L${w * 0.95},${h * 0.45}`} fill={s.palette[0]} {...pen(s)} />
    <rect x={w * 0.14} y={h * 0.42} width={w * 0.72} height={h * 0.58} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.42} y={h * 0.65} width={w * 0.16} height={h * 0.35} fill={s.bgBottom} {...pen(s, 0.6)} />
    <rect x={w * 0.2} y={h * 0.52} width={w * 0.15} height={h * 0.13} fill={s.warm} {...pen(s, 0.6)} />
    <rect x={w * 0.65} y={h * 0.52} width={w * 0.15} height={h * 0.13} fill={s.warm} {...pen(s, 0.6)} />
  </g>
);

const Edificio: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.ground} {...pen(s)} />
    {Array.from({ length: 18 }).map((_, i) => (
      <rect key={i} x={w * (0.12 + (i % 3) * 0.28)} y={h * (0.05 + Math.floor(i / 3) * 0.15)} width={w * 0.18} height={h * 0.08} fill={(i * 7) % 3 === 0 ? s.warm : s.bgBottom} {...pen(s, 0.4)} />
    ))}
  </g>
);

const Engranaje: D = ({ style: s, w, h, frame, fx, color }) => {
  const teeth = 8;
  const pts = Array.from({ length: teeth * 2 }).map((_, i) => {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const r = i % 2 ? w * 0.36 : w * 0.48;
    return `${w / 2 + Math.cos(a) * r},${h / 2 + Math.sin(a) * r}`;
  });
  return (
    <g transform={fx === "spin" ? `rotate(${frame * 3} ${w / 2} ${h / 2})` : undefined}>
      <polygon points={pts.join(" ")} fill={accent(s, color)} {...pen(s)} />
      <circle cx={w / 2} cy={h / 2} r={w * 0.14} fill={s.bgBottom} {...pen(s, 0.6)} />
    </g>
  );
};

const Bombilla: D = ({ style: s, w, h, fx }) => (
  <g>
    <path d={`M${w * 0.32},${h * 0.7} C${w * 0.1},${h * 0.5} ${w * 0.05},${h * 0.05} ${w / 2},${h * 0.02} C${w * 0.95},${h * 0.05} ${w * 0.9},${h * 0.5} ${w * 0.68},${h * 0.7} Z`} fill={fx === "off" ? s.ground : s.warm} {...pen(s)} />
    <rect x={w * 0.32} y={h * 0.72} width={w * 0.36} height={h * 0.2} rx={4} fill={s.bgBottom} {...pen(s, 0.7)} />
  </g>
);

const Bateria: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={w * 0.35} y={0} width={w * 0.3} height={h * 0.08} fill={s.groundLine} />
    <rect x={0} y={h * 0.08} width={w} height={h * 0.92} rx={10} fill={s.bgBottom} {...pen(s)} />
    {[0, 1, 2].map((i) => <rect key={i} x={w * 0.14} y={h * (0.68 - i * 0.26)} width={w * 0.72} height={h * 0.2} rx={4} fill={accent(s, color)} opacity={1 - i * 0.25} />)}
  </g>
);

const Lupa: D = ({ style: s, w, h }) => (
  <g>
    <path d={`M${w * 0.62},${h * 0.62} L${w * 0.95},${h * 0.95}`} {...pen(s, 2)} />
    <circle cx={w * 0.4} cy={h * 0.4} r={w * 0.34} fill={s.cold} fillOpacity={0.3} {...pen(s, 1.3)} />
  </g>
);

const Persona: D = ({ style: s, w, h, color }) => (
  <g>
    <circle cx={w / 2} cy={h * 0.2} r={w * 0.2} fill={s.bgTop} {...pen(s)} />
    <path d={`M${w * 0.05},${h} V${h * 0.7} A${w * 0.45},${h * 0.28} 0 0 1 ${w * 0.95},${h * 0.7} V${h} Z`} fill={accent(s, color)} {...pen(s)} />
  </g>
);

export const TECNOLOGIA = {
  router: def(Router, 1.4, 0.08),
  "ondas-wifi": def(OndasWifi, 1.2, 0.1),
  servidor: def(Servidor, 0.6, 0.3),
  nube: def(Nube, 1.6, 0.12, "fondo"),
  laptop: def(Laptop, 1.4, 0.1),
  telefono: def(Telefono, 0.5, 0.12),
  monitor: def(Monitor, 1.3, 0.14),
  "torre-antena": def(TorreAntena, 0.5, 0.36, "fondo"),
  satelite: def(Satelite, 1.6, 0.1, "fondo"),
  "cable-rollo": def(CableRollo, 1, 0.08),
  chip: def(Chip, 1, 0.12),
  "base-datos": def(BaseDatos, 0.8, 0.14),
  candado: def(Candado, 0.8, 0.1),
  llave: def(Llave, 2, 0.05),
  "paquete-datos": def(PaqueteDatos, 0.9, 0.06),
  sobre: def(Sobre, 1.5, 0.06),
  "globo-tierra": def(GloboTierra, 1, 0.22),
  casa: def(Casa, 1.1, 0.2),
  edificio: def(Edificio, 0.55, 0.4, "fondo"),
  engranaje: def(Engranaje, 1, 0.12),
  bombilla: def(Bombilla, 0.7, 0.12),
  bateria: def(Bateria, 0.55, 0.12),
  lupa: def(Lupa, 1, 0.12),
  persona: def(Persona, 0.7, 0.16),
} satisfies Record<(typeof TECNOLOGIA_NAMES)[number], ItemDef>;
