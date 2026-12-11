import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { useCurrentFrame } from "../kit/primitives";
import type { VisualStyle } from "../styles";
import { Location } from "./Location";
import { resolveSet, type SetSpec } from "./presets";

export { Location, itemBox, mix, type Box } from "./Location";
export { resolveSet, resolveSetOr, PRESETS, type SetSpec, type ResolvedSet, type PlacedItem } from "./presets";
export { ITEMS, ItemNode, getItem, ITEM_NAMES, type ItemFx, type Layer } from "./items";

/**
 * Escenarios de fondo en SVG, todos con el mismo lenguaje: formas planas,
 * trazo del estilo, luz ambiental y viñeta. Pensados para que los personajes
 * tengan suelo (sombra de contacto) y profundidad (capas con parallax).
 */
export type SetKind = "none" | "ground" | "room" | "street" | "office" | "night" | "space" | "desk" | "city" | "shop" | "storefront";

const PATTERN: Record<string, (c: string) => { backgroundImage: string; backgroundSize: string }> = {
  dots: (c) => ({ backgroundImage: `radial-gradient(${c} 1.6px, transparent 1.8px)`, backgroundSize: "30px 30px" }),
  grid: (c) => ({ backgroundImage: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`, backgroundSize: "54px 54px" }),
  lines: (c) => ({ backgroundImage: `repeating-linear-gradient(0deg, ${c} 0 1px, transparent 1px 24px)`, backgroundSize: "auto" }),
};

/** Cielo ilustrado (variantes marca-cine): degradado, estrellas que titilan y luna de noche, sol y bruma de día. */
const IllusSky: React.FC<{ style: VisualStyle }> = ({ style }) => {
  const frame = useCurrentFrame();
  const il = style.illus!;
  const night = il.mode === "noche";
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${style.bgTop} 0%, ${style.bgBottom} 70%, ${il.haze} 130%)` }}>
      {night && (
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 70 }).map((_, i) => {
            const x = (Math.abs(Math.sin(i * 91.7)) * 1000) | 0, y = (Math.abs(Math.cos(i * 37.3)) * 620) | 0;
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 22 + i));
            return <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 2.2 : 1.1} fill={il.celestial} opacity={tw * (i % 9 === 0 ? 0.9 : 0.55)} />;
          })}
        </svg>
      )}
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${night ? "78% 14%" : "22% 18%"}, ${il.celestial} 0%, ${il.celestial} ${night ? 3.2 : 5}%, transparent ${night ? 3.6 : 6}%)`, opacity: night ? 0.95 : 0.9 }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${night ? "78% 14%" : "22% 18%"}, ${il.celestial} 0%, transparent ${night ? 22 : 45}%)`, opacity: night ? 0.22 : 0.45, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent 55%, ${il.haze} 100%)`, opacity: night ? 0.35 : 0.5 }} />
    </AbsoluteFill>
  );
};

/** Pase de luz ilustrado sobre la escena: luz principal cálida desde arriba a la izquierda y sombra fría hacia el piso. */
export const LightPass: React.FC<{ style: VisualStyle }> = ({ style }) => {
  const il = style.illus;
  if (!il) return null;
  const night = il.mode === "noche";
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 18% 8%, ${il.light} 0%, transparent 62%)`, opacity: night ? 0.16 : 0.28, mixBlendMode: "screen", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent 40%, ${il.shadow} 100%)`, opacity: night ? 0.55 : 0.22, mixBlendMode: "multiply", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 85% 95%, ${il.haze} 0%, transparent 55%)`, opacity: night ? 0.18 : 0.12, mixBlendMode: "screen", pointerEvents: "none" }} />
      {/* de día, sombra suave arriba: los subtítulos (banda 0,27–0,38 H) conservan contraste sobre paredes claras */}
      {!night && <AbsoluteFill style={{ background: `linear-gradient(180deg, ${il.shadow} 0%, ${il.shadow} 30%, transparent 46%)`, opacity: 0.62, pointerEvents: "none" }} />}
    </>
  );
};

export const Sky: React.FC<{ style: VisualStyle; flat?: boolean }> = ({ style, flat }) => style.illus ? <IllusSky style={style} /> : (
  <AbsoluteFill style={{ background: flat ? style.bgTop : `linear-gradient(180deg, ${style.bgTop} 0%, ${style.bgBottom} 100%)` }}>
    {style.pattern && style.pattern !== "none" && (
      <AbsoluteFill style={{ ...PATTERN[style.pattern](style.ink), opacity: style.patternOpacity ?? 0.05 }} />
    )}
  </AbsoluteFill>
);

export const Glow: React.FC<{ style: VisualStyle; x?: number; y?: number; r?: number }> = ({ style, x = 0.5, y = 0.35, r = 0.6 }) => {
  const frame = useCurrentFrame();
  const flicker = 1 + noise2D("glow", frame / 90, 0) * 0.06;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x * 100}% ${y * 100}%, ${style.glow} 0%, transparent ${r * 100}%)`,
        opacity: style.glowStrength * flicker,
        mixBlendMode: "screen",
      }}
    />
  );
};

export const Vignette: React.FC<{ strength: number }> = ({ strength }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,${strength}) 100%)` }} />
);

export const SetBackground: React.FC<{ kind: SetKind; style: VisualStyle; flat?: boolean; tint?: string; dim?: number; spec?: SetSpec }> = ({ kind, style, flat, tint, dim, spec }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const rs = resolveSet(spec ?? { kind });
  if (rs) {
    // Locación componible; sin plano explícito se ve el centro de la locación a escala 1.
    return (
      <AbsoluteFill>
        <Sky style={style} flat={flat} />
        <Glow style={style} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(${-(rs.width * W - W) / 2} 0)`}>
            <Location spec={rs} style={style} frame={frame} fps={fps} W={W} H={H} />
          </g>
        </svg>
        {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply", opacity: 0.6 }} />}
        {dim ? <AbsoluteFill style={{ background: "#000", opacity: dim }} /> : null}
        <Vignette strength={style.vignette} />
      </AbsoluteFill>
    );
  }
  const groundY = H * 0.8;
  const lw = style.lineWidth * 0.7;
  const drift = (frame / 30) * 6; // parallax lento de capas lejanas
  if (kind === "none") return <Sky style={style} flat={flat} />;
  return (
    <AbsoluteFill>
      <Sky style={style} flat={flat} />
      <Glow style={style} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {(kind === "night" || kind === "space") &&
          Array.from({ length: 70 }).map((_, i) => {
            const x = (Math.abs(Math.sin(i * 91.7)) * W + drift * 0.3) % W;
            const y = Math.abs(Math.cos(i * 37.3)) * H * (kind === "space" ? 1 : 0.6);
            const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / 20 + i));
            return <circle key={i} cx={x} cy={y} r={1.5 + (i % 3)} fill={style.text} opacity={tw * 0.8} />;
          })}
        {kind === "night" && <circle cx={W * 0.78} cy={H * 0.16} r={W * 0.07} fill={style.warm} opacity={0.9} />}
        {(kind === "city" || kind === "street" || kind === "night") &&
          Array.from({ length: 9 }).map((_, i) => {
            const bw = W * (0.09 + (i % 3) * 0.03);
            const bh = H * (0.18 + ((i * 37) % 5) * 0.05);
            const bx = ((i * W) / 8 - drift * 0.5) % (W * 1.2) - W * 0.1;
            return (
              <g key={i}>
                <rect x={bx} y={groundY - bh} width={bw} height={bh} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
                {Array.from({ length: 6 }).map((__, j) => (
                  <rect key={j} x={bx + bw * 0.2 + (j % 2) * bw * 0.35} y={groundY - bh + 20 + Math.floor(j / 2) * 40} width={bw * 0.2} height={18} fill={(i + j) % 3 === 0 ? style.warm : style.groundLine} opacity={0.8} />
                ))}
              </g>
            );
          })}
        {kind === "room" && (
          <g>
            <rect x={W * 0.12} y={H * 0.3} width={W * 0.28} height={H * 0.22} fill={style.bgTop} stroke={style.groundLine} strokeWidth={lw} />
            <path d={`M${W * 0.26},${H * 0.3} V${H * 0.52} M${W * 0.12},${H * 0.41} H${W * 0.4}`} stroke={style.groundLine} strokeWidth={lw * 0.6} />
            <rect x={W * 0.62} y={H * 0.34} width={W * 0.18} height={H * 0.46} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
            <circle cx={W * 0.66} cy={H * 0.58} r={8} fill={style.warm} />
          </g>
        )}
        {(kind === "office" || kind === "desk") && (
          <g>
            <rect x={W * 0.18} y={groundY - H * 0.12} width={W * 0.64} height={16} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
            <path d={`M${W * 0.22},${groundY - H * 0.12} V${groundY} M${W * 0.78},${groundY - H * 0.12} V${groundY}`} stroke={style.groundLine} strokeWidth={lw} />
            <rect x={W * 0.42} y={groundY - H * 0.24} width={W * 0.22} height={H * 0.12} rx={6} fill={style.bgTop} stroke={style.ink} strokeWidth={lw} />
            <rect x={W * 0.445} y={groundY - H * 0.225} width={W * 0.17} height={H * 0.085} fill={style.cold} opacity={0.5} />
          </g>
        )}
        {kind === "shop" && (
          <g>
            {/* interior de tienda/panadería: estantes con productos, horno en arco, puerta con campana */}
            <rect x={W * 0.06} y={H * 0.22} width={W * 0.42} height={H * 0.36} rx={10} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <path d={`M${W * 0.06},${H * (0.34 + r * 0.12)} h${W * 0.42}`} stroke={style.groundLine} strokeWidth={lw} />
                {Array.from({ length: 5 }).map((_, k) => (
                  <ellipse key={k} cx={W * (0.1 + k * 0.08)} cy={H * (0.315 + r * 0.12)} rx={W * 0.032} ry={H * 0.016} fill={style.warm} opacity={0.85 - r * 0.15} stroke={style.groundLine} strokeWidth={lw * 0.5} />
                ))}
              </g>
            ))}
            <path d={`M${W * 0.6},${H * 0.58} v${-H * 0.16} a${W * 0.14},${W * 0.14} 0 0 1 ${W * 0.28},0 v${H * 0.16} z`} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
            <path d={`M${W * 0.66},${H * 0.58} v${-H * 0.1} a${W * 0.08},${W * 0.08} 0 0 1 ${W * 0.16},0 v${H * 0.1} z`} fill={style.warm} opacity={0.35 + 0.1 * Math.sin(frame / 9)} />
            <rect x={-20} y={H * 0.6} width={W + 40} height={H * 0.07} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
          </g>
        )}
        {kind === "storefront" && (
          <g>
            {/* fachada de local: toldo a rayas, vitrina, puerta con campana */}
            <rect x={W * 0.08} y={H * 0.26} width={W * 0.84} height={groundY - H * 0.26} fill={style.ground} stroke={style.groundLine} strokeWidth={lw} />
            {Array.from({ length: 8 }).map((_, k) => (
              <path key={k} d={`M${W * (0.06 + k * 0.11)},${H * 0.26} h${W * 0.11} l${-W * 0.015},${H * 0.06} h${-W * 0.08} z`} fill={k % 2 ? style.warm : style.bgTop} stroke={style.groundLine} strokeWidth={lw * 0.6} />
            ))}
            <rect x={W * 0.14} y={H * 0.4} width={W * 0.42} height={H * 0.22} fill={style.bgTop} stroke={style.groundLine} strokeWidth={lw} />
            {Array.from({ length: 4 }).map((_, k) => (
              <ellipse key={k} cx={W * (0.2 + k * 0.1)} cy={H * 0.58} rx={W * 0.035} ry={H * 0.018} fill={style.warm} stroke={style.groundLine} strokeWidth={lw * 0.5} />
            ))}
            <rect x={W * 0.64} y={H * 0.42} width={W * 0.2} height={groundY - H * 0.42} fill={style.bgBottom} stroke={style.groundLine} strokeWidth={lw} />
            <circle cx={W * 0.67} cy={H * 0.44} r={W * 0.015} fill={style.warm} />
          </g>
        )}
        {kind !== "space" && (
          <g>
            <rect x={-20} y={groundY} width={W + 40} height={H - groundY + 20} fill={style.ground} />
            <path d={`M-20,${groundY} H${W + 20}`} stroke={style.groundLine} strokeWidth={lw * 1.4} />
          </g>
        )}
      </svg>
      {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply", opacity: 0.6 }} />}
      {dim ? <AbsoluteFill style={{ background: "#000", opacity: dim }} /> : null}
      <Vignette strength={style.vignette} />
    </AbsoluteFill>
  );
};
