import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { BrandMark, Eyebrow, serifStyle, useCurrentFrame, useFormat, useRise } from "./primitives";
import { color, displayType, ease, font, SITE } from "./tokens";

/**
 * Elementos animados de marca. Son piezas sueltas: cómo, dónde y cuándo se
 * combinan lo decide quien hace el video.
 */

/** Símbolo D·Cursor que sube desde una máscara, el cursor parpadea 4 veces y queda fijo. */
export const LogoReveal: React.FC<{ size: number; delay?: number; url?: string | false; fadeOutAt?: number }> = ({
  size,
  delay = 0,
  url = SITE.url,
  fadeOutAt,
}) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const p = useRise(delay, 30);
  const out = fadeOutAt === undefined ? 1 : interpolate(frame, [fadeOutAt, fadeOutAt + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.18, opacity: out }}>
      <div style={{ clipPath: `inset(${(1 - p) * 100}% 0 0 0)`, transform: `translateY(${(1 - p) * 40}px)` }}>
        <BrandMark size={size} blinkFrom={delay + 18} />
      </div>
      {url ? (
        <Eyebrow delay={delay + 22} size={f.mono * 1.1}>
          {url}
        </Eyebrow>
      ) : null}
    </div>
  );
};

/**
 * Relleno lima de izquierda a derecha detrás de un texto (el CTA del footer del
 * sitio). Al cubrirse, el texto pasa a tinta. Úsalo con moderación: es el acento.
 */
export const LimeFill: React.FC<{ children: React.ReactNode; delay?: number; duration?: number; size?: number; outlined?: boolean }> = ({
  children,
  delay = 0,
  duration = 30,
  size,
  outlined = true,
}) => {
  const f = useFormat();
  const frame = useCurrentFrame();
  const fill = interpolate(frame - delay, [0, duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOutQuart });
  return (
    <div style={{ position: "relative", display: "inline-block", padding: "0.7em 1em", border: outlined ? `2px solid ${color.lineFocus}` : "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundColor: color.signal, transform: `scaleX(${fill})`, transformOrigin: "left" }} />
      <span
        style={{
          position: "relative",
          fontFamily: font.mono,
          fontWeight: 500,
          fontSize: size ?? f.mono * 1.15,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: fill > 0.5 ? color.signalInk : color.ink,
        }}
      >
        {children}
      </span>
    </div>
  );
};

/** Número gigante solo con contorno (índices 01, 02… de las secciones del sitio). */
export const OutlineNumber: React.FC<{ value: string; size: number; delay?: number }> = ({ value, size, delay = 0 }) => {
  const p = useRise(delay, 40);
  return (
    <div
      style={{
        fontFamily: font.display,
        fontWeight: 800,
        fontVariationSettings: `"wdth" ${displayType.width}`,
        fontSize: size,
        lineHeight: 0.8,
        letterSpacing: "-0.06em",
        color: "transparent",
        WebkitTextStroke: `2px ${color.lineFocus}`,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
      }}
    >
      {value}
    </div>
  );
};

/** Rótulo de nombre: Archivo display + rol en serif, filete lima, entra con barrido. */
export const LowerThird: React.FC<{ name?: string; role?: string; delay?: number; outAt?: number }> = ({
  name = SITE.name,
  role = SITE.role,
  delay = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = useRise(delay, 30);
  const end = outAt ?? durationInFrames - 12;
  const out = interpolate(frame, [end, end + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        backgroundColor: color.paper,
        padding: "22px 30px",
        display: "inline-block",
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        borderLeft: `6px solid ${color.signal}`,
        opacity: out,
      }}
    >
      <div style={{ fontFamily: font.display, fontWeight: 800, fontVariationSettings: `"wdth" ${displayType.width}`, fontSize: 44, letterSpacing: "-0.03em", textTransform: displayType.uppercase ? "uppercase" : "none", lineHeight: 1, color: color.ink }}>
        {name}
      </div>
      <div style={{ ...serifStyle, fontSize: 36, color: color.muted, marginTop: 6 }}>{role}</div>
    </div>
  );
};
