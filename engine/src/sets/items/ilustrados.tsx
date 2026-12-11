import React from "react";
import type { VisualStyle } from "../../styles";
import { accent, type ItemProps } from "./types";

/* Versiones ilustradas (variantes marca-cine) de las piezas protagonistas: volumen con degradado,
 * sombra propia abajo-derecha, luz de borde arriba-izquierda (la luz clave viene de arriba-izquierda,
 * como LightPass), contorno de línea de ilustración y sombra proyectada. Solo colores del brand pack.
 * Regla: todo objeto que se nombra en el guion o que tiene la atención del plano se dibuja con este cuidado. */
type D = React.FC<ItemProps>;

export const mix = (a: string, b: string, t: number): string => {
  const pa = parseInt(a.slice(1, 7), 16), pb = parseInt(b.slice(1, 7), 16);
  const ch = [16, 8, 0].map((k) => Math.round(((pa >> k) & 255) * (1 - t) + ((pb >> k) & 255) * t));
  return "#" + ch.map((c) => c.toString(16).padStart(2, "0")).join("");
};
export const lighten = (hex: string, t: number) => mix(hex, "#FFFFFF", t);
export const darken = (hex: string, t: number) => mix(hex, "#000000", t);

/** Tokens de ilustración con respaldo para estilos planos. */
export const ilTokens = (s: VisualStyle) => {
  const il = s.illus;
  return {
    line: il?.line ?? s.ink,
    shadow: il?.shadow ?? s.ground,
    rim: il?.light ?? s.text,
    paper: lighten(il?.celestial ?? "#F1ECE0", 0.25),
    metal: il?.cloth?.carbon ?? s.ground,
    cloth: (k: string, fb: string) => il?.cloth?.[k] ?? fb,
    night: il ? il.mode === "noche" : true,
    lw: s.lineWidth * 0.75,
  };
};

export const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`;

/** Sólido ilustrado: degradado vertical, sombra propia, luz de borde y contorno. */
export const Solid: React.FC<{ d: string; fill: string; s: VisualStyle; k?: number; shade?: number; children?: React.ReactNode }> = ({ d, fill, s, k = 1, shade = 0.4, children }) => {
  const id = React.useId().replace(/:/g, "");
  const t = ilTokens(s);
  return (
    <g>
      <defs>
        <linearGradient id={`sg${id}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={lighten(fill, 0.22)} />
          <stop offset="0.5" stopColor={fill} />
          <stop offset="1" stopColor={darken(fill, 0.18)} />
        </linearGradient>
        <clipPath id={`sc${id}`}><path d={d} /></clipPath>
      </defs>
      <path d={d} fill={`url(#sg${id})`} />
      <g clipPath={`url(#sc${id})`}>
        {children}
        <path d={d} fill="none" stroke={darken(fill, 0.5)} strokeWidth={t.lw * 3 * k} opacity={shade * 0.6} transform={`translate(${-t.lw * 1.2 * k} ${-t.lw * 1.2 * k})`} />
        <path d={d} fill="none" stroke={t.rim} strokeWidth={t.lw * 1.1 * k} opacity={t.night ? 0.7 : 0.5} transform={`translate(${t.lw * 0.8 * k} ${t.lw * 0.8 * k})`} />
      </g>
      <path d={d} fill="none" stroke={t.line} strokeWidth={t.lw * k} strokeLinejoin="round" />
    </g>
  );
};

/** Sombra proyectada en el piso, desplazada a la derecha (luz arriba-izquierda). */
export const Cast: React.FC<{ s: VisualStyle; cx: number; cy: number; rx: number; ry: number }> = ({ s, cx, cy, rx, ry }) => (
  <ellipse cx={cx + rx * 0.12} cy={cy} rx={rx} ry={ry} fill={ilTokens(s).shadow} opacity={0.45} />
);

/** Calendario de pared: espiral, cabecera, citas de colores y la franja apartada (acento) que late. */
export const CalendarioIl: D = ({ style: s, w, h, color, frame }) => {
  const t = ilTokens(s);
  const c = accent(s, color);
  const cols = 5, rows = 4;
  const px = w * 0.04, top = h * 0.1, pw = w * 0.92, ph = h * 0.86;
  const hh = ph * 0.2;
  const gx = px + pw * 0.05, gy = top + hh + ph * 0.05, gw = pw * 0.9, gh = ph - hh - ph * 0.1;
  const cw = gw / cols, rh = gh / rows;
  const citas: Record<string, string> = {
    "0-0": t.cloth("petroleo", s.cold), "1-2": t.cloth("terracota", s.warm), "2-1": t.cloth("mostaza", s.warm), "4-3": t.cloth("indigo", s.cold),
    "0-3": t.cloth("vino", s.warm), "2-3": t.cloth("oliva", s.cold), "1-0": t.cloth("mostaza", s.warm), "4-0": t.cloth("petroleo", s.cold),
  };
  const pulse = 0.5 + 0.5 * Math.abs(Math.sin(frame / 10));
  return (
    <g>
      <Cast s={s} cx={w * 0.5} cy={h * 0.99} rx={w * 0.42} ry={h * 0.025} />
      {/* hoja de atrás (grosor del bloc) */}
      <path d={rr(px + w * 0.015, top + h * 0.02, pw, ph, h * 0.04)} fill={darken(t.paper, 0.25)} stroke={t.line} strokeWidth={t.lw} />
      <Solid s={s} d={rr(px, top, pw, ph, h * 0.04)} fill={t.paper} shade={0.25}>
        <rect x={px} y={top} width={pw} height={hh} fill={t.metal} />
        <rect x={px} y={top + hh - h * 0.012} width={pw} height={h * 0.012} fill={darken(t.metal, 0.4)} />
      </Solid>
      {["L", "M", "M", "J", "V"].map((d, i) => (
        <text key={i} x={gx + cw * (i + 0.5)} y={top + hh * 0.68} textAnchor="middle" fontSize={hh * 0.48} fontWeight={700} fontFamily="JetBrains Mono" fill={i === 3 ? c : t.paper}>{d}</text>
      ))}
      {Array.from({ length: cols * rows }).map((_, k) => {
        const ci = k % cols, ri = Math.floor(k / cols);
        const x = gx + cw * ci + cw * 0.08, y = gy + rh * ri + rh * 0.1, bw = cw * 0.84, bh = rh * 0.8;
        const libre = ci === 3 && ri === 2;
        const cc = citas[`${ci}-${ri}`];
        if (libre) return (
          <g key={k}>
            <rect x={x - bw * 0.08 * pulse} y={y - bh * 0.08 * pulse} width={bw * (1 + 0.16 * pulse)} height={bh * (1 + 0.16 * pulse)} rx={bh * 0.25} fill={c} opacity={0.25 * pulse} />
            <rect x={x} y={y} width={bw} height={bh} rx={bh * 0.18} fill={c} stroke={t.line} strokeWidth={t.lw * 0.6} />
            <path d={`M${x + bw * 0.28},${y + bh * 0.52} l${bw * 0.14},${bh * 0.18} l${bw * 0.3},${-bh * 0.38}`} fill="none" stroke={t.line} strokeWidth={t.lw * 0.7} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
        if (cc) return (
          <g key={k}>
            <rect x={x} y={y} width={bw} height={bh} rx={bh * 0.18} fill={cc} stroke={darken(cc, 0.35)} strokeWidth={t.lw * 0.35} />
            <rect x={x} y={y} width={bw * 0.12} height={bh} rx={bh * 0.06} fill={darken(cc, 0.25)} />
            <path d={`M${x + bw * 0.24},${y + bh * 0.38} h${bw * 0.5} M${x + bw * 0.24},${y + bh * 0.64} h${bw * 0.32}`} stroke={lighten(cc, 0.6)} strokeWidth={t.lw * 0.35} strokeLinecap="round" />
          </g>
        );
        return <rect key={k} x={x} y={y} width={bw} height={bh} rx={bh * 0.18} fill="none" stroke={darken(t.paper, 0.25)} strokeWidth={t.lw * 0.3} strokeDasharray={`${t.lw} ${t.lw}`} />;
      })}
      {/* espiral */}
      {Array.from({ length: 7 }).map((_, i) => {
        const rx = px + pw * (0.12 + i * 0.127);
        return (
          <g key={`r${i}`}>
            <circle cx={rx} cy={top + hh * 0.18} r={w * 0.012} fill={darken(t.metal, 0.5)} />
            <path d={`M${rx},${top + hh * 0.18} V${top - h * 0.05}`} stroke={t.line} strokeWidth={t.lw * 1.6} strokeLinecap="round" />
            <path d={`M${rx},${top + hh * 0.18} V${top - h * 0.05}`} stroke={lighten(t.metal, 0.55)} strokeWidth={t.lw * 0.6} strokeLinecap="round" />
          </g>
        );
      })}
      {/* esquina doblada */}
      <path d={`M${px + pw},${top + ph - h * 0.09} L${px + pw - w * 0.07},${top + ph} H${px + pw - h * 0.04} Q${px + pw},${top + ph} ${px + pw},${top + ph - h * 0.04} Z`} fill={darken(t.paper, 0.15)} />
      <path d={`M${px + pw},${top + ph - h * 0.09} L${px + pw - w * 0.07},${top + ph - h * 0.005} L${px + pw - w * 0.06},${top + ph - h * 0.08} Z`} fill={lighten(t.paper, 0.4)} stroke={t.line} strokeWidth={t.lw * 0.6} strokeLinejoin="round" />
    </g>
  );
};

/** Carpeta de Drive: carpeta manila con pestaña, hoja de precios asomando y etiqueta con el acento. */
export const CarpetaIl: D = ({ style: s, w, h, color }) => {
  const t = ilTokens(s);
  const c = accent(s, color);
  const folder = t.cloth("mostaza", s.warm);
  return (
    <g>
      <Cast s={s} cx={w * 0.5} cy={h * 0.985} rx={w * 0.48} ry={h * 0.03} />
      <Solid s={s} d={`M${w * 0.02},${h * 0.2} Q${w * 0.02},${h * 0.13} ${w * 0.09},${h * 0.13} H${w * 0.34} Q${w * 0.38},${h * 0.13} ${w * 0.41},${h * 0.18} L${w * 0.45},${h * 0.24} H${w * 0.93} Q${w * 0.98},${h * 0.24} ${w * 0.98},${h * 0.3} V${h * 0.96} H${w * 0.02} Z`} fill={darken(folder, 0.22)} shade={0.2} />
      {/* hojas */}
      <g transform={`rotate(-4 ${w * 0.5} ${h * 0.4})`}>
        <Solid s={s} d={rr(w * 0.16, h * 0.04, w * 0.62, h * 0.62, h * 0.02)} fill={darken(t.paper, 0.06)} shade={0.15} k={0.8} />
      </g>
      <Solid s={s} d={rr(w * 0.12, h * 0.1, w * 0.66, h * 0.6, h * 0.02)} fill={t.paper} shade={0.15} k={0.8}>
        <text x={w * 0.17} y={h * 0.2} fontSize={h * 0.075} fontWeight={700} fontFamily="JetBrains Mono" fill={t.line}>PRECIOS</text>
      </Solid>
      {[0.28, 0.37, 0.46, 0.55].map((y, i) => (
        <g key={i}>
          <path d={`M${w * 0.17},${h * y} h${w * (0.28 - (i % 2) * 0.06)}`} stroke={darken(t.paper, 0.45)} strokeWidth={t.lw * 0.45} strokeLinecap="round" />
          <path d={`M${w * 0.56},${h * y} h${w * 0.15}`} stroke={i === 1 ? darken(c, 0.25) : darken(t.paper, 0.6)} strokeWidth={t.lw * 0.6} strokeLinecap="round" />
        </g>
      ))}
      {/* frente de la carpeta, un poco inclinado */}
      <Solid s={s} d={`M${w * 0.0},${h * 0.44} Q${w * 0.0},${h * 0.4} ${w * 0.05},${h * 0.4} H${w * 0.97} Q${w * 1.0},${h * 0.4} ${w * 0.99},${h * 0.45} L${w * 0.96},${h * 0.93} Q${w * 0.955},${h * 0.97} ${w * 0.92},${h * 0.97} H${w * 0.07} Q${w * 0.035},${h * 0.97} ${w * 0.03},${h * 0.93} Z`} fill={folder} shade={0.3}>
        <path d={`M${w * 0.05},${h * 0.46} H${w * 0.95}`} stroke={lighten(folder, 0.45)} strokeWidth={t.lw * 0.7} opacity={0.8} />
      </Solid>
      {/* etiqueta */}
      <Solid s={s} d={rr(w * 0.32, h * 0.58, w * 0.36, h * 0.2, h * 0.05)} fill={c} k={0.7} shade={0.25} />
      <text x={w * 0.5} y={h * 0.715} textAnchor="middle" fontSize={h * 0.1} fontWeight={800} fontFamily="Archivo, sans-serif" fill={t.line}>DRIVE</text>
    </g>
  );
};

/** Reloj de pared: aro metálico, esfera de papel con marcas, agujas con volumen y reflejo de vidrio. */
export const RelojIl: D = ({ style: s, w, h, frame }) => {
  const t = ilTokens(s);
  const a = (frame / 30) * 6;
  const cx = w / 2, cy = h / 2, R = w * 0.46;
  const ring = `M${cx - R},${cy} A${R},${R} 0 1 1 ${cx + R},${cy} A${R},${R} 0 1 1 ${cx - R},${cy} Z`;
  const r2 = R * 0.8;
  return (
    <g>
      <Solid s={s} d={ring} fill={t.metal} shade={0.4} />
      <circle cx={cx} cy={cy} r={r2} fill={t.paper} stroke={t.line} strokeWidth={t.lw * 0.6} />
      <circle cx={cx + R * 0.05} cy={cy + R * 0.05} r={r2} fill="none" stroke={darken(t.paper, 0.2)} strokeWidth={R * 0.06} opacity={0.6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const an = (i / 12) * Math.PI * 2, big = i % 3 === 0;
        const r0 = r2 * (big ? 0.72 : 0.8), r1 = r2 * 0.9;
        return <path key={i} d={`M${cx + Math.sin(an) * r0},${cy - Math.cos(an) * r0} L${cx + Math.sin(an) * r1},${cy - Math.cos(an) * r1}`} stroke={t.line} strokeWidth={t.lw * (big ? 0.7 : 0.35)} strokeLinecap="round" />;
      })}
      <path d={`M${cx},${cy + r2 * 0.1} V${cy - r2 * 0.5}`} stroke={t.line} strokeWidth={t.lw * 1.1} strokeLinecap="round" transform={`rotate(${a / 12} ${cx} ${cy})`} />
      <path d={`M${cx},${cy + r2 * 0.12} V${cy - r2 * 0.78}`} stroke={t.line} strokeWidth={t.lw * 0.7} strokeLinecap="round" transform={`rotate(${a} ${cx} ${cy})`} />
      <path d={`M${cx},${cy + r2 * 0.2} V${cy - r2 * 0.85}`} stroke={s.palette[0]} strokeWidth={t.lw * 0.35} strokeLinecap="round" transform={`rotate(${a * 12} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={R * 0.06} fill={s.palette[0]} stroke={t.line} strokeWidth={t.lw * 0.4} />
      {/* reflejo del vidrio */}
      <path d={`M${cx - r2 * 0.75},${cy - r2 * 0.1} A${r2 * 0.78},${r2 * 0.78} 0 0 1 ${cx - r2 * 0.1},${cy - r2 * 0.75}`} fill="none" stroke="#FFFFFF" strokeWidth={t.lw * 0.8} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/** Lupa: aro metálico con volumen, lente con reflejos y mango de madera/cuero. */
export const LupaIl: D = ({ style: s, w, h, frame }) => {
  const t = ilTokens(s);
  const cx = w * 0.4, cy = h * 0.4, R = w * 0.34;
  const handle = t.cloth("vino", s.warm);
  const ring = `M${cx - R},${cy} A${R},${R} 0 1 1 ${cx + R},${cy} A${R},${R} 0 1 1 ${cx - R},${cy} Z M${cx - R * 0.8},${cy} A${R * 0.8},${R * 0.8} 0 1 0 ${cx + R * 0.8},${cy} A${R * 0.8},${R * 0.8} 0 1 0 ${cx - R * 0.8},${cy} Z`;
  const shine = 0.5 + 0.3 * Math.sin(frame / 12);
  return (
    <g>
      <g transform={`rotate(45 ${w * 0.78} ${h * 0.78})`}>
        <Solid s={s} d={rr(w * 0.78 - w * 0.075, h * 0.5, w * 0.15, h * 0.55, w * 0.07)} fill={handle} shade={0.35} />
        <Solid s={s} d={rr(w * 0.78 - w * 0.09, h * 0.47, w * 0.18, h * 0.1, w * 0.03)} fill={t.metal} k={0.8} />
      </g>
      <circle cx={cx} cy={cy} r={R * 0.8} fill={lighten(s.illus?.haze ?? s.cold, 0.35)} opacity={0.35} />
      <path d={`M${cx - R * 0.55},${cy - R * 0.1} A${R * 0.6},${R * 0.6} 0 0 1 ${cx - R * 0.1},${cy - R * 0.55}`} fill="none" stroke="#FFFFFF" strokeWidth={t.lw * 1.1} strokeLinecap="round" opacity={shine} />
      <circle cx={cx + R * 0.35} cy={cy + R * 0.35} r={t.lw * 0.6} fill="#FFFFFF" opacity={shine * 0.8} />
      <Solid s={s} d={ring} fill={t.metal} shade={0.3} />
    </g>
  );
};

/** Candado: arco metálico con brillo, cuerpo con volumen en el acento y cerradura con detalle. */
export const CandadoIl: D = ({ style: s, w, h, color }) => {
  const t = ilTokens(s);
  const c = accent(s, color);
  const arco = `M${w * 0.22},${h * 0.46} V${h * 0.28} A${w * 0.28},${w * 0.28} 0 0 1 ${w * 0.78},${h * 0.28} V${h * 0.46} H${w * 0.66} V${h * 0.28} A${w * 0.16},${w * 0.16} 0 0 0 ${w * 0.34},${h * 0.28} V${h * 0.46} Z`;
  return (
    <g>
      <Cast s={s} cx={w * 0.5} cy={h * 0.99} rx={w * 0.45} ry={h * 0.03} />
      <Solid s={s} d={arco} fill={lighten(t.metal, 0.35)} k={0.8} />
      <Solid s={s} d={rr(w * 0.05, h * 0.42, w * 0.9, h * 0.56, w * 0.12)} fill={c} shade={0.4}>
        {[0.55, 0.7, 0.85].map((y) => <path key={y} d={`M${w * 0.05},${h * y} H${w * 0.95}`} stroke={darken(c, 0.15)} strokeWidth={t.lw * 0.3} opacity={0.5} />)}
      </Solid>
      <circle cx={w / 2} cy={h * 0.64} r={w * 0.09} fill={t.line} />
      <path d={`M${w * 0.47},${h * 0.66} L${w * 0.44},${h * 0.82} H${w * 0.56} L${w * 0.53},${h * 0.66} Z`} fill={t.line} />
      <circle cx={w * 0.48} cy={h * 0.62} r={w * 0.025} fill={lighten(c, 0.5)} opacity={0.7} />
    </g>
  );
};

/** Máquina de tatuar rotativa: cuerpo metálico con volumen, motor con el acento, grip y cable; vibra. */
export const MaquinaTatuajeIl: D = ({ style: s, w, h, color, frame }) => {
  const t = ilTokens(s);
  const c = accent(s, color);
  const buzz = Math.sin(frame * 2.2) * h * 0.012;
  return (
    <g>
      <Cast s={s} cx={w * 0.5} cy={h * 0.98} rx={w * 0.4} ry={h * 0.03} />
      <path d={`M${w * 0.12},${h * 0.5} C${w * 0.02},${h * 0.75} ${w * 0.2},${h * 0.95} ${w * 0.4},${h * 0.96}`} fill="none" stroke={t.line} strokeWidth={t.lw * 0.9} strokeLinecap="round" />
      <g transform={`translate(0 ${buzz}) rotate(-12 ${w * 0.5} ${h * 0.5})`}>
        <Solid s={s} d={rr(w * 0.08, h * 0.3, w * 0.42, h * 0.36, h * 0.12)} fill={lighten(t.metal, 0.3)} k={0.8} />
        <Solid s={s} d={rr(w * 0.14, h * 0.2, w * 0.2, h * 0.2, h * 0.06)} fill={c} k={0.7} shade={0.3} />
        <Solid s={s} d={`M${w * 0.48},${h * 0.38} L${w * 0.82},${h * 0.43} Q${w * 0.86},${h * 0.48} ${w * 0.82},${h * 0.53} L${w * 0.48},${h * 0.58} Z`} fill={t.cloth("carbon", s.ground)} k={0.8} />
        {[0.56, 0.63, 0.7].map((x) => <path key={x} d={`M${w * x},${h * 0.42} V${h * 0.54}`} stroke={lighten(t.metal, 0.5)} strokeWidth={t.lw * 0.35} />)}
        <path d={`M${w * 0.84},${h * 0.48} L${w * 0.97},${h * 0.5}`} stroke={t.line} strokeWidth={t.lw * 0.6} strokeLinecap="round" />
        <path d={`M${w * 0.14},${h * 0.36} Q${w * 0.25},${h * 0.32} ${w * 0.4},${h * 0.34}`} fill="none" stroke="#FFFFFF" strokeWidth={t.lw * 0.5} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};
