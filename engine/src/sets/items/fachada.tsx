import React from "react";
import { pen, signal, type ItemDef, type ItemProps } from "./types";
import { font } from "../../kit/tokens";
import type { FACHADA_NAMES } from "./names";

/*
 * Piezas de fachada y piezas "héroe" con detalle y color por material (knowledge/color.md: color local, no baños).
 * Los materiales tienen su color natural (madera, cromo, vidrio, cuero, poste rojo-blanco-azul); la marca solo
 * entra en la señalización (letrero, vinilo) vía `signal`. Todo sale de `frame` (sin animaciones CSS).
 */
type D = React.FC<ItemProps>;
const def = (draw: D, aspect: number, height: number, layer: ItemDef["layer"] = "medio"): ItemDef => ({ draw, aspect, height, layer, tags: ["oficio"] });

/** Colores de material (realidad, no marca). */
export const MAT = {
  madera: "#8A5A3B", maderaOsc: "#5B3A25", maderaClara: "#B07A4F",
  cromo: "#C9CFD6", cromoOsc: "#7D858F", brillo: "#FFFFFF",
  vidrio: "#9FC6D8", vidrioOsc: "#4F7286", interior: "#F2C27A", interiorOsc: "#B97C45",
  cuero: "#B3342E", cueroOsc: "#7E2420", crema: "#F3EBDC", hierro: "#2E3135",
  posteRojo: "#C9302C", posteAzul: "#2C5AA8", posteBlanco: "#F7F4EE",
  verde: "#4E8B4A", verdeOsc: "#2F5E33", terracota: "#B9643C", bombilla: "#FFE3A3",
} as const;

const uid = () => React.useId().replace(/:/g, "");

/** Escaparate de local: marco de madera, vidrio con reflejo, interior cálido (espejo, sillón, lámpara) y vinilo con `text`. */
const Escaparate: D = ({ style: s, w, h, frame, color, text }) => {
  const id = uid();
  const fr = w * 0.04;
  const gx = fr, gy = fr, gw = w - fr * 2, gh = h * 0.86 - fr;
  const sway = Math.sin(frame / 40) * w * 0.004;
  return (
    <g>
      <defs>
        <linearGradient id={`in${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MAT.interiorOsc} />
          <stop offset="0.55" stopColor={MAT.interior} />
          <stop offset="1" stopColor={MAT.interiorOsc} />
        </linearGradient>
        <linearGradient id={`vi${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={MAT.vidrio} stopOpacity={0.55} />
          <stop offset="0.5" stopColor={MAT.vidrio} stopOpacity={0.15} />
          <stop offset="1" stopColor={MAT.vidrioOsc} stopOpacity={0.45} />
        </linearGradient>
        <clipPath id={`cl${id}`}><rect x={gx} y={gy} width={gw} height={gh} /></clipPath>
      </defs>
      {/* marco */}
      <rect x={0} y={0} width={w} height={h * 0.86} rx={w * 0.012} fill={MAT.maderaOsc} {...pen(s, 1.1)} />
      <g clipPath={`url(#cl${id})`}>
        {/* interior */}
        <rect x={gx} y={gy} width={gw} height={gh} fill={`url(#in${id})`} />
        <rect x={gx} y={gy + gh * 0.72} width={gw} height={gh * 0.28} fill={MAT.interiorOsc} opacity={0.6} />
        {/* espejo redondo con marco de madera */}
        <circle cx={gx + gw * 0.3} cy={gy + gh * 0.36} r={gh * 0.2} fill={MAT.maderaClara} />
        <circle cx={gx + gw * 0.3} cy={gy + gh * 0.36} r={gh * 0.16} fill={MAT.vidrio} />
        <circle cx={gx + gw * 0.72} cy={gy + gh * 0.36} r={gh * 0.2} fill={MAT.maderaClara} />
        <circle cx={gx + gw * 0.72} cy={gy + gh * 0.36} r={gh * 0.16} fill={MAT.vidrio} />
        {/* lámpara colgante */}
        <path d={`M${gx + gw * 0.51 + sway},${gy} V${gy + gh * 0.14}`} stroke={MAT.hierro} strokeWidth={w * 0.004} />
        <path d={`M${gx + gw * 0.46 + sway},${gy + gh * 0.2} L${gx + gw * 0.49 + sway},${gy + gh * 0.13} H${gx + gw * 0.53 + sway} L${gx + gw * 0.56 + sway},${gy + gh * 0.2} Z`} fill={MAT.hierro} />
        <ellipse cx={gx + gw * 0.51 + sway} cy={gy + gh * 0.26} rx={gw * 0.12} ry={gh * 0.08} fill={MAT.bombilla} opacity={0.35} />
        {/* sillón de barbero (silueta con color real) */}
        {[0.3, 0.72].map((cx, i) => (
          <g key={i}>
            <rect x={gx + gw * (cx - 0.07)} y={gy + gh * 0.5} width={gw * 0.14} height={gh * 0.18} rx={gw * 0.02} fill={MAT.cuero} />
            <rect x={gx + gw * (cx - 0.09)} y={gy + gh * 0.64} width={gw * 0.18} height={gh * 0.08} rx={gw * 0.02} fill={MAT.cueroOsc} />
            <rect x={gx + gw * (cx - 0.012)} y={gy + gh * 0.72} width={gw * 0.024} height={gh * 0.14} fill={MAT.cromoOsc} />
            <ellipse cx={gx + gw * cx} cy={gy + gh * 0.88} rx={gw * 0.07} ry={gh * 0.025} fill={MAT.cromo} />
          </g>
        ))}
        {/* vidrio + reflejos */}
        <rect x={gx} y={gy} width={gw} height={gh} fill={`url(#vi${id})`} />
        <path d={`M${gx + gw * 0.08},${gy + gh} L${gx + gw * 0.3},${gy} H${gx + gw * 0.36} L${gx + gw * 0.14},${gy + gh} Z`} fill={MAT.brillo} opacity={0.16} />
        <path d={`M${gx + gw * 0.2},${gy + gh} L${gx + gw * 0.42},${gy} H${gx + gw * 0.44} L${gx + gw * 0.22},${gy + gh} Z`} fill={MAT.brillo} opacity={0.12} />
        {/* vinilo */}
        {text && (
          <text x={gx + gw / 2} y={gy + gh * 0.93} textAnchor="middle" dominantBaseline="central" fontFamily={font.display} fontWeight={800} fontSize={gh * 0.075} fill={signal(s, color)} letterSpacing={gh * 0.01} style={{ textTransform: "uppercase" }}>{text}</text>
        )}
      </g>
      {/* parteluz */}
      <rect x={gx + gw / 2 - fr * 0.4} y={gy} width={fr * 0.8} height={gh} fill={MAT.maderaOsc} />
      <rect x={gx} y={gy} width={gw} height={gh} fill="none" stroke={MAT.madera} strokeWidth={fr * 0.35} />
      {/* repisa / alféizar + zócalo */}
      <rect x={-w * 0.02} y={h * 0.84} width={w * 1.04} height={h * 0.035} rx={h * 0.01} fill={MAT.maderaClara} {...pen(s, 0.8)} />
      <rect x={0} y={h * 0.875} width={w} height={h * 0.125} fill={MAT.maderaOsc} {...pen(s, 0.8)} />
      {[0.25, 0.5, 0.75].map((x) => <path key={x} d={`M${w * x},${h * 0.9} V${h * 0.98}`} stroke={MAT.madera} strokeWidth={w * 0.004} />)}
    </g>
  );
};

/** Puerta de vidrio con marco de madera, jaladera cromada y cartel colgante `text` ("ABIERTO") que se mece. */
const PuertaVidrio: D = ({ style: s, w, h, frame, text }) => {
  const id = uid();
  const swing = Math.sin(frame / 18) * 3;
  return (
    <g>
      <defs>
        <linearGradient id={`pi${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MAT.interiorOsc} />
          <stop offset="1" stopColor={MAT.interior} />
        </linearGradient>
      </defs>
      <rect x={-w * 0.06} y={-h * 0.03} width={w * 1.12} height={h * 1.03} fill={MAT.maderaOsc} {...pen(s, 1.1)} />
      <rect x={0} y={0} width={w} height={h} fill={MAT.madera} {...pen(s, 0.8)} />
      <rect x={w * 0.12} y={h * 0.06} width={w * 0.76} height={h * 0.62} fill={`url(#pi${id})`} />
      <rect x={w * 0.12} y={h * 0.06} width={w * 0.76} height={h * 0.62} fill={MAT.vidrio} opacity={0.3} stroke={MAT.maderaOsc} strokeWidth={w * 0.02} />
      <path d={`M${w * 0.2},${h * 0.68} L${w * 0.5},${h * 0.06} H${w * 0.6} L${w * 0.3},${h * 0.68} Z`} fill={MAT.brillo} opacity={0.14} />
      {/* paneles inferiores */}
      <rect x={w * 0.14} y={h * 0.73} width={w * 0.72} height={h * 0.2} rx={w * 0.02} fill="none" stroke={MAT.maderaOsc} strokeWidth={w * 0.02} />
      {/* jaladera */}
      <rect x={w * 0.8} y={h * 0.38} width={w * 0.05} height={h * 0.2} rx={w * 0.025} fill={MAT.cromo} stroke={MAT.cromoOsc} strokeWidth={w * 0.01} />
      {/* cartel colgante */}
      <g transform={`rotate(${swing} ${w * 0.5} ${h * 0.12})`}>
        <path d={`M${w * 0.5},${h * 0.12} L${w * 0.3},${h * 0.22} M${w * 0.5},${h * 0.12} L${w * 0.7},${h * 0.22}`} stroke={MAT.hierro} strokeWidth={w * 0.012} />
        <circle cx={w * 0.5} cy={h * 0.12} r={w * 0.02} fill={MAT.cromo} />
        <rect x={w * 0.22} y={h * 0.22} width={w * 0.56} height={h * 0.1} rx={w * 0.03} fill={MAT.crema} stroke={MAT.hierro} strokeWidth={w * 0.012} />
        <text x={w * 0.5} y={h * 0.27} textAnchor="middle" dominantBaseline="central" fontFamily={font.display} fontWeight={800} fontSize={h * 0.045} fill={MAT.verdeOsc} style={{ textTransform: "uppercase" }}>{text ?? "Abierto"}</text>
      </g>
      {/* escalón */}
      <rect x={-w * 0.1} y={h * 0.985} width={w * 1.2} height={h * 0.03} fill={MAT.cromoOsc} {...pen(s, 0.6)} />
    </g>
  );
};

/** Toldo a rayas con borde festoneado y soportes; `color` = color de las rayas (si no, rojo lona). */
const Toldo: D = ({ style: s, w, h, frame, color }) => {
  const id = uid();
  const n = 9;
  const c = color ?? MAT.posteRojo;
  const flap = Math.sin(frame / 25) * h * 0.02;
  const top = h * 0.05, bot = h * 0.72;
  const shape = `M${w * 0.04},${top} H${w * 0.96} L${w},${bot} H0 Z`;
  return (
    <g>
      <defs><clipPath id={`tl${id}`}><path d={shape} /></clipPath></defs>
      <rect x={w * 0.02} y={0} width={w * 0.96} height={top * 1.4} rx={top * 0.4} fill={MAT.hierro} />
      <g clipPath={`url(#tl${id})`}>
        {Array.from({ length: n }).map((_, i) => (
          <path key={i} d={`M${w * 0.04 + (i * w * 0.92) / n},${top} L${(i * w) / n},${bot} H${((i + 1) * w) / n} L${w * 0.04 + ((i + 1) * w * 0.92) / n},${top} Z`} fill={i % 2 ? MAT.crema : c} />
        ))}
        <rect x={0} y={top} width={w} height={(bot - top) * 0.25} fill="#000" opacity={0.12} />
      </g>
      <path d={shape} fill="none" {...pen(s, 0.9)} />
      {/* festón */}
      {Array.from({ length: n }).map((_, i) => (
        <path key={i} d={`M${(i * w) / n},${bot} q${w / n / 2},${h * 0.2 + flap} ${w / n},0 Z`} fill={i % 2 ? MAT.crema : c} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.5} />
      ))}
      {/* sombra proyectada */}
      <rect x={w * 0.02} y={bot + h * 0.2} width={w * 0.96} height={h * 0.1} fill="#000" opacity={0.15} />
    </g>
  );
};

/** Farol de pared (aplique) con halo cálido que respira. */
const FarolPared: D = ({ w, h, frame }) => {
  const k = 0.75 + 0.25 * Math.sin(frame / 20);
  return (
    <g>
      <circle cx={w * 0.55} cy={h * 0.55} r={w * 1.3} fill={MAT.bombilla} opacity={0.18 * k} />
      <circle cx={w * 0.55} cy={h * 0.55} r={w * 0.7} fill={MAT.bombilla} opacity={0.25 * k} />
      <path d={`M0,${h * 0.3} H${w * 0.45} V${h * 0.2}`} fill="none" stroke={MAT.hierro} strokeWidth={w * 0.08} strokeLinecap="round" />
      <path d={`M${w * 0.25},${h * 0.25} L${w * 0.55},${h * 0.18} L${w * 0.85},${h * 0.25} Z`} fill={MAT.hierro} />
      <rect x={w * 0.3} y={h * 0.25} width={w * 0.5} height={h * 0.55} rx={w * 0.05} fill={MAT.bombilla} opacity={0.95} stroke={MAT.hierro} strokeWidth={w * 0.07} />
      <path d={`M${w * 0.55},${h * 0.25} V${h * 0.8} M${w * 0.3},${h * 0.52} H${w * 0.8}`} stroke={MAT.hierro} strokeWidth={w * 0.04} />
      <path d={`M${w * 0.35},${h * 0.8} H${w * 0.75} L${w * 0.55},${h * 0.95} Z`} fill={MAT.hierro} />
      <rect x={0} y={h * 0.15} width={w * 0.12} height={h * 0.3} fill={MAT.hierro} />
    </g>
  );
};

/** Banca de madera con patas de hierro. */
const Banca: D = ({ style: s, w, h }) => (
  <g>
    <rect x={w * 0.04} y={h * 0.05} width={w * 0.92} height={h * 0.16} rx={h * 0.04} fill={MAT.maderaClara} {...pen(s, 0.8)} />
    <rect x={w * 0.04} y={h * 0.25} width={w * 0.92} height={h * 0.16} rx={h * 0.04} fill={MAT.madera} {...pen(s, 0.8)} />
    <rect x={0} y={h * 0.5} width={w} height={h * 0.16} rx={h * 0.04} fill={MAT.maderaClara} {...pen(s, 0.8)} />
    {[0.1, 0.86].map((x) => <path key={x} d={`M${w * x},${h * 0.15} V${h} M${w * x},${h * 0.66} l${w * 0.04},${h * 0.34}`} stroke={MAT.hierro} strokeWidth={w * 0.025} strokeLinecap="round" />)}
  </g>
);

/** Matera alta de barro con planta frondosa (más detalle que `planta`). */
const Matera: D = ({ style: s, w, h, frame }) => {
  const sw = Math.sin(frame / 30) * 2;
  return (
    <g>
      <g transform={`rotate(${sw} ${w * 0.5} ${h * 0.55})`}>
        {[-0.38, -0.2, 0, 0.2, 0.38].map((a, i) => (
          <path key={i} d={`M${w * 0.5},${h * 0.58} Q${w * (0.5 + a * 1.4)},${h * (0.3 - Math.abs(a) * 0.2)} ${w * (0.5 + a * 1.1)},${h * (0.05 + Math.abs(a) * 0.35)}`} fill="none" stroke={i % 2 ? MAT.verde : MAT.verdeOsc} strokeWidth={w * 0.13} strokeLinecap="round" />
        ))}
      </g>
      <path d={`M${w * 0.18},${h * 0.56} H${w * 0.82} L${w * 0.72},${h} H${w * 0.28} Z`} fill={MAT.terracota} {...pen(s, 0.8)} />
      <rect x={w * 0.14} y={h * 0.54} width={w * 0.72} height={h * 0.07} rx={h * 0.02} fill={MAT.terracota} {...pen(s, 0.8)} />
      <path d={`M${w * 0.3},${h * 0.7} H${w * 0.7}`} stroke="#000" strokeOpacity={0.15} strokeWidth={h * 0.02} />
    </g>
  );
};

/** Repisa de barbería con frascos, toallas enrolladas y una tijera colgada. */
const RepisaProductos: D = ({ style: s, w, h }) => {
  const frascos = [MAT.posteAzul, MAT.verde, MAT.interiorOsc, MAT.cuero, MAT.cromoOsc, MAT.verdeOsc];
  return (
    <g>
      {[0.42, 0.92].map((y, r) => (
        <g key={r}>
          {frascos.map((c, i) => {
            const x = w * (0.06 + i * 0.15), bw = w * 0.09, bh = h * (0.26 + ((i + r) % 3) * 0.06);
            return (
              <g key={i}>
                <rect x={x} y={h * y - bh} width={bw} height={bh} rx={bw * 0.25} fill={c} {...pen(s, 0.6)} />
                <rect x={x + bw * 0.3} y={h * y - bh - h * 0.06} width={bw * 0.4} height={h * 0.07} fill={MAT.hierro} />
                <rect x={x + bw * 0.15} y={h * y - bh * 0.65} width={bw * 0.7} height={bh * 0.3} fill={MAT.crema} opacity={0.85} />
              </g>
            );
          })}
          <rect x={0} y={h * y} width={w} height={h * 0.06} fill={MAT.maderaClara} {...pen(s, 0.8)} />
        </g>
      ))}
    </g>
  );
};

/** Poste de barbero de pared: brazo, cúpula y bases cromadas, cilindro de vidrio con rayas rojo-blanco-azul que giran. */
const PosteBarberoReal: D = ({ style: s, w, h, frame }) => {
  const id = uid();
  const cx = w * 0.5, cw = w * 0.56, top = h * 0.17, bot = h * 0.8;
  const per = h * 0.18;
  const off = (frame * 2.4) % per;
  return (
    <g>
      <defs>
        <clipPath id={`pc${id}`}><rect x={cx - cw / 2} y={top} width={cw} height={bot - top} /></clipPath>
        <linearGradient id={`pg${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity={0.35} />
          <stop offset="0.35" stopColor="#FFF" stopOpacity={0.35} />
          <stop offset="0.5" stopColor="#FFF" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.4} />
        </linearGradient>
        <linearGradient id={`pm${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={MAT.cromoOsc} /><stop offset="0.4" stopColor={MAT.brillo} /><stop offset="1" stopColor={MAT.cromoOsc} />
        </linearGradient>
      </defs>
      {/* brazo de pared */}
      <rect x={0} y={h * 0.42} width={w * 0.2} height={h * 0.1} fill={MAT.hierro} />
      <rect x={-w * 0.06} y={h * 0.35} width={w * 0.08} height={h * 0.24} rx={w * 0.02} fill={MAT.hierro} />
      <rect x={cx - cw / 2} y={top} width={cw} height={bot - top} fill={MAT.posteBlanco} />
      <g clipPath={`url(#pc${id})`}>
        {Array.from({ length: 10 }).map((_, i) => {
          const y = top - per + i * per * 0.5 + off;
          return <path key={i} d={`M${cx - cw},${y + per * 0.5} L${cx + cw},${y - per * 0.2} v${per * 0.17} L${cx - cw},${y + per * 0.67} Z`} fill={i % 2 ? MAT.posteAzul : MAT.posteRojo} />;
        })}
        <rect x={cx - cw / 2} y={top} width={cw} height={bot - top} fill={`url(#pg${id})`} />
      </g>
      <rect x={cx - cw / 2} y={top} width={cw} height={bot - top} fill="none" {...pen(s, 0.8)} />
      {/* cúpula y base cromadas */}
      <path d={`M${cx - cw * 0.62},${top} A${cw * 0.62},${h * 0.12} 0 0 1 ${cx + cw * 0.62},${top} Z`} fill={`url(#pm${id})`} {...pen(s, 0.8)} />
      <circle cx={cx} cy={top - h * 0.12} r={w * 0.07} fill={`url(#pm${id})`} {...pen(s, 0.6)} />
      <rect x={cx - cw * 0.66} y={top - h * 0.01} width={cw * 1.32} height={h * 0.035} rx={h * 0.01} fill={`url(#pm${id})`} {...pen(s, 0.6)} />
      <rect x={cx - cw * 0.66} y={bot} width={cw * 1.32} height={h * 0.05} rx={h * 0.012} fill={`url(#pm${id})`} {...pen(s, 0.6)} />
      <path d={`M${cx - cw * 0.45},${bot + h * 0.05} L${cx},${h * 0.98} L${cx + cw * 0.45},${bot + h * 0.05} Z`} fill={`url(#pm${id})`} {...pen(s, 0.6)} />
    </g>
  );
};

/** Letrero con texto (BARBERÍA): tablero de madera oscura, borde y letras de acento con bombillas. */
const LetreroTexto: D = ({ style: s, w, h, frame, color, text }) => {
  const c = signal(s, color);
  const n = 12;
  return (
    <g>
      <path d={`M${w * 0.18},${-h * 0.4} V0 M${w * 0.82},${-h * 0.4} V0`} stroke={MAT.hierro} strokeWidth={w * 0.008} />
      <rect x={0} y={0} width={w} height={h} rx={h * 0.14} fill={MAT.maderaOsc} {...pen(s, 1.1)} />
      <rect x={w * 0.03} y={h * 0.12} width={w * 0.94} height={h * 0.76} rx={h * 0.1} fill="none" stroke={c} strokeWidth={h * 0.04} />
      {Array.from({ length: n }).map((_, i) => {
        const on = (Math.floor(frame / 6) + i) % 4 !== 0;
        return <circle key={i} cx={w * (0.06 + (i * 0.88) / (n - 1))} cy={h * 0.06} r={h * 0.035} fill={on ? MAT.bombilla : MAT.interiorOsc} />;
      })}
      <text x={w / 2} y={h * 0.52} textAnchor="middle" dominantBaseline="central" fontFamily={font.display} fontWeight={800} fontSize={h * 0.46} fill={MAT.crema} stroke={c} strokeWidth={h * 0.012} letterSpacing={h * 0.03} style={{ textTransform: "uppercase" }}>{text ?? "Barbería"}</text>
    </g>
  );
};

export const FACHADA = {
  escaparate: def(Escaparate, 1.55, 0.21, "fondo"),
  "puerta-vidrio": def(PuertaVidrio, 0.5, 0.29, "fondo"),
  toldo: def(Toldo, 3.2, 0.085, "fondo"),
  "farol-pared": def(FarolPared, 0.55, 0.06, "fondo"),
  banca: def(Banca, 2.4, 0.06),
  matera: def(Matera, 0.6, 0.13),
  "repisa-productos": def(RepisaProductos, 1.6, 0.11, "fondo"),
  /** sustituye al poste plano de oficio.tsx (mismo nombre: todas las recetas ganan el detalle) */
  "poste-barbero": def(PosteBarberoReal, 0.38, 0.17, "fondo"),
  "letrero-texto": def(LetreroTexto, 3.4, 0.07, "fondo"),
} satisfies Record<(typeof FACHADA_NAMES)[number] | "poste-barbero", ItemDef>;
