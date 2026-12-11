import React from "react";
import { accent, inkPen, pen, type ItemDef, type ItemProps } from "./types";
import type { NARRATIVA_NAMES } from "./names";

/* Piezas narrativas: objetos-personaje (nota de voz), agenda, hogar, transporte y oficio de tatuaje.
 * Mismas reglas que el resto: solo tokens del estilo, animación desde `frame`. */
type D = React.FC<ItemProps>;
const def = (draw: D, aspect: number, height: number, layer: ItemDef["layer"] = "medio"): ItemDef => ({ draw, aspect, height, layer, tags: ["oficio"] });

/** Mezcla dos colores hex (t = 0 → a, 1 → b). */
const mix = (a: string, b: string, t: number): string => {
  const pa = parseInt(a.slice(1, 7), 16), pb = parseInt(b.slice(1, 7), 16);
  const ch = [16, 8, 0].map((k) => Math.round(((pa >> k) & 255) * (1 - t) + ((pb >> k) & 255) * t));
  return "#" + ch.map((c) => c.toString(16).padStart(2, "0")).join("");
};
const light = (hex: string, t: number) => mix(hex, "#FFFFFF", t);
const dark = (hex: string, t: number) => mix(hex, "#000000", t);

/**
 * "Audio": la nota de voz protagonista. Globo de chat con volumen (degradado, sombra propia,
 * brillo y luz de borde), cara expresiva (escleras, pupilas con brillos, cejas, boca que habla,
 * rubor), bracitos, barra de reproducción con onda y cabezal, flota con sombra en el piso.
 * "triste": color apagado, párpados caídos, cejas en ángulo, lágrima, onda quieta y brazos caídos.
 */
const notaVoz = (mood: "feliz" | "triste"): D => ({ style: s, w, h, frame, color }) => {
  const uid = React.useId().replace(/:/g, "");
  const sad = mood === "triste";
  const il = s.illus;
  const line = il?.line ?? s.ink;
  const lw = s.lineWidth * 0.85;
  const base = accent(s, color);
  const c = sad ? mix(base, il?.haze ?? s.bgBottom, 0.5) : base;
  const rim = il?.light ?? s.text;
  const blush = il?.cloth?.terracota ?? s.warm;
  const white = light(il?.celestial ?? "#F4F1EA", 0.4);
  // flotación con estiramiento suave (la sombra se encoge cuando sube)
  const bob = sad ? Math.sin(frame / 14) * 0.012 : Math.sin(frame / 8) * 0.035;
  const sq = 1 + (sad ? 0 : Math.sin(frame / 8 + 1.2) * 0.025);
  // cuerpo: globo con cola abajo a la izquierda
  const x0 = w * 0.06, x1 = w * 0.94, y0 = h * 0.06, y1 = h * 0.8, r = (y1 - y0) / 2;
  const body = `M${x0 + r},${y0} H${x1 - r} A${r},${r} 0 0 1 ${x1 - r},${y1} H${w * 0.3} L${w * 0.1},${h * 0.95} L${w * 0.16},${y1 - h * 0.06} A${r},${r} 0 0 1 ${x0 + r},${y0} Z`;
  // habla: amplitud de la boca y de la onda
  const talk = sad ? 0 : Math.max(0, Math.sin(frame / 2.6)) * (0.6 + 0.4 * Math.sin(frame / 7.3));
  const blink = Math.floor(frame / 3) % 37 === 0 ? 0.12 : 1;
  const look = Math.sin(frame / 23) * h * 0.012;
  const eyes = [w * 0.39, w * 0.57], ey = h * 0.3, erx = h * 0.085, ery = h * 0.11;
  // brazos: el delantero saluda al hablar; en triste cuelgan
  const arm = (side: -1 | 1) => {
    const sx = side < 0 ? x0 + h * 0.02 : x1 - h * 0.02, sy = h * 0.5;
    const wave = side > 0 && !sad ? Math.sin(frame / 5) * 0.5 - 0.6 : 0;
    const ang = sad ? (side < 0 ? 1.95 : 1.2) : side < 0 ? 2.5 : wave;
    const len = h * 0.22;
    const ex = sx + Math.cos(ang) * len, eyy = sy + Math.sin(ang) * len;
    const d = `M${sx},${sy} Q${sx + side * len * 0.3},${sy + len * 0.25} ${ex},${eyy}`;
    return (
      <g key={side}>
        <path d={d} fill="none" stroke={line} strokeWidth={h * 0.075 + lw} strokeLinecap="round" />
        <path d={d} fill="none" stroke={dark(c, 0.12)} strokeWidth={h * 0.075} strokeLinecap="round" />
        <circle cx={ex} cy={eyy} r={h * 0.06} fill={light(c, 0.15)} stroke={line} strokeWidth={lw * 0.8} />
      </g>
    );
  };
  // barra de reproducción: botón, onda (lo reproducido más claro) y cabezal
  const px0 = w * 0.2, px1 = w * 0.86, py = h * 0.63, ph = h * 0.16;
  const bars = 13;
  const prog = sad ? 0.08 : (frame / 90) % 1;
  return (
    <g transform={`translate(0 ${-bob * h}) translate(${w / 2} ${h}) scale(${1 / sq} ${sq}) translate(${-w / 2} ${-h})`}>
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={light(c, 0.32)} />
          <stop offset="0.45" stopColor={c} />
          <stop offset="1" stopColor={dark(c, 0.2)} />
        </linearGradient>
        <clipPath id={`k${uid}`}><path d={body} /></clipPath>
      </defs>
      {/* sombra en el piso (no sube con el cuerpo) */}
      <ellipse cx={w * 0.5} cy={h * (1 + bob)} rx={w * (0.34 - bob * 1.5)} ry={h * 0.05} fill={il?.shadow ?? s.ground} opacity={0.45} />
      {arm(-1)}
      <path d={body} fill={`url(#g${uid})`} />
      <g clipPath={`url(#k${uid})`}>
        {/* sombra propia (abajo a la derecha) y luz de borde (arriba a la izquierda) */}
        <ellipse cx={w * 0.78} cy={h * 0.95} rx={w * 0.55} ry={h * 0.42} fill={dark(c, 0.45)} opacity={0.38} />
        <path d={body} fill="none" stroke={rim} strokeWidth={lw * 1.3} opacity={0.75} transform={`translate(${lw * 0.9} ${lw * 0.9})`} />
      </g>
      <path d={body} fill="none" stroke={line} strokeWidth={lw} strokeLinejoin="round" />
      {/* brillo de "plástico" */}
      <path d={`M${x0 + r * 0.55},${y0 + r * 0.75} Q${x0 + r * 0.75},${y0 + r * 0.25} ${x0 + r * 1.5},${y0 + r * 0.18}`} fill="none" stroke={light(c, 0.85)} strokeWidth={lw * 0.9} strokeLinecap="round" opacity={0.9} />
      <circle cx={x0 + r * 1.9} cy={y0 + r * 0.18} r={lw * 0.5} fill={light(c, 0.85)} opacity={0.9} />
      {/* rubor */}
      {eyes.map((ex, i) => <ellipse key={`b${i}`} cx={ex + (i ? 1 : -1) * h * 0.07} cy={ey + h * 0.15} rx={h * 0.06} ry={h * 0.03} fill={blush} opacity={sad ? 0.2 : 0.45} />)}
      {/* ojos */}
      {eyes.map((ex, i) => (
        <g key={`e${i}`}>
          <ellipse cx={ex} cy={ey} rx={erx} ry={ery * blink} fill={white} stroke={line} strokeWidth={lw * 0.7} />
          {blink > 0.5 && (
            <g>
              <circle cx={ex + look + (sad ? 0 : h * 0.01)} cy={ey + (sad ? h * 0.035 : h * 0.01)} r={h * 0.055} fill={line} />
              <circle cx={ex + look + h * 0.03} cy={ey - h * 0.015 + (sad ? h * 0.03 : 0)} r={h * 0.02} fill={white} />
              <circle cx={ex + look - h * 0.015} cy={ey + h * 0.035 + (sad ? h * 0.03 : 0)} r={h * 0.009} fill={white} />
            </g>
          )}
          {/* párpado caído (triste) */}
          {sad && <path d={`M${ex - erx * 1.08},${ey - ery * 0.05} A${erx * 1.08},${ery * 1.08} 0 0 1 ${ex + erx * 1.08},${ey - ery * 0.05} Z`} fill={dark(c, 0.05)} stroke={line} strokeWidth={lw * 0.7} />}
          {/* cejas */}
          <path
            d={sad
              ? (i ? `M${ex - erx * 0.9},${ey - ery * 1.75} Q${ex + erx * 0.1},${ey - ery * 1.55} ${ex + erx * 1.05},${ey - ery * 1.15}` : `M${ex + erx * 0.9},${ey - ery * 1.75} Q${ex - erx * 0.1},${ey - ery * 1.55} ${ex - erx * 1.05},${ey - ery * 1.15}`)
              : `M${ex - erx},${ey - ery * 1.35 - talk * h * 0.02} Q${ex},${ey - ery * 1.75 - talk * h * 0.03} ${ex + erx},${ey - ery * 1.35 - talk * h * 0.02}`}
            fill="none" stroke={line} strokeWidth={lw * 0.8} strokeLinecap="round" />
        </g>
      ))}
      {/* boca */}
      {sad ? (
        <path d={`M${w * 0.42},${h * 0.53} Q${w * 0.48},${h * 0.44} ${w * 0.54},${h * 0.53}`} fill="none" stroke={line} strokeWidth={lw * 0.85} strokeLinecap="round" />
      ) : (
        <g>
          <path d={`M${w * 0.415},${h * 0.43} Q${w * 0.48},${h * 0.455} ${w * 0.545},${h * 0.43} Q${w * 0.54},${h * (0.5 + 0.07 * talk)} ${w * 0.48},${h * (0.51 + 0.07 * talk)} Q${w * 0.42},${h * (0.5 + 0.07 * talk)} ${w * 0.415},${h * 0.43} Z`} fill={dark(blush, 0.55)} stroke={line} strokeWidth={lw * 0.75} strokeLinejoin="round" />
          <ellipse cx={w * 0.48} cy={h * (0.49 + 0.055 * talk)} rx={w * 0.035} ry={h * (0.018 + 0.015 * talk)} fill={blush} />
        </g>
      )}
      {/* lágrima */}
      {sad && (() => {
        const tY = ((frame / 40) % 1) * h * 0.18;
        return <path d={`M${eyes[0] - erx * 0.6},${ey + ery + tY} q${-h * 0.045},${h * 0.07} 0,${h * 0.085} q${h * 0.045},${-h * 0.015} 0,${-h * 0.085} Z`} fill={light(il?.haze ?? s.cold, 0.5)} stroke={line} strokeWidth={lw * 0.4} opacity={1 - ((frame / 40) % 1) * 0.6} />;
      })()}
      {/* barra de reproducción */}
      <rect x={px0} y={py} width={px1 - px0} height={ph} rx={ph / 2} fill={dark(c, 0.55)} stroke={line} strokeWidth={lw * 0.6} />
      <path d={`M${px0 + ph * 0.38},${py + ph * 0.25} L${px0 + ph * 0.78},${py + ph * 0.5} L${px0 + ph * 0.38},${py + ph * 0.75} Z`} fill={light(c, 0.55)} strokeLinejoin="round" />
      {Array.from({ length: bars }).map((_, i) => {
        const f = i / (bars - 1);
        const bx = px0 + ph * 1.05 + f * (px1 - px0 - ph * 1.45);
        const env = 0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + 0.4));
        const amp = sad ? 0.18 + 0.12 * env : env * (0.45 + 0.55 * (f < prog ? Math.abs(Math.sin(frame / 3 + i)) : 0.6));
        const bh = ph * 0.62 * amp;
        return <rect key={i} x={bx - h * 0.012} y={py + ph / 2 - bh / 2} width={h * 0.024} height={bh} rx={h * 0.012} fill={f < prog ? light(c, 0.6) : c} opacity={f < prog ? 1 : 0.75} />;
      })}
      <circle cx={px0 + ph * 1.05 + prog * (px1 - px0 - ph * 1.45)} cy={py + ph / 2} r={ph * 0.2} fill={rim} stroke={line} strokeWidth={lw * 0.4} />
      {arm(1)}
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
  "nota-voz": def(notaVoz("feliz"), 1.45, 0.14),
  "nota-voz-triste": def(notaVoz("triste"), 1.45, 0.14),
  "calendario": def(Calendario, 1.1, 0.2, "fondo"),
  "carpeta": def(Carpeta, 1.25, 0.14),
  "cama": def(Cama, 2.4, 0.16),
  "banco": def(Banco, 2.6, 0.07),
  "vagon": def(Vagon, 2.8, 0.26, "fondo"),
  "persiana": def(Persiana, 1.2, 0.3, "fondo"),
  "maquina-tatuaje": def(MaquinaTatuaje, 1.5, 0.05),
  "flash-tatuajes": def(FlashTatuajes, 1.35, 0.2, "fondo"),
};
