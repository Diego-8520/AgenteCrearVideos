import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { serifStyle, useCurrentFrame, useFormat } from "./primitives";
import { brand, brandAsset, color, displayType, ease, font, state } from "./tokens";

/**
 * Animaciones cortas de los elementos de marca. Cada una sale de un gesto que
 * ya existe en el sitio (hover, revelado, menú, diagrama…).
 *
 * Uso común: todas aceptan `delay` (frames) y empiezan a moverse ahí. Duran
 * entre 0.5 y 1.5 s y luego quedan quietas en su estado final, salvo las de
 * bucle (Marquee, StatusDot, FlowLine), que se mueven mientras estén en pantalla.
 * Ver la galería `Animaciones-*` en Remotion Studio.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progreso 0→1 con expo-out. */
const useP = (delay: number, duration: number, easing = ease.outExpo) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], { ...clamp, easing });
};

const displayStyle = (size: number, wdth = displayType.width): React.CSSProperties => ({
  fontFamily: font.display,
  fontWeight: displayType.weight,
  fontVariationSettings: `"wdth" ${wdth}`,
  fontSize: size,
  lineHeight: displayType.lineHeight,
  letterSpacing: displayType.tracking,
  textTransform: displayType.uppercase ? "uppercase" : "none",
  color: color.ink,
});

const monoStyle = (size: number): React.CSSProperties => ({
  fontFamily: font.mono,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: color.muted,
});

const D_PATH = brand.logo.symbolPath ?? "";

/* ================================================================== */
/* LOGO                                                                */
/* ================================================================== */

/** La D se dibuja con un trazo, se rellena y el cursor lima cae en su esquina. ~1.4 s */
export const LogoDraw: React.FC<{ size: number; delay?: number }> = ({ size, delay = 0 }) => {
  const draw = useP(delay, 26, ease.inOutQuart);
  const fill = useP(delay + 20, 14);
  const drop = useP(delay + 28, 16);
  return (
    <svg viewBox="24 24 208 208" width={size} height={size} style={{ overflow: "visible", display: "block" }}>
      <path d={D_PATH} fill={color.ink} fillOpacity={fill} fillRule="evenodd" />
      <path d={D_PATH} fill="none" stroke={color.ink} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={1 - fill} />
      <rect x={200} y={200} width={32} height={32} fill={color.signal} opacity={drop > 0 ? 1 : 0} transform={`translate(0 ${(1 - drop) * -180})`} />
    </svg>
  );
};

/** La D entra con barrido de izquierda a derecha y el cursor llega deslizándose. ~1 s */
export const LogoAssemble: React.FC<{ size: number; delay?: number }> = ({ size, delay = 0 }) => {
  const d = useP(delay, 24);
  const c = useP(delay + 12, 20);
  return (
    <svg viewBox="24 24 208 208" width={size} height={size} style={{ overflow: "visible", display: "block" }}>
      <defs>
        <clipPath id="dam-assemble">
          <rect x={24} y={0} width={176 * d} height={256} />
        </clipPath>
      </defs>
      <path d={D_PATH} fill={color.ink} fillRule="evenodd" clipPath="url(#dam-assemble)" />
      <rect x={200} y={200} width={32} height={32} fill={color.signal} opacity={c > 0 ? 1 : 0} transform={`translate(${(1 - c) * 160} 0)`} />
    </svg>
  );
};

/** Hover del logo del sitio: el cursor gira 45° (rombo) y vuelve. ~1.2 s */
export const CursorTurn: React.FC<{ size: number; delay?: number; hold?: number }> = ({ size, delay = 0, hold = 12 }) => {
  const frame = useCurrentFrame();
  const t = frame - delay;
  const turn = interpolate(t, [0, 15, 15 + hold, 30 + hold], [0, 1, 1, 0], { ...clamp, easing: ease.outExpo });
  return (
    <svg viewBox="24 24 208 208" width={size} height={size} style={{ overflow: "visible", display: "block" }}>
      <path d={D_PATH} fill={color.ink} fillRule="evenodd" />
      <rect x={200} y={200} width={32} height={32} fill={color.signal} transform={`rotate(${turn * 45} 216 216)`} />
    </svg>
  );
};

/** Monograma que "respira": el ancho variable pasa de 100 % a 125 % (hover del sitio). ~0.8 s */
export const WordmarkBreath: React.FC<{ text?: string; size: number; delay?: number }> = ({ text = brand.shortName ?? brand.name, size, delay = 0 }) => {
  const p = useP(delay, 24);
  const w = 100 + 25 * p;
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: size * 0.08 }}>
      <span style={displayStyle(size, w)}>{text}</span>
      <span
        style={{
          width: size * 0.16,
          height: size * 0.16,
          backgroundColor: color.signal,
          transform: `rotate(${p * 45}deg)`,
          display: "inline-block",
        }}
      />
    </div>
  );
};

/* ================================================================== */
/* CURSOR Y TEXTO                                                      */
/* ================================================================== */

/** Escritura en mono con bloque lima que avanza y parpadea al terminar. Velocidad en caracteres/s. */
export const MonoType: React.FC<{ text: string; size?: number; delay?: number; cps?: number; textColor?: string }> = ({
  text,
  size,
  delay = 0,
  cps = 28,
  textColor = color.ink,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFormat();
  const t = Math.max(0, frame - delay);
  const n = Math.min(text.length, Math.floor((t / fps) * cps));
  const done = n >= text.length;
  const doneAt = (text.length / cps) * fps;
  const blinkOn = !done || Math.floor((t - doneAt) / 15) % 2 === 0;
  const s = size ?? f.mono * 1.4;
  return (
    <div style={{ ...monoStyle(s), color: textColor, whiteSpace: "pre-wrap", opacity: frame >= delay ? 1 : 0 }}>
      {text.slice(0, n)}
      <span style={{ display: "inline-block", width: "0.6em", height: "1em", verticalAlign: "-0.15em", backgroundColor: color.signal, marginLeft: 2, opacity: blinkOn ? 1 : 0 }} />
    </div>
  );
};

/** Titular letra a letra: cada carácter sube desde su máscara. */
export const SplitChars: React.FC<{ text: string; size?: number; delay?: number; stagger?: number }> = ({ text, size, delay = 0, stagger = 1.2 }) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const s = size ?? f.display;
  return (
    <div style={{ ...displayStyle(s), display: "flex", flexWrap: "wrap" }}>
      {Array.from(text).map((ch, i) => {
        const p = interpolate(frame - delay - i * stagger, [0, 24], [0, 1], { ...clamp, easing: ease.outExpo });
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingTop: "0.28em", marginTop: "-0.28em", paddingBottom: "0.08em" }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 110}%)`, whiteSpace: "pre" }}>{ch}</span>
          </span>
        );
      })}
    </div>
  );
};

/** Titular que se ensancha de 100 % a 125 % y aprieta el tracking (stretch-hover del sitio). ~1 s */
export const WidthBreath: React.FC<{ text: string; size?: number; delay?: number; from?: number; to?: number }> = ({
  text,
  size,
  delay = 0,
  from = 100,
  to = 125,
}) => {
  const f = useFormat();
  const p = useP(delay, 30);
  return <div style={{ ...displayStyle(size ?? f.display, from + (to - from) * p), whiteSpace: "nowrap" }}>{text}</div>;
};

/**
 * La tensión tipográfica de la marca: una palabra en display MAYÚSCULAS sale
 * hacia arriba y entra en su lugar otra en serif itálica minúscula. ~0.9 s
 */
export const SerifSwap: React.FC<{ from: string; to: string; size?: number; delay?: number }> = ({ from, to, size, delay = 0 }) => {
  const f = useFormat();
  const p = useP(delay, 26, ease.inOutQuart);
  const s = size ?? f.display;
  return (
    <div style={{ position: "relative", overflow: "hidden", paddingTop: "0.3em", marginTop: "-0.3em", height: s * 1.55 }}>
      <div style={{ ...displayStyle(s), transform: `translateY(${-p * 120}%)` }}>{from}</div>
      <div style={{ ...displayStyle(s), ...serifStyle, fontSize: s * 1.12, position: "absolute", left: 0, top: "0.3em", transform: `translateY(${(1 - p) * 120}%)` }}>
        {to}
      </div>
    </div>
  );
};

/** Subrayado tipo marcador: banda lima que pasa por detrás; el texto cubierto cambia a tinta. ~0.8 s */
export const Highlight: React.FC<{ children: string; size?: number; delay?: number; display?: boolean }> = ({ children, size, delay = 0, display = false }) => {
  const f = useFormat();
  const p = useP(delay, 24, ease.inOutQuart);
  const base: React.CSSProperties = display ? displayStyle(size ?? f.display * 0.7) : { fontFamily: font.body, fontSize: size ?? f.lede * 1.2, color: color.ink, fontWeight: 500 };
  return (
    // El padding va en el mismo elemento que la fuente: así los `em` miden lo mismo en ambas capas.
    <span style={{ ...base, position: "relative", display: "inline-block", padding: "0.05em 0.25em 0.05em 0.15em" }}>
      <span>{children}</span>
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          padding: "inherit",
          backgroundColor: color.signal,
          color: color.signalInk,
          clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        }}
      >
        {children}
      </span>
    </span>
  );
};

/** Enlace del sitio: el subrayado se dibuja y la flecha lima avanza en diagonal. ~0.8 s */
export const LinkDraw: React.FC<{ children: string; size?: number; delay?: number }> = ({ children, size, delay = 0 }) => {
  const f = useFormat();
  const u = useP(delay, 22);
  const a = useP(delay + 8, 20);
  const s = size ?? f.lede * 1.1;
  return (
    <span style={{ display: "inline-flex", alignItems: "baseline", gap: "0.35em", fontFamily: font.body, fontSize: s, color: color.ink }}>
      <span style={{ backgroundImage: `linear-gradient(${color.ink}, ${color.ink})`, backgroundSize: `${u * 100}% 2px`, backgroundPosition: "0 100%", backgroundRepeat: "no-repeat", paddingBottom: "0.08em" }}>
        {children}
      </span>
      <span style={{ color: color.signal, display: "inline-block", transform: `translate(${(a - 1) * 0.3 + a * 0.12}em, ${(1 - a) * 0.3 - a * 0.12}em)`, opacity: a }}>↗</span>
    </span>
  );
};

/* ================================================================== */
/* ESTRUCTURA Y DATOS                                                  */
/* ================================================================== */

/** Índice de sección del sitio: "01" en lima, guion que se dibuja y etiqueta. ~0.9 s */
export const IndexTag: React.FC<{ index: string; label: string; size?: number; delay?: number }> = ({ index, label, size, delay = 0 }) => {
  const f = useFormat();
  const s = size ?? f.mono * 1.2;
  const n = useP(delay, 18);
  const line = useP(delay + 6, 18);
  const l = useP(delay + 12, 20);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: s * 0.7 }}>
      <span style={{ ...monoStyle(s), color: color.signal, opacity: n, transform: `translateY(${(1 - n) * 12}px)` }}>{index}</span>
      <span style={{ width: s * 2.4, height: 2, backgroundColor: color.lineFocus, transform: `scaleX(${line})`, transformOrigin: "left" }} />
      <span style={{ ...monoStyle(s), color: color.ink, opacity: l, transform: `translateX(${(1 - l) * -12}px)` }}>{label}</span>
    </div>
  );
};

/** Cifra que cuenta hasta su valor (las cifras de la home). Sin decimales por defecto. ~1.2 s */
export const Counter: React.FC<{ to: number; from?: number; size?: number; delay?: number; duration?: number; prefix?: string; suffix?: string; decimals?: number; color?: string }> = ({
  to,
  from = 0,
  size,
  delay = 0,
  duration = 36,
  prefix = "",
  suffix = "",
  decimals = 0,
  color: ink,
}) => {
  const f = useFormat();
  const p = useP(delay, duration);
  const v = from + (to - from) * p;
  return (
    <div style={{ ...displayStyle(size ?? f.display * 1.4), fontVariantNumeric: "tabular-nums", ...(ink ? { color: ink } : {}) }}>
      {prefix}
      {v.toFixed(decimals)}
      <span style={{ ...serifStyle, color: ink ?? color.muted }}>{suffix}</span>
    </div>
  );
};

/** Estado "● Disponible" del header: punto verde que pulsa (bucle de 2.4 s). */
export const StatusDot: React.FC<{ label?: string; size?: number; delay?: number }> = ({ label = "Disponible", size, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFormat();
  const s = size ?? f.mono * 1.1;
  const appear = useP(delay, 18);
  const pulse = 0.675 + 0.325 * Math.cos(((frame - delay) / (2.4 * fps)) * Math.PI * 2);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: s * 0.6, opacity: appear }}>
      <span style={{ width: s * 0.5, height: s * 0.5, borderRadius: "50%", backgroundColor: state.available, opacity: frame >= delay ? pulse : 0 }} />
      <span style={{ ...monoStyle(s), color: color.ink }}>{label}</span>
    </div>
  );
};

/** Cinta infinita del stack (marquee de la home). Bucle continuo; `speed` en px/frame. */
export const Marquee: React.FC<{ items: string[]; size?: number; speed?: number; delay?: number; display?: boolean }> = ({
  items,
  size,
  speed = 3,
  delay = 0,
  display = false,
}) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const s = size ?? (display ? f.display * 0.6 : f.mono * 1.6);
  const appear = useP(delay, 20);
  const row = (k: string) => (
    <div key={k} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <span style={display ? displayStyle(s) : { ...monoStyle(s), color: color.ink }}>{it}</span>
          <span style={{ width: s * 0.22, height: s * 0.22, backgroundColor: color.signal, margin: `0 ${s * 0.7}px`, display: "inline-block" }} />
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div style={{ overflow: "hidden", width: "100%", opacity: appear, borderTop: `2px solid ${color.line}`, borderBottom: `2px solid ${color.line}`, padding: `${s * 0.5}px 0` }}>
      <div style={{ display: "flex", width: "max-content", transform: `translateX(${-((Math.max(0, frame - delay) * speed) % 4000)}px)` }}>
        {["a", "b", "c", "d", "e", "f"].map(row)}
      </div>
    </div>
  );
};

/** Rejilla de 12 columnas que se dibuja (overlay "G" del sitio). Fondo técnico. ~0.8 s */
export const GridReveal: React.FC<{ columns?: number; delay?: number; opacity?: number }> = ({ columns = 12, delay = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  return (
    <AbsoluteFill style={{ paddingLeft: f.safe.left, paddingRight: f.safe.right, flexDirection: "row", opacity }}>
      {Array.from({ length: columns + 1 }).map((_, i) => {
        const p = interpolate(frame - delay - i * 1.5, [0, 22], [0, 1], { ...clamp, easing: ease.outExpo });
        return (
          <div key={i} style={{ flex: i === columns ? "0 0 0px" : "1 1 0", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, backgroundColor: color.line, transform: `scaleY(${p})`, transformOrigin: i % 2 ? "bottom" : "top" }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Línea de flujo del diagrama de arquitectura: el trazo se dibuja y luego
 * corre punteado (bucle). `d` = path SVG en el viewBox width×height.
 */
export const FlowLine: React.FC<{ width: number; height: number; d?: string; accent?: boolean; delay?: number; strokeWidth?: number }> = ({
  width,
  height,
  d,
  accent = false,
  delay = 0,
  strokeWidth = 3,
}) => {
  const frame = useCurrentFrame();
  const draw = useP(delay, 24, ease.inOutQuart);
  const path = d ?? `M0 ${height / 2} H${width}`;
  const flowing = draw >= 1;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible", display: "block" }}>
      {flowing ? (
        <path d={path} fill="none" stroke={accent ? color.signal : color.muted} strokeWidth={strokeWidth} strokeDasharray="12 12" strokeDashoffset={-(frame - delay) * 0.8} />
      ) : (
        <path d={path} fill="none" stroke={accent ? color.signal : color.muted} strokeWidth={strokeWidth} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      )}
    </svg>
  );
};

/** Onda en el campo de puntos (DotField del hero): un anillo ilumina los puntos al pasar. ~1.5 s */
export const DotRipple: React.FC<{ x?: number; y?: number; delay?: number; step?: number; duration?: number }> = ({
  x = 0.5,
  y = 0.5,
  delay = 0,
  step = 36,
  duration = 45,
}) => {
  const { width, height } = useVideoConfig();
  const p = useP(delay, duration, ease.inOutQuart);
  const cx = x * width;
  const cy = y * height;
  const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));
  const r = p * maxR;
  const band = 90;
  const dots: React.ReactNode[] = [];
  for (let yy = step / 2; yy < height; yy += step) {
    for (let xx = step / 2; xx < width; xx += step) {
      const dist = Math.hypot(xx - cx, yy - cy);
      const k = p > 0 && p < 1 ? Math.max(0, 1 - Math.abs(dist - r) / band) : 0;
      dots.push(<circle key={`${xx}-${yy}`} cx={xx} cy={yy} r={1.8 + k * 2.2} fill={k > 0.6 ? color.ink : color.lineFocus} opacity={0.55 + k * 0.45} />);
    }
  }
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>{dots}</svg>
    </AbsoluteFill>
  );
};
