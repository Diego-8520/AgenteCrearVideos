import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame as useRemotionFrame,
  useVideoConfig,
} from "remotion";
import { brand, brandAsset, color, displayType, ease, font, formatFromSize, timing } from "./tokens";

/* ------------------------------------------------------------------ */
/* Utilidades de animación (todas por frame, nunca CSS animations)     */
/* ------------------------------------------------------------------ */

/**
 * Frame actual, o uno fijo si la pieza es estática (portadas): así todo se ve
 * ya revelado. Usa SIEMPRE este hook en componentes de marca.
 */
export const FrameOverride = React.createContext<number | null>(null);
export const useCurrentFrame = () => {
  const real = useRemotionFrame();
  const o = React.useContext(FrameOverride);
  return o ?? real;
};

/** 0→1 con expo-out empezando en `delay`. */
export const useRise = (delay = 0, duration: number = timing.rise) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.outExpo,
  });
};

export const useFormat = () => {
  const { width, height } = useVideoConfig();
  return formatFromSize(width, height);
};

/** Texto con `*palabra*` → la palabra va en Instrument Serif itálica. */
export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <span key={i} style={serifStyle}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
};

export const serifStyle: React.CSSProperties = {
  fontFamily: font.serif,
  fontStyle: "italic",
  fontWeight: 400,
  fontVariationSettings: "normal",
  textTransform: "none",
  letterSpacing: "-0.02em",
  fontSize: "1.12em",
};

/* ------------------------------------------------------------------ */
/* Fondo                                                               */
/* ------------------------------------------------------------------ */

/** Grano de película del sitio (5 %). La semilla cambia cada 2 frames: grano vivo. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity, mixBlendMode: "screen" }}>
      <svg width={width} height={height}>
        <filter id="dam-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={Math.floor(frame / 2)} stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dam-grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Campo de puntos (DotField del hero), desvanecido con máscara radial. */
export const DotField: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.15) % 32;
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `radial-gradient(${color.lineFocus} 1.6px, transparent 1.8px)`,
        backgroundSize: "32px 32px",
        backgroundPosition: `${drift}px ${drift}px`,
        maskImage: "radial-gradient(ellipse at 70% 30%, black 0%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 0%, transparent 70%)",
      }}
    />
  );
};

export const Background: React.FC<{ dots?: boolean; children?: React.ReactNode }> = ({ dots = false, children }) => (
  <AbsoluteFill style={{ backgroundColor: color.paper, color: color.ink, fontFamily: font.body }}>
    {dots ? <DotField opacity={0.7} /> : null}
    {children}
    <Grain />
  </AbsoluteFill>
);

/** Contenedor con los márgenes seguros del formato. */
export const SafeArea: React.FC<{ children: React.ReactNode; justify?: React.CSSProperties["justifyContent"]; style?: React.CSSProperties }> = ({
  children,
  justify = "flex-end",
  style,
}) => {
  const f = useFormat();
  return (
    <AbsoluteFill
      style={{
        paddingTop: f.safe.top,
        paddingRight: f.safe.right,
        paddingBottom: f.safe.bottom,
        paddingLeft: f.safe.left,
        display: "flex",
        flexDirection: "column",
        justifyContent: justify,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

const D_PATH = brand.logo.symbolPath; // trazo inline opcional (marcas con logo animable)

/**
 * Símbolo D·Cursor. `blinkFrom`: frame en que el cursor empieza 4 parpadeos
 * (como en el sitio) y queda fijo. `turn` 0→1 gira el cursor 45° (rombo).
 */
export const BrandMark: React.FC<{ size: number; dColor?: string; cursorColor?: string; blinkFrom?: number; turn?: number }> = ({
  size,
  dColor = color.ink,
  cursorColor = color.signal,
  blinkFrom,
  turn = 0,
}) => {
  const frame = useCurrentFrame();
  const t = blinkFrom === undefined ? -1 : frame - blinkFrom;
  const visible = t < 0 || t >= 120 || Math.floor(t / 15) % 2 === 0;
  if (!D_PATH) {
    return <Img src={brandAsset(brand.logo.symbol)} style={{ width: size, height: size, objectFit: "contain", display: "block" }} />;
  }
  return (
    <svg viewBox={brand.logo.symbolViewBox ?? "24 24 208 208"} width={size} height={size} style={{ overflow: "visible", display: "block" }}>
      <path fill={dColor} fillRule="evenodd" d={D_PATH} />
      <rect
        x={200}
        y={200}
        width={32}
        height={32}
        fill={cursorColor}
        opacity={visible ? 1 : 0}
        transform={`rotate(${turn * 45} 216 216)`}
      />
    </svg>
  );
};

/** Cursor lima en línea, tras el punto final de un titular. */
export const Cursor: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame - delay;
  const on = t >= 0 && (t >= 120 || Math.floor(t / 15) % 2 === 0);
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.15em",
        height: "0.15em",
        marginLeft: "0.05em",
        backgroundColor: color.signal,
        opacity: on ? 1 : 0,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Tipografía                                                          */
/* ------------------------------------------------------------------ */

export const Eyebrow: React.FC<{ children: React.ReactNode; delay?: number; accent?: boolean; size?: number }> = ({
  children,
  delay = 0,
  accent = false,
  size,
}) => {
  const f = useFormat();
  const p = useRise(delay, timing.fade + 6);
  return (
    <div
      style={{
        fontFamily: font.mono,
        fontWeight: 500,
        fontSize: size ?? f.mono,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: accent ? color.signal : color.muted,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        lineHeight: 1.4,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Titular display: cada línea sube desde una máscara (como SplitText en el sitio).
 * `lines` admite `*palabra*` para la palabra en serif itálica.
 */
export const Display: React.FC<{ lines: string[]; delay?: number; size?: number; cursor?: boolean; color?: string }> = ({
  lines,
  delay = 0,
  size,
  cursor = false,
  color: c = color.ink,
}) => {
  const f = useFormat();
  const frame = useCurrentFrame();
  // Auto-ajuste: Archivo 800 a ancho 125 mide ~0.8em por mayúscula; la serif ~0.5em.
  const avail = f.width - f.safe.left - f.safe.right;
  const k = (displayType.uppercase ? 0.8 : 0.62) * (displayType.width / 125 + 0.2) / 1.2;
  const em = Math.max(
    ...lines.map((l) => {
      const serif = (l.match(/\*([^*]+)\*/g) ?? []).join("").replace(/\*/g, "");
      const plain = l.replace(/\*[^*]+\*/g, "");
      return plain.length * k + serif.length * 0.5 + 0.3;
    }),
  );
  const fs = Math.min(size ?? f.display, Math.floor(avail / em));
  return (
    <div
      style={{
        fontFamily: font.display,
        fontWeight: displayType.weight,
        fontVariationSettings: `"wdth" ${displayType.width}`,
        fontSize: fs,
        lineHeight: displayType.lineHeight,
        letterSpacing: displayType.tracking,
        textTransform: displayType.uppercase ? "uppercase" : "none",
        color: c,
      }}
    >
      {lines.map((rawLine, i) => {
        const last = i === lines.length - 1;
        // El cursor lima ES el punto final (como en "D." del logo): no se duplica.
        const line = last && cursor ? rawLine.replace(/\.(\*?)$/, "$1") : rawLine;
        const p = interpolate(frame - delay - i * timing.stagger, [0, timing.rise], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: ease.outExpo,
        });
        return (
          // Máscara ampliada para no recortar tildes (Ñ, Á) ni descendentes.
          <div key={i} style={{ overflow: "hidden", paddingTop: "0.28em", marginTop: "-0.28em", paddingBottom: "0.1em", marginBottom: "-0.1em" }}>
            <div style={{ transform: `translateY(${(1 - p) * 110}%)` }}>
              <RichText text={line} />
              {last && cursor ? <Cursor delay={delay + lines.length * timing.stagger + timing.rise - 6} /> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Lede: React.FC<{ children: React.ReactNode; delay?: number; size?: number; maxWidth?: string }> = ({
  children,
  delay = 0,
  size,
  maxWidth = "26ch",
}) => {
  const f = useFormat();
  const p = useRise(delay);
  return (
    <p
      style={{
        margin: 0,
        fontFamily: font.body,
        fontSize: size ?? f.lede,
        lineHeight: 1.4,
        color: color.muted,
        maxWidth,
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
      }}
    >
      {children}
    </p>
  );
};

/** Regla de 1–2 px que se dibuja de izquierda a derecha. */
export const Rule: React.FC<{ delay?: number; accent?: boolean; thickness?: number }> = ({ delay = 0, accent = false, thickness = 2 }) => {
  const p = useRise(delay, timing.rule);
  return (
    <div
      style={{
        height: thickness,
        width: "100%",
        backgroundColor: accent ? color.signal : color.line,
        transform: `scaleX(${p})`,
        transformOrigin: "left",
      }}
    />
  );
};

/** Pie de escena: regla + dos datos mono (como el pie de las piezas de marca). */
export const Footer: React.FC<{ left?: string; right?: string; delay?: number }> = ({ left, right, delay = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
    <Rule delay={delay} />
    <div style={{ display: "flex", justifyContent: "space-between", gap: 24 }}>
      <Eyebrow delay={delay + 4}>{left}</Eyebrow>
      <Eyebrow delay={delay + 6}>{right}</Eyebrow>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Medios                                                              */
/* ------------------------------------------------------------------ */

/**
 * Captura o grabación real de un proyecto (archivo en public/media).
 * Marco de navegador con borde de 1 px, sin sombras ni esquinas redondeadas.
 */
export const MediaFrame: React.FC<{ src: string; kind?: "image" | "video"; delay?: number; chrome?: boolean; height?: number | string; muted?: boolean; fit?: "cover" | "contain" }> = ({
  src,
  kind = "image",
  delay = 0,
  chrome = true,
  height = "100%",
  muted = true,
  fit = "cover",
}) => {
  const frame = useCurrentFrame();
  const p = useRise(delay, 30);
  const zoom = interpolate(frame, [0, 300], [1.0, 1.05], { extrapolateRight: "clamp" });
  const url = /^https?:\/\//.test(src) ? src : staticFile(src);
  return (
    <div
      style={{
        height,
        border: `2px solid ${color.line}`,
        backgroundColor: color.surface,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
      }}
    >
      {chrome ? (
        <div style={{ height: 44, borderBottom: `2px solid ${color.line}`, display: "flex", alignItems: "center", gap: 10, paddingLeft: 18, flexShrink: 0 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 12, height: 12, backgroundColor: color.lineFocus }} />
          ))}
        </div>
      ) : null}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        {kind === "video" ? (
          <OffthreadVideo src={url} muted={muted} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: "top" }} />
        ) : (
          <Img src={url} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: fit === "contain" ? "center" : "top", transform: `scale(${zoom})`, transformOrigin: "top center" }} />
        )}
      </div>
    </div>
  );
};

/** Bloque de código: líneas que aparecen una a una; `highlight` (1-based) en lima tenue. */
export const CodeBlock: React.FC<{ lines: string[]; highlight?: number[]; delay?: number; size?: number }> = ({
  lines,
  highlight = [],
  delay = 0,
  size = 30,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        backgroundColor: color.surface,
        border: `2px solid ${color.line}`,
        padding: "36px 0",
        fontFamily: font.mono,
        fontSize: size,
        lineHeight: 1.6,
        whiteSpace: "pre",
        overflow: "hidden",
      }}
    >
      {lines.map((l, i) => {
        const p = interpolate(frame - delay - i * 4, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.outExpo });
        const hl = highlight.includes(i + 1);
        const isComment = /^\s*(\/\/|#|--)/.test(l);
        const hlOn = hl ? interpolate(frame - delay - lines.length * 4 - 10, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        return (
          <div
            key={i}
            style={{
              padding: "0 36px",
              opacity: p,
              transform: `translateX(${(1 - p) * -12}px)`,
              color: isComment ? color.subtle : color.ink,
              backgroundColor: hl ? color.signalDim.replace(/[\d.]+\)$/, `${0.13 * hlOn})`) : "transparent",
              boxShadow: hl ? `inset ${6 * hlOn}px 0 0 ${color.signal}` : "none",
            }}
          >
            {l || " "}
          </div>
        );
      })}
    </div>
  );
};
