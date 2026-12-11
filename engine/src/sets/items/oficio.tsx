import React from "react";
import { accent, pen, type ItemDef, type ItemProps, signal } from "./types";
import { brand, color as brandColor, font, SITE } from "../../kit/tokens";
import type { OFICIO_NAMES } from "./names";
import { QrGlyph } from "./qr";
import { EtiquetaMini, Prenda, type PrendaKind } from "./prenda";
import { shade } from "../../styles";

/* Piezas de oficio: formas planas con el trazo del estilo, base apoyada en y = h. */
type D = React.FC<ItemProps>;
const def = (draw: D, aspect: number, height: number, layer: ItemDef["layer"] = "medio"): ItemDef => ({ draw, aspect, height, layer, tags: ["oficio"] });

const Espejo: D = ({ style: s, w, h }) => (
  <g>
    <rect x={w * 0.05} y={0} width={w * 0.9} height={h * 0.62} rx={w * 0.45} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.14} y={h * 0.05} width={w * 0.72} height={h * 0.52} rx={w * 0.36} fill={s.cold} opacity={0.35} />
    <path d={`M${w * 0.3},${h * 0.15} l${w * 0.18},${-h * 0.05} M${w * 0.28},${h * 0.24} l${w * 0.28},${-h * 0.08}`} stroke={s.text} strokeOpacity={0.5} strokeWidth={s.lineWidth * 0.5} />
    <rect x={0} y={h * 0.66} width={w} height={h * 0.08} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.1},${h * 0.74} V${h} M${w * 0.9},${h * 0.74} V${h}`} {...pen(s)} />
  </g>
);

const SillonBarbero: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={w * 0.2} y={0} width={w * 0.5} height={h * 0.5} rx={w * 0.12} fill={accent(s, color)} {...pen(s)} />
    <rect x={w * 0.1} y={h * 0.45} width={w * 0.8} height={h * 0.16} rx={w * 0.06} fill={accent(s, color)} {...pen(s)} />
    <rect x={w * 0.02} y={h * 0.36} width={w * 0.2} height={h * 0.08} rx={w * 0.04} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.78} y={h * 0.36} width={w * 0.2} height={h * 0.08} rx={w * 0.04} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.44} y={h * 0.61} width={w * 0.12} height={h * 0.3} fill={s.groundLine} />
    <ellipse cx={w * 0.5} cy={h * 0.95} rx={w * 0.38} ry={h * 0.05} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.7},${h * 0.66} l${w * 0.12},${h * 0.12} h${w * 0.1}`} {...pen(s)} fill="none" />
  </g>
);

const PosteBarbero: D = ({ style: s, w, h, frame }) => {
  const off = (frame * 2) % (h * 0.2);
  const id = `poste-${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <clipPath id={id}><rect x={w * 0.2} y={h * 0.12} width={w * 0.6} height={h * 0.7} rx={w * 0.3} /></clipPath>
      </defs>
      <rect x={w * 0.2} y={h * 0.12} width={w * 0.6} height={h * 0.7} rx={w * 0.3} fill={s.bgTop} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${w * 0.1},${h * 0.12 + i * h * 0.2 - off} l${w * 0.8},${-h * 0.18} v${h * 0.07} l${-w * 0.8},${h * 0.18} z`} fill={i % 2 ? s.palette[0] : s.warm} opacity={0.9} />
        ))}
      </g>
      <rect x={w * 0.2} y={h * 0.12} width={w * 0.6} height={h * 0.7} rx={w * 0.3} fill="none" {...pen(s)} />
      <rect x={w * 0.1} y={0} width={w * 0.8} height={h * 0.12} rx={w * 0.1} fill={s.ground} {...pen(s)} />
      <rect x={w * 0.1} y={h * 0.82} width={w * 0.8} height={h * 0.12} rx={w * 0.1} fill={s.ground} {...pen(s)} />
    </g>
  );
};

const Mostrador: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.14} rx={6} fill={s.bgTop} {...pen(s)} />
    <rect x={w * 0.03} y={h * 0.14} width={w * 0.94} height={h * 0.86} fill={s.ground} {...pen(s)} />
    {[0.2, 0.5, 0.8].map((x) => <rect key={x} x={w * (x - 0.12)} y={h * 0.3} width={w * 0.24} height={h * 0.55} rx={6} fill="none" {...pen(s, 0.6)} />)}
  </g>
);

const CajaRegistradora: D = ({ style: s, w, h }) => (
  <g>
    <path d={`M${w * 0.1},${h} L${w * 0.18},${h * 0.45} H${w * 0.82} L${w * 0.9},${h} Z`} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.3} y={0} width={w * 0.5} height={h * 0.38} rx={8} fill={s.bgTop} {...pen(s)} />
    <rect x={w * 0.36} y={h * 0.07} width={w * 0.38} height={h * 0.18} fill={s.cold} opacity={0.6} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={w * (0.26 + (i % 3) * 0.17)} y={h * (0.55 + Math.floor(i / 3) * 0.18)} width={w * 0.12} height={h * 0.1} rx={3} fill={s.warm} />)}
  </g>
);

const Vitrina: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={h * 0.05} width={w} height={h * 0.55} rx={8} fill={s.cold} fillOpacity={0.18} {...pen(s)} />
    <path d={`M0,${h * 0.33} H${w}`} {...pen(s, 0.6)} />
    {Array.from({ length: 4 }).map((_, k) => (
      <g key={k}>
        <ellipse cx={w * (0.15 + k * 0.23)} cy={h * 0.28} rx={w * 0.08} ry={h * 0.04} fill={s.warm} {...pen(s, 0.5)} />
        <ellipse cx={w * (0.15 + k * 0.23)} cy={h * 0.55} rx={w * 0.08} ry={h * 0.04} fill={s.palette[1] ?? s.warm} {...pen(s, 0.5)} />
      </g>
    ))}
    <rect x={w * 0.02} y={h * 0.6} width={w * 0.96} height={h * 0.4} fill={s.ground} {...pen(s)} />
  </g>
);

const Estante: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.ground} {...pen(s)} />
    {[0.25, 0.5, 0.75].map((y) => <path key={y} d={`M0,${h * y} H${w}`} {...pen(s)} />)}
    {[0, 1, 2, 3].map((r) =>
      Array.from({ length: 4 }).map((_, k) => (
        <rect key={`${r}-${k}`} x={w * (0.08 + k * 0.22)} y={h * (r * 0.25 + 0.08)} width={w * 0.14} height={h * 0.16} rx={3} fill={(r + k) % 3 === 0 ? s.warm : (r + k) % 3 === 1 ? s.palette[0] : s.bgTop} opacity={0.85} />
      )),
    )}
  </g>
);

const Horno: D = ({ style: s, w, h, frame }) => (
  <g>
    <path d={`M0,${h} V${h * 0.45} A${w * 0.5},${h * 0.45} 0 0 1 ${w},${h * 0.45} V${h} Z`} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.22},${h} V${h * 0.62} A${w * 0.28},${h * 0.25} 0 0 1 ${w * 0.78},${h * 0.62} V${h} Z`} fill={s.warm} opacity={0.4 + 0.12 * Math.sin(frame / 9)} />
    <path d={`M${w * 0.22},${h} V${h * 0.62} A${w * 0.28},${h * 0.25} 0 0 1 ${w * 0.78},${h * 0.62} V${h}`} fill="none" {...pen(s)} />
  </g>
);

const MaquinaEspresso: D = ({ style: s, w, h, frame }) => (
  <g>
    <rect x={w * 0.05} y={h * 0.1} width={w * 0.9} height={h * 0.5} rx={10} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.05} y={0} width={w * 0.9} height={h * 0.12} rx={6} fill={s.bgTop} {...pen(s)} />
    <circle cx={w * 0.25} cy={h * 0.3} r={w * 0.07} fill={s.bgTop} {...pen(s, 0.6)} />
    <circle cx={w * 0.75} cy={h * 0.3} r={w * 0.07} fill={s.bgTop} {...pen(s, 0.6)} />
    <rect x={w * 0.4} y={h * 0.6} width={w * 0.2} height={h * 0.1} fill={s.groundLine} />
    <path d={`M${w * 0.4},${h * 0.78} h${w * 0.2} l${-w * 0.03},${h * 0.16} h${-w * 0.14} z`} fill={s.bgTop} {...pen(s, 0.6)} />
    {[0, 1].map((i) => <path key={i} d={`M${w * (0.46 + i * 0.08)},${h * 0.74} q${w * 0.04},${-h * 0.06} 0,${-h * 0.1}`} stroke={s.text} strokeOpacity={0.35 + 0.25 * Math.sin(frame / 7 + i)} strokeWidth={s.lineWidth * 0.5} fill="none" />)}
    <rect x={0} y={h * 0.94} width={w} height={h * 0.06} fill={s.ground} {...pen(s)} />
  </g>
);

const PizarraMenu: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={8} fill={s.bgBottom} {...pen(s, 1.2)} />
    {Array.from({ length: 5 }).map((_, i) => (
      <g key={i}>
        <path d={`M${w * 0.12},${h * (0.2 + i * 0.15)} h${w * (0.4 + (i % 2) * 0.12)}`} stroke={s.text} strokeOpacity={0.7} strokeWidth={s.lineWidth * 0.5} />
        <circle cx={w * 0.84} cy={h * (0.2 + i * 0.15)} r={w * 0.025} fill={s.palette[0]} />
      </g>
    ))}
  </g>
);

const EstanteTazas: D = ({ style: s, w, h }) => (
  <g>
    {[0.35, 0.85].map((y) => (
      <g key={y}>
        <rect x={0} y={h * y} width={w} height={h * 0.08} fill={s.ground} {...pen(s)} />
        {Array.from({ length: 4 }).map((_, k) => (
          <g key={k}>
            <path d={`M${w * (0.08 + k * 0.23)},${h * (y - 0.24)} h${w * 0.14} v${h * 0.18} a${w * 0.07},${h * 0.06} 0 0 1 ${-w * 0.14},0 z`} fill={k % 2 ? s.bgTop : s.warm} {...pen(s, 0.6)} />
            <path d={`M${w * (0.22 + k * 0.23)},${h * (y - 0.18)} a${w * 0.03},${h * 0.04} 0 0 1 0,${h * 0.08}`} fill="none" {...pen(s, 0.6)} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

const MesaCafe: D = ({ style: s, w, h }) => (
  <g>
    <ellipse cx={w / 2} cy={h * 0.1} rx={w * 0.5} ry={h * 0.1} fill={s.bgTop} {...pen(s)} />
    <path d={`M${w / 2},${h * 0.2} V${h * 0.95}`} {...pen(s, 1.4)} />
    <path d={`M${w * 0.25},${h} L${w / 2},${h * 0.9} L${w * 0.75},${h}`} fill="none" {...pen(s)} />
    <path d={`M${w * 0.42},${h * 0.02} h${w * 0.12} v${-h * 0.0} l${-w * 0.02},${h * 0.07} h${-w * 0.08} z`} fill={s.warm} />
  </g>
);

const Camilla: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={h * 0.25} width={w} height={h * 0.22} rx={10} fill={s.bgTop} {...pen(s)} />
    <rect x={w * 0.02} y={h * 0.08} width={w * 0.24} height={h * 0.2} rx={10} fill={s.bgTop} {...pen(s)} transform={`rotate(-12 ${w * 0.14} ${h * 0.25})`} />
    <path d={`M${w * 0.1},${h * 0.47} V${h} M${w * 0.9},${h * 0.47} V${h} M${w * 0.1},${h * 0.8} H${w * 0.9}`} {...pen(s)} />
    <rect x={w * 0.3} y={h * 0.25} width={w * 0.6} height={h * 0.06} fill={s.cold} opacity={0.4} />
  </g>
);

const Escritorio: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.12} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.62} y={h * 0.12} width={w * 0.34} height={h * 0.88} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.62},${h * 0.45} h${w * 0.34} M${w * 0.62},${h * 0.75} h${w * 0.34} M${w * 0.06},${h * 0.12} V${h}`} {...pen(s)} />
    <circle cx={w * 0.79} cy={h * 0.3} r={4} fill={s.warm} />
    <circle cx={w * 0.79} cy={h * 0.6} r={4} fill={s.warm} />
  </g>
);

const Archivador: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={4} fill={s.ground} {...pen(s)} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={w * 0.08} y={h * (0.04 + i * 0.32)} width={w * 0.84} height={h * 0.28} rx={3} fill="none" {...pen(s, 0.6)} />
        <rect x={w * 0.35} y={h * (0.12 + i * 0.32)} width={w * 0.3} height={h * 0.05} rx={3} fill={s.warm} />
      </g>
    ))}
  </g>
);

const BancoHerramientas: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h * 0.45} fill={s.bgBottom} {...pen(s)} />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={w * (0.08 + (i % 5) * 0.2)} cy={h * (0.1 + Math.floor(i / 5) * 0.12)} r={3} fill={s.groundLine} />)}
    <path d={`M${w * 0.15},${h * 0.08} v${h * 0.25} M${w * 0.35},${h * 0.08} l${w * 0.05},${h * 0.25} M${w * 0.6},${h * 0.1} h${w * 0.15} v${h * 0.08}`} {...pen(s, 1.1)} stroke={s.palette[0]} />
    <rect x={0} y={h * 0.5} width={w} height={h * 0.1} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.05} y={h * 0.6} width={w * 0.9} height={h * 0.4} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.05},${h * 0.8} h${w * 0.9} M${w / 2},${h * 0.6} V${h}`} {...pen(s, 0.6)} />
  </g>
);

const Llanta: D = ({ style: s, w, h, frame, fx }) => (
  <g transform={fx === "spin" ? `rotate(${frame * 6} ${w / 2} ${h / 2})` : undefined}>
    <circle cx={w / 2} cy={h / 2} r={w * 0.48} fill={s.bgBottom} {...pen(s, 1.3)} />
    <circle cx={w / 2} cy={h / 2} r={w * 0.26} fill={s.ground} {...pen(s)} />
    {Array.from({ length: 5 }).map((_, i) => {
      const a = (i / 5) * Math.PI * 2;
      return <path key={i} d={`M${w / 2},${h / 2} L${w / 2 + Math.cos(a) * w * 0.24},${h / 2 + Math.sin(a) * w * 0.24}`} {...pen(s, 0.8)} />;
    })}
    <circle cx={w / 2} cy={h / 2} r={w * 0.06} fill={s.warm} />
  </g>
);

const GatoHidraulico: D = ({ style: s, w, h }) => (
  <g>
    <rect x={w * 0.1} y={h * 0.7} width={w * 0.8} height={h * 0.3} rx={6} fill={s.palette[0]} {...pen(s)} />
    <rect x={w * 0.4} y={h * 0.2} width={w * 0.2} height={h * 0.5} fill={s.ground} {...pen(s)} />
    <rect x={w * 0.28} y={h * 0.08} width={w * 0.44} height={h * 0.12} rx={4} fill={s.ground} {...pen(s)} />
    <path d={`M${w * 0.85},${h * 0.8} l${w * 0.15},${-h * 0.5}`} {...pen(s, 1.2)} />
  </g>
);

/** Colores de tela del ambiente (utilería) o, sin ambiente, tokens de contexto: color local por prenda. */
const telas = (s: ItemProps["style"]): string[] => s.utileria ?? [s.warm, s.cold, shade(s.ground, 0.25), shade(s.warm, -0.25)];

const Perchero: D = ({ style: s, w, h, frame }) => {
  const lw = s.lineWidth * 0.6;
  const kinds: PrendaKind[] = ["camisa", "blusa", "vestido", "chaqueta", "blusa"];
  const tela = telas(s);
  const metal = shade(s.groundLine, 0.35);
  return (
    <g>
      {/* riel metálico con remates, parales y patas con ruedas */}
      <path d={`M${w * 0.04},${h * 0.06} H${w * 0.96}`} stroke={s.groundLine} strokeWidth={lw * 2.6} strokeLinecap="round" />
      <path d={`M${w * 0.04},${h * 0.06} H${w * 0.96}`} stroke={metal} strokeWidth={lw * 1.1} strokeLinecap="round" />
      {[0.08, 0.92].map((x) => (
        <g key={x}>
          <path d={`M${w * x},${h * 0.06} V${h * 0.95}`} stroke={s.groundLine} strokeWidth={lw * 2} />
          <path d={`M${w * (x - 0.07)},${h * 0.95} H${w * (x + 0.07)}`} stroke={s.groundLine} strokeWidth={lw * 2.2} strokeLinecap="round" />
          {[-0.06, 0.06].map((dx) => <circle key={dx} cx={w * (x + dx)} cy={h * 0.975} r={h * 0.022} fill={s.groundLine} />)}
        </g>
      ))}
      {kinds.map((k, i) => {
        const gw = w * 0.2;
        const x = w * (0.13 + i * 0.155);
        const sway = Math.sin(frame / 40 + i * 1.7) * 1.2;
        return (
          <g key={i} transform={`translate(${x} ${h * 0.045})`}>
            <Prenda kind={k} w={gw} h={h * (k === "vestido" ? 0.7 : 0.55)} fill={tela[i % tela.length]} line={s.groundLine} lw={lw} hanger sway={sway} />
          </g>
        );
      })}
      <EtiquetaMini x={w * 0.36} y={h * 0.2} s={h * 0.09} paper={s.ink} line={s.groundLine} lw={lw} />
    </g>
  );
};

const Maniqui: D = ({ style: s, w, h, color, frame }) => {
  const lw = s.lineWidth * 0.6;
  const piel = shade(s.ground, 0.35);
  const tela = color ? accent(s, color) : telas(s)[1];
  return (
    <g>
      {/* busto de modista: cuello con remate, hombros, cintura y soporte de madera con trípode */}
      <circle cx={w / 2} cy={h * 0.035} r={w * 0.06} fill={shade(s.prop ?? s.warm, -0.1)} stroke={s.groundLine} strokeWidth={lw} />
      <rect x={w * 0.44} y={h * 0.05} width={w * 0.12} height={h * 0.06} fill={piel} stroke={s.groundLine} strokeWidth={lw} />
      <path d={`M${w * 0.16},${h * 0.16} Q${w * 0.5},${h * 0.09} ${w * 0.84},${h * 0.16} Q${w * 0.88},${h * 0.32} ${w * 0.74},${h * 0.42} Q${w * 0.8},${h * 0.56} ${w * 0.78},${h * 0.62} H${w * 0.22} Q${w * 0.2},${h * 0.56} ${w * 0.26},${h * 0.42} Q${w * 0.12},${h * 0.32} ${w * 0.16},${h * 0.16} Z`} fill={piel} stroke={s.groundLine} strokeWidth={lw} />
      <g transform={`translate(${w * 0.04} ${h * 0.1})`}>
        <Prenda kind="blusa" w={w * 0.92} h={h * 0.5} fill={tela} line={s.groundLine} lw={lw} sway={Math.sin(frame / 50) * 0.5} />
      </g>
      <path d={`M${w / 2},${h * 0.62} V${h * 0.93}`} stroke={shade(s.prop ?? s.warm, -0.2)} strokeWidth={lw * 2.4} />
      <path d={`M${w * 0.22},${h} L${w / 2},${h * 0.92} L${w * 0.78},${h} M${w / 2},${h * 0.92} V${h}`} fill="none" stroke={s.groundLine} strokeWidth={lw * 1.6} strokeLinecap="round" />
      <EtiquetaMini x={w * 0.72} y={h * 0.3} s={h * 0.07} paper={s.ink} line={s.groundLine} lw={lw} />
    </g>
  );
};

const Planta: D = ({ style: s, w, h, frame }) => {
  const sway = Math.sin(frame / 25) * 2;
  return (
    <g>
      <g transform={`rotate(${sway} ${w / 2} ${h * 0.65})`}>
        {[-0.32, -0.12, 0.1, 0.3].map((dx, i) => (
          <ellipse key={i} cx={w * (0.5 + dx)} cy={h * (0.35 + (i % 2) * 0.1)} rx={w * 0.14} ry={h * 0.24} fill={s.palette[2] ?? s.cold} transform={`rotate(${dx * 70} ${w * (0.5 + dx)} ${h * 0.5})`} {...pen(s, 0.6)} />
        ))}
      </g>
      <path d={`M${w * 0.25},${h * 0.65} H${w * 0.75} L${w * 0.68},${h} H${w * 0.32} Z`} fill={s.warm} {...pen(s)} />
    </g>
  );
};

const Reloj: D = ({ style: s, w, h, frame }) => {
  const a = (frame / 30) * 6;
  return (
    <g>
      <circle cx={w / 2} cy={h / 2} r={w * 0.46} fill={s.bgTop} {...pen(s, 1.1)} />
      <path d={`M${w / 2},${h / 2} V${h * 0.22}`} {...pen(s)} transform={`rotate(${a / 12} ${w / 2} ${h / 2})`} />
      <path d={`M${w / 2},${h / 2} V${h * 0.12}`} stroke={s.palette[0]} strokeWidth={s.lineWidth * 0.4} transform={`rotate(${a} ${w / 2} ${h / 2})`} />
    </g>
  );
};

const Cuadro: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.ground} {...pen(s, 1.1)} />
    <rect x={w * 0.1} y={h * 0.1} width={w * 0.8} height={h * 0.8} fill={s.cold} opacity={0.3} />
    <path d={`M${w * 0.1},${h * 0.85} L${w * 0.4},${h * 0.45} L${w * 0.6},${h * 0.65} L${w * 0.75},${h * 0.5} L${w * 0.9},${h * 0.85} Z`} fill={s.palette[0]} opacity={0.7} />
    <circle cx={w * 0.72} cy={h * 0.28} r={w * 0.08} fill={s.warm} />
  </g>
);

const Lampara: D = ({ style: s, w, h, frame }) => (
  <g>
    {/* haz de luz hacia el piso: da atmósfera propia a cada locación */}
    <path d={`M${w * 0.3},${h * 0.88} L${-w * 1.6},${h * 4} H${w * 2.6} L${w * 0.7},${h * 0.88} Z`} fill={s.warm} opacity={0.07 + 0.015 * Math.sin(frame / 15)} />
    <path d={`M${w / 2},0 V${h * 0.55}`} {...pen(s, 0.6)} />
    <path d={`M${w * 0.15},${h * 0.85} L${w * 0.32},${h * 0.55} H${w * 0.68} L${w * 0.85},${h * 0.85} Z`} fill={s.ground} {...pen(s)} />
    <ellipse cx={w / 2} cy={h * 0.88} rx={w * 0.2} ry={h * 0.05} fill={s.warm} opacity={0.75 + 0.1 * Math.sin(frame / 15)} />
  </g>
);

const Ventana: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.bgTop} {...pen(s, 1.1)} />
    <rect x={w * 0.05} y={h * 0.05} width={w * 0.9} height={h * 0.9} fill={s.cold} opacity={0.25} />
    <path d={`M${w / 2},0 V${h} M0,${h / 2} H${w}`} {...pen(s, 0.7)} />
  </g>
);

const Puerta: D = ({ style: s, w, h }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill={s.ground} {...pen(s, 1.1)} />
    <rect x={w * 0.15} y={h * 0.08} width={w * 0.7} height={h * 0.38} fill={s.cold} opacity={0.3} {...pen(s, 0.6)} />
    <circle cx={w * 0.8} cy={h * 0.58} r={w * 0.05} fill={s.warm} />
  </g>
);

const Letrero: D = ({ style: s, w, h, color }) => (
  <g>
    <rect x={0} y={0} width={w} height={h} rx={h * 0.2} fill={s.bgBottom} {...pen(s, 1.1)} />
    <rect x={w * 0.06} y={h * 0.2} width={w * 0.88} height={h * 0.6} rx={h * 0.15} fill="none" stroke={signal(s, color)} strokeWidth={s.lineWidth * 0.6} />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={w * (0.15 + i * 0.15)} y={h * 0.38} width={w * 0.1} height={h * 0.24} rx={3} fill={signal(s, color)} />)}
  </g>
);


/** Reja metálica enrollable de local. fx "close": baja en 1,2 s desde el inicio de la escena; "open": sube; sin fx: medio abierta. */
const Reja: D = ({ style: s, w, h, frame, fx }) => {
  const t = Math.min(1, Math.max(0, frame / 36));
  const e = t * t * (3 - 2 * t);
  const down = fx === "close" ? e : fx === "open" ? 1 - e : fx === "half" ? 0.5 * e : 0.12;
  const box = h * 0.1;
  const bottom = box + (h - box) * down;
  const slats = Math.max(1, Math.floor((bottom - box) / (h * 0.06)));
  return (
    <g>
      <path d={`M${w * 0.02},${box} V${h} M${w * 0.98},${box} V${h}`} {...pen(s, 1.2)} />
      {bottom > box + 1 && <rect x={w * 0.03} y={box} width={w * 0.94} height={bottom - box} fill={s.ground} {...pen(s, 0.8)} />}
      {Array.from({ length: slats }).map((_, k) => (
        <path key={k} d={`M${w * 0.04},${box + ((k + 1) * (bottom - box)) / (slats + 1)} H${w * 0.96}`} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.45} />
      ))}
      {bottom > box + 1 && <rect x={w * 0.42} y={bottom - h * 0.035} width={w * 0.16} height={h * 0.025} rx={3} fill={s.warm} />}
      <rect x={0} y={0} width={w} height={box} rx={box * 0.25} fill={s.bgBottom} {...pen(s, 1.1)} />
    </g>
  );
};

/** Hamburguesa de frente: pan brioche con ajonjolí, lechuga, queso, carne. */
const Hamburguesa: D = ({ style: s, w, h, color }) => (
  <g>
    <path d={`M${w * 0.06},${h * 0.42} Q${w * 0.06},0 ${w * 0.5},0 Q${w * 0.94},0 ${w * 0.94},${h * 0.42} Z`} fill={s.warm} {...pen(s)} />
    {[0.3, 0.45, 0.6, 0.38, 0.53, 0.68].map((x, k) => <ellipse key={k} cx={w * x} cy={h * (k < 3 ? 0.14 : 0.26)} rx={w * 0.025} ry={h * 0.02} fill={s.bgTop} />)}
    <path d={`M${w * 0.03},${h * 0.46} q${w * 0.08},${h * 0.08} ${w * 0.16},0 t${w * 0.16},0 t${w * 0.16},0 t${w * 0.16},0 t${w * 0.16},0 t${w * 0.13},0`} fill="none" stroke={s.cold} strokeWidth={s.lineWidth * 0.9} strokeLinecap="round" />
    <path d={`M${w * 0.08},${h * 0.52} H${w * 0.92} L${w * 0.7},${h * 0.62} L${w * 0.55},${h * 0.56} L${w * 0.3},${h * 0.63} Z`} fill={accent(s, color)} {...pen(s, 0.8)} />
    <rect x={w * 0.05} y={h * 0.56} width={w * 0.9} height={h * 0.16} rx={h * 0.07} fill={s.groundLine} {...pen(s)} />
    <path d={`M${w * 0.07},${h * 0.76} H${w * 0.93} Q${w * 0.93},${h} ${w * 0.5},${h} Q${w * 0.07},${h} ${w * 0.07},${h * 0.76} Z`} fill={s.warm} {...pen(s)} />
  </g>
);

/** Parrilla de carbón con humo; fx "off" = apagada (sin humo ni brasas). */
const Parrilla: D = ({ style: s, w, h, frame, fx }) => (
  <g>
    {fx !== "off" && [0, 1, 2].map((k) => {
      const y = ((frame * 1.2 + k * 22) % 66) / 66;
      return <path key={k} d={`M${w * (0.3 + k * 0.2)},${h * (0.36 - y * 0.34)} q${w * 0.05},${-h * 0.04} 0,${-h * 0.08}`} fill="none" stroke={s.groundLine} strokeWidth={s.lineWidth * 0.6} strokeLinecap="round" opacity={0.6 * (1 - y)} />;
    })}
    <rect x={w * 0.04} y={h * 0.4} width={w * 0.92} height={h * 0.08} rx={4} fill={s.bgBottom} {...pen(s)} />
    {Array.from({ length: 7 }).map((_, k) => <path key={k} d={`M${w * (0.1 + k * 0.13)},${h * 0.4} v${h * 0.08}`} {...pen(s, 0.6)} />)}
    <path d={`M${w * 0.06},${h * 0.48} L${w * 0.18},${h * 0.72} H${w * 0.82} L${w * 0.94},${h * 0.48} Z`} fill={s.ground} {...pen(s)} />
    {fx !== "off" && [0.3, 0.5, 0.7].map((x, k) => <circle key={k} cx={w * x} cy={h * 0.56} r={w * 0.04} fill={s.warm} opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 7 + k))} />)}
    <path d={`M${w * 0.25},${h * 0.72} L${w * 0.15},${h} M${w * 0.75},${h * 0.72} L${w * 0.85},${h}`} {...pen(s, 1.1)} />
  </g>
);

/** Aviso luminoso de local: caja de luz con bombillos que titilan alternados, halo y hamburguesa al centro. fx "off": apagado. */
const AvisoLuminoso: D = ({ style: s, w, h, frame, fx, color, text }) => {
  const on = fx !== "off";
  const c = signal(s, color);
  const n = 14;
  const bulbs = Array.from({ length: n }).map((_, k) => {
    const per = 2 * (w + h * 0.78);
    let d = (k / n) * per;
    const pt = d < w * 0.94 ? [w * 0.03 + d, h * 0.08] : (d -= w * 0.94) < h * 0.7 ? [w * 0.97, h * 0.08 + d] : (d -= h * 0.7) < w * 0.94 ? [w * 0.97 - d, h * 0.78] : [w * 0.03, h * 0.78 - (d - w * 0.94)];
    const lit = on && (Math.floor(frame / 6) + k) % 2 === 0;
    return <circle key={k} cx={pt[0]} cy={pt[1]} r={h * 0.045} fill={lit ? s.warm : s.ground} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.3} />;
  });
  const flick = on ? 0.85 + 0.15 * Math.abs(Math.sin(frame / 9)) : 0.2;
  return (
    <g>
      {on && <rect x={-w * 0.08} y={-h * 0.15} width={w * 1.16} height={h * 1.15} rx={h * 0.3} fill={c} opacity={0.16 * flick} />}
      <path d={`M${w * 0.2},${h * 0.86} V${h} M${w * 0.8},${h * 0.86} V${h}`} {...pen(s, 1.2)} />
      <rect x={0} y={0} width={w} height={h * 0.86} rx={h * 0.08} fill={s.bgBottom} {...pen(s, 1.2)} />
      <rect x={w * 0.07} y={h * 0.17} width={w * 0.86} height={h * 0.52} rx={h * 0.06} fill={c} opacity={0.22 * flick} stroke={c} strokeWidth={s.lineWidth * 0.6} />
      {text ? (
        <text x={w / 2} y={h * 0.43} textAnchor="middle" dominantBaseline="central" fontFamily={font.display} fontWeight={800} fontSize={h * 0.36} fill={s.warm} opacity={flick} style={{ textTransform: "uppercase" }}>{text}</text>
      ) : <g transform={`translate(${w * 0.5 - h * 0.32} ${h * 0.2}) `} opacity={flick}>
        <path d={`M0,${h * 0.2} Q0,0 ${h * 0.32},0 Q${h * 0.64},0 ${h * 0.64},${h * 0.2} Z`} fill={s.warm} />
        <rect x={-h * 0.02} y={h * 0.23} width={h * 0.68} height={h * 0.08} rx={h * 0.04} fill={c} />
        <path d={`M0,${h * 0.34} H${h * 0.64} Q${h * 0.64},${h * 0.44} ${h * 0.32},${h * 0.44} Q0,${h * 0.44} 0,${h * 0.34} Z`} fill={s.warm} />
      </g>}
      {bulbs}
    </g>
  );
};

/** Silla de bistró de perfil. */
const Silla: D = ({ style: s, w, h, color }) => (
  <g>
    <path d={`M${w * 0.15},0 V${h * 0.55}`} {...pen(s, 1.3)} />
    <rect x={w * 0.1} y={h * 0.5} width={w * 0.8} height={h * 0.08} rx={4} fill={accent(s, color)} {...pen(s)} />
    <path d={`M${w * 0.15},${h * 0.58} L${w * 0.1},${h} M${w * 0.85},${h * 0.58} L${w * 0.9},${h}`} {...pen(s, 1.2)} />
    <path d={`M${w * 0.15},${h * 0.12} H${w * 0.4}`} {...pen(s, 1.1)} />
  </g>
);

/** Mesa con dos sillas patas arriba encima: local que todavía no abre o no tiene clientes. */
const MesaSillas: D = ({ style: s, w, h, color }) => {
  const chair = (x: number, flip: number) => (
    <g transform={`translate(${x} ${h * 0.42}) scale(${flip} -1)`}>
      <path d={`M${-w * 0.2},${-h * 0.02} V${h * 0.3}`} {...pen(s, 1.5)} />
      <rect x={-w * 0.24} y={-h * 0.03} width={w * 0.42} height={h * 0.06} rx={4} fill={accent(s, color)} {...pen(s)} />
      <path d={`M${-w * 0.2},${h * 0.03} L${-w * 0.22},${h * 0.42} M${w * 0.15},${h * 0.03} L${w * 0.17},${h * 0.42}`} {...pen(s, 1.4)} />
    </g>
  );
  return (
    <g>
      {chair(w * 0.3, 1)}
      {chair(w * 0.7, -1)}
      <ellipse cx={w / 2} cy={h * 0.47} rx={w * 0.48} ry={h * 0.05} fill={s.bgTop} {...pen(s)} />
      <path d={`M${w / 2},${h * 0.52} V${h * 0.96}`} {...pen(s, 1.4)} />
      <path d={`M${w * 0.3},${h} L${w / 2},${h * 0.93} L${w * 0.7},${h}`} fill="none" {...pen(s)} />
    </g>
  );
};

/** Pin de mapa que late (anillos en el suelo). */
const PinMapa: D = ({ style: s, w, h, frame, color }) => {
  const c = signal(s, color);
  return (
    <g>
      {[0, 1].map((r) => {
        const q = ((frame / 30 + r * 0.5) % 1);
        return <ellipse key={r} cx={w / 2} cy={h * 0.97} rx={w * (0.2 + q * 0.9)} ry={h * (0.05 + q * 0.18)} fill="none" stroke={c} strokeWidth={s.lineWidth * 0.5} opacity={1 - q} />;
      })}
      <path d={`M${w / 2},${h * 0.95} C${w * 0.1},${h * 0.55} 0,${h * 0.38} 0,${h * 0.36} A${w / 2},${w / 2} 0 1 1 ${w},${h * 0.36} C${w},${h * 0.38} ${w * 0.9},${h * 0.55} ${w / 2},${h * 0.95} Z`} fill={c} {...pen(s)} />
      <circle cx={w / 2} cy={h * 0.36} r={w * 0.18} fill={s.bgTop} />
    </g>
  );
};

const Secador: D = ({ style: s, w, h, color, frame }) => (
  <g>
    {/* secador de casco de salón: casco, brazo, asiento */}
    <path d={`M${w * 0.18},${h * 0.32} A${w * 0.32},${h * 0.24} 0 0 1 ${w * 0.82},${h * 0.32} L${w * 0.78},${h * 0.4} H${w * 0.22} Z`} fill={accent(s, color)} {...pen(s)} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${w * (0.3 + k * 0.2)},${h * 0.43} q${w * 0.02},${h * 0.04} 0,${h * 0.08}`} fill="none" stroke={s.warm} strokeWidth={s.lineWidth * 0.5} opacity={0.4 + 0.4 * Math.abs(Math.sin(frame / 8 + k))} />)}
    <path d={`M${w * 0.82},${h * 0.3} H${w * 0.95} V${h * 0.95}`} fill="none" {...pen(s, 1.1)} />
    <rect x={w * 0.15} y={h * 0.62} width={w * 0.6} height={h * 0.1} rx={8} fill={s.bgTop} {...pen(s)} />
    <rect x={w * 0.18} y={h * 0.45} width={w * 0.12} height={h * 0.2} rx={6} fill={s.bgTop} {...pen(s)} />
    <path d={`M${w * 0.45},${h * 0.72} V${h * 0.95} M${w * 0.25},${h} H${w * 0.65}`} {...pen(s, 1.1)} />
  </g>
);

/** Placa con código QR pegada al espejo o al mostrador (señalización = acento de marca). fx "pulse": anillo que late; `text`: rótulo bajo el código. */
const CodigoQr: D = ({ style: s, w, h, frame, fx, color, text }) => {
  const c = signal(s, color);
  const q = (frame / 30) % 1;
  const side = w * 0.8;
  return (
    <g>
      {fx === "pulse" && <rect x={-w * 0.1 * q} y={-w * 0.1 * q} width={w * (1 + 0.2 * q)} height={h * (1 + 0.2 * q) - w * 0.0} rx={w * 0.12} fill="none" stroke={c} strokeWidth={s.lineWidth * 0.6} opacity={1 - q} />}
      <rect x={0} y={0} width={w} height={h} rx={w * 0.1} fill={c} {...pen(s)} />
      <QrGlyph x={w * 0.1} y={w * 0.1} size={side} fg="#151515" bg="#FAFAF7" />
      <text x={w / 2} y={w * 0.1 + side + (h - side - w * 0.1) / 2} textAnchor="middle" dominantBaseline="central" fontFamily={font.display} fontWeight={800} fontSize={w * 0.13} fill="#151515" style={{ textTransform: "uppercase" }}>{text ?? "Escanea"}</text>
    </g>
  );
};

/** Sticker de la marca (logo + handle desde brand.json) pegado en una superficie del mundo: firma, no cobertura. */
const StickerMarca: D = ({ style: s, w, h, text }) => {
  const pad = w * 0.12;
  const side = w - pad * 2;
  const [vx, vy, vw] = (brand.logo.symbolViewBox ?? "24 24 208 208").split(" ").map(Number);
  const k = side / vw;
  const label = text ?? SITE.handle;
  return (
    <g transform={`rotate(-6 ${w / 2} ${h / 2})`}>
      <rect x={w * 0.04} y={h * 0.04} width={w} height={h} fill="#000" opacity={0.18} />
      <rect x={0} y={0} width={w} height={h} fill={brandColor.paper} stroke={brandColor.ink} strokeWidth={Math.max(2, s.lineWidth * 0.35)} />
      {brand.logo.symbolPath && (
        <g transform={`translate(${pad - vx * k},${pad - vy * k}) scale(${k})`}>
          <path d={brand.logo.symbolPath} fill={brandColor.ink} fillRule="evenodd" />
          <rect x={200} y={200} width={32} height={32} fill={brandColor.signal} />
        </g>
      )}
      {label && <text x={w / 2} y={pad + side + (h - pad - side) / 2} textAnchor="middle" dominantBaseline="central" fontFamily={font.mono} fontWeight={600} fontSize={Math.min(w * 0.1, (w * 1.6) / Math.max(8, label.length))} fill={brandColor.ink}>{label}</text>}
    </g>
  );
};

export const OFICIO = {
  espejo: def(Espejo, 0.75, 0.3, "fondo"),
  "sillon-barbero": def(SillonBarbero, 0.85, 0.24),
  "poste-barbero": def(PosteBarbero, 0.3, 0.22, "fondo"),
  mostrador: def(Mostrador, 2.2, 0.17),
  "caja-registradora": def(CajaRegistradora, 1.1, 0.08),
  vitrina: def(Vitrina, 1.8, 0.17),
  estante: def(Estante, 0.9, 0.36, "fondo"),
  horno: def(Horno, 1.1, 0.24, "fondo"),
  "maquina-espresso": def(MaquinaEspresso, 1.1, 0.12),
  "pizarra-menu": def(PizarraMenu, 1.2, 0.16, "fondo"),
  "estante-tazas": def(EstanteTazas, 1.4, 0.14, "fondo"),
  "mesa-cafe": def(MesaCafe, 0.8, 0.14),
  camilla: def(Camilla, 2.2, 0.15),
  escritorio: def(Escritorio, 2, 0.14),
  archivador: def(Archivador, 0.55, 0.22, "fondo"),
  "banco-herramientas": def(BancoHerramientas, 1.6, 0.3, "fondo"),
  llanta: def(Llanta, 1, 0.12),
  "gato-hidraulico": def(GatoHidraulico, 0.8, 0.09),
  perchero: def(Perchero, 1.3, 0.27, "fondo"),
  maniqui: def(Maniqui, 0.45, 0.3),
  planta: def(Planta, 0.6, 0.2, "frente"),
  reloj: def(Reloj, 1, 0.06, "fondo"),
  cuadro: def(Cuadro, 1.3, 0.09, "fondo"),
  lampara: def(Lampara, 0.6, 0.18, "fondo"),
  ventana: def(Ventana, 1.2, 0.2, "fondo"),
  puerta: def(Puerta, 0.5, 0.36, "fondo"),
  letrero: def(Letrero, 3, 0.06, "fondo"),
  secador: def(Secador, 0.85, 0.28),
  reja: def(Reja, 1.6, 0.36, "frente"),
  hamburguesa: def(Hamburguesa, 1.3, 0.1),
  parrilla: def(Parrilla, 1.4, 0.2),
  "aviso-luminoso": def(AvisoLuminoso, 2.2, 0.13, "fondo"),
  silla: def(Silla, 0.55, 0.15),
  "mesa-sillas": def(MesaSillas, 1.1, 0.26),
  "pin-mapa": def(PinMapa, 0.7, 0.1),
  "codigo-qr": def(CodigoQr, 0.78, 0.075, "fondo"),
  "sticker-marca": def(StickerMarca, 0.8, 0.05, "fondo"),
} satisfies Record<(typeof OFICIO_NAMES)[number], ItemDef>;
