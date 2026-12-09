import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import type { VisualStyle } from "../styles";
import { useGsap } from "../anim/gsap";
import { SurfaceContext } from "./common";
export { SurfaceContext };

/**
 * Superficies físicas para escenas de texto (kinetic, stat, chart, title-card…): el texto vive escrito
 * sobre un material real (pizarra, cuaderno, papel kraft, tiquete) apoyado en una mesa en perspectiva,
 * con sombra y un objeto en primer plano. Sustituye al fondo degradado (Backdrop) cuando la escena trae
 * `props.surface`. Colores = color local del material (no de la marca); el acento de marca solo marca énfasis.
 */
export type SurfaceKind = "pizarra" | "cuaderno" | "kraft" | "tiquete" | "espejo" | "agenda";
export const SURFACE_KINDS: SurfaceKind[] = ["pizarra", "cuaderno", "kraft", "tiquete", "espejo", "agenda"];

type Mat = { sheet: string; ink: string; light: boolean; table: string; tableLine: string };
const MAT: Record<SurfaceKind, Mat> = {
  pizarra: { sheet: "#24362d", ink: "#efede4", light: false, table: "#d9d2c3", tableLine: "#b9b09c" },
  cuaderno: { sheet: "#f5f2e9", ink: "#1f2a44", light: true, table: "#6b4a33", tableLine: "#4f3524" },
  kraft: { sheet: "#c9a27a", ink: "#2a1e14", light: true, table: "#3e4a52", tableLine: "#2c363d" },
  tiquete: { sheet: "#fbfaf6", ink: "#1c1c1a", light: true, table: "#7a2e2a", tableLine: "#5a1f1c" },
  // espejo de barbería escrito con marcador blanco, colgado sobre pared de azulejo (oficios de peluquería/barbería)
  espejo: { sheet: "#5d7b88", ink: "#f6f8f9", light: false, table: "#e7e3da", tableLine: "#c9c3b6" },
  // agenda de citas de papel sobre el mostrador de madera
  agenda: { sheet: "#fbf6e9", ink: "#2a2420", light: true, table: "#7b5236", tableLine: "#5e3d27" },
};

export const surfaceInfo = (kind: SurfaceKind, style: VisualStyle) => ({ kind, light: MAT[kind].light, ink: MAT[kind].ink, accent: style.palette[0] });

export const isSurface = (v: unknown): v is SurfaceKind => typeof v === "string" && (SURFACE_KINDS as string[]).includes(v);

/** Estilo de la escena sobre la superficie: tinta del material y acento legible (en claros, el acento va como resaltador). */
export const surfaceStyle = (style: VisualStyle, kind: SurfaceKind): VisualStyle => {
  const m = MAT[kind];
  const accent = style.palette[0];
  return { ...style, text: m.ink, ink: m.ink, palette: m.light ? [m.ink, accent, m.ink + "99", m.ink + "66"] : [accent, m.ink, m.ink + "aa", m.ink + "66"] };
};

/** Plano inclinado común a la hoja y al texto (perspectiva leve: la hoja está sobre la mesa).
 *  GSAP: la hoja cae sobre la mesa desde arriba, gira y se asienta con un rebote corto. */
export const useSheetTransform = () => {
  const v = useGsap(() => ({ h: { y: -320, r: -7, sc: 1.1 } }), (tl, v) => {
    tl.to(v.h, { y: 0, r: -1.4, sc: 0.92, duration: 0.6, ease: "back.out(1.4)" });
  });
  return `perspective(2200px) rotateX(9deg) translateY(${v.h.y}px) rotateZ(${v.h.r}deg) scale(${v.h.sc})`;
};

export const SurfaceSheet: React.FC<{ kind: SurfaceKind; style: VisualStyle }> = ({ kind, style }) => {
  const { width: W, height: H } = useVideoConfig();
  const m = MAT[kind];
  const accent = style.palette[0];
  const narrow = kind === "tiquete";
  const sx = narrow ? W * 0.12 : W * 0.04;
  const sw = W - sx * 2;
  const sy = H * 0.12;
  const sh = H * 0.62;
  // mesa: tablones en perspectiva hacia un punto de fuga arriba
  const vx = W / 2;
  const vy = -H * 0.6;
  const sheetT = useSheetTransform();
  // GSAP: el objeto del primer plano entra deslizando desde fuera de cuadro, después de la hoja
  const o = useGsap(() => ({ fg: { x: W * 0.5, r: 14 } }), (tl, v) => {
    tl.to(v.fg, { x: 0, r: 0, duration: 0.7, ease: "power3.out" }, 0.3);
  }, [W]);
  const rays = Array.from({ length: 13 }, (_, k) => -W * 0.6 + (k * W * 2.2) / 12);
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id={`mesa-${kind}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity={0.35} />
            <stop offset="0.5" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.25} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill={m.table} />
        {rays.map((xb, k) => (
          <line key={k} x1={vx + (xb - vx) * ((0 - vy) / (H - vy))} y1={0} x2={xb} y2={H} stroke={m.tableLine} strokeWidth={4} opacity={0.7} />
        ))}
        <rect width={W} height={H} fill={`url(#mesa-${kind})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, transform: sheetT, transformOrigin: "50% 45%" }}>
        {/* sombra proyectada de la hoja sobre la mesa */}
        <div style={{ position: "absolute", left: sx + 18, top: sy + 30, width: sw, height: sh, background: "#000", opacity: 0.32, borderRadius: kind === "pizarra" ? 16 : 4, filter: "blur(14px)" }} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {kind === "pizarra" && (
            <g>
              <rect x={sx - 22} y={sy - 22} width={sw + 44} height={sh + 44} rx={14} fill="#8a6446" stroke="#5c4030" strokeWidth={6} />
              <rect x={sx} y={sy} width={sw} height={sh} fill={m.sheet} />
              {[0.2, 0.55, 0.8].map((q, k) => <ellipse key={k} cx={sx + sw * q} cy={sy + sh * (0.3 + k * 0.2)} rx={sw * 0.28} ry={sh * 0.07} fill="#fff" opacity={0.05} />)}
              <rect x={sx + sw * 0.08} y={sy + sh + 4} width={sw * 0.84} height={14} fill="#6e4f37" />
            </g>
          )}
          {kind === "cuaderno" && (
            <g>
              <rect x={sx} y={sy} width={sw} height={sh} fill={m.sheet} />
              {Array.from({ length: Math.floor(sh / 44) }, (_, k) => <line key={`h${k}`} x1={sx} x2={sx + sw} y1={sy + 60 + k * 44} y2={sy + 60 + k * 44} stroke="#8fb0d6" strokeWidth={2} opacity={0.55} />)}
              <line x1={sx + sw * 0.11} x2={sx + sw * 0.11} y1={sy} y2={sy + sh} stroke="#d9534f" strokeWidth={3} opacity={0.7} />
              {Array.from({ length: 9 }, (_, k) => <circle key={`a${k}`} cx={sx - 4} cy={sy + 40 + (k * (sh - 80)) / 8} r={11} fill={m.table} stroke="#00000033" strokeWidth={2} />)}
            </g>
          )}
          {kind === "kraft" && (
            <g>
              <path d={`M${sx},${sy} H${sx + sw} V${sy + sh} H${sx} Z`} fill={m.sheet} />
              {Array.from({ length: 60 }, (_, k) => <line key={k} x1={sx + ((k * 97) % sw)} y1={sy + ((k * 53) % sh)} x2={sx + ((k * 97) % sw) + 14} y2={sy + ((k * 53) % sh) + 3} stroke="#7d5a3a" strokeWidth={2} opacity={0.35} />)}
              <path d={`M${sx},${sy + sh * 0.5} H${sx + sw}`} stroke="#00000022" strokeWidth={6} />
            </g>
          )}
          {kind === "espejo" && (
            <g>
              <rect x={sx - 30} y={sy - 30} width={sw + 60} height={sh + 60} rx={40} fill="#8a5a3b" stroke="#5b3a25" strokeWidth={8} />
              <rect x={sx - 12} y={sy - 12} width={sw + 24} height={sh + 24} rx={30} fill="#b07a4f" />
              <rect x={sx} y={sy} width={sw} height={sh} rx={22} fill={m.sheet} />
              <path d={`M${sx + sw * 0.05},${sy + sh} L${sx + sw * 0.4},${sy} H${sx + sw * 0.52} L${sx + sw * 0.17},${sy + sh} Z`} fill="#fff" opacity={0.08} />
              <path d={`M${sx + sw * 0.6},${sy + sh} L${sx + sw * 0.92},${sy} H${sx + sw * 0.96} L${sx + sw * 0.64},${sy + sh} Z`} fill="#fff" opacity={0.06} />
              {/* reflejo de la barbería: lámpara y silla al fondo del espejo */}
              <ellipse cx={sx + sw * 0.8} cy={sy + sh * 0.1} rx={sw * 0.08} ry={sh * 0.03} fill="#ffe3a3" opacity={0.35} />
              <rect x={sx + sw * 0.72} y={sy + sh * 0.78} width={sw * 0.16} height={sh * 0.1} rx={12} fill="#b3342e" opacity={0.35} />
              {/* repisa del espejo con frascos */}
              <rect x={sx - 40} y={sy + sh + 30} width={sw + 80} height={22} rx={6} fill="#b07a4f" stroke="#5b3a25" strokeWidth={4} />
              {[0.1, 0.18, 0.78, 0.86].map((q, k) => <rect key={k} x={sx + sw * q} y={sy + sh - 40} width={34} height={70} rx={10} fill={["#2c5aa8", "#4e8b4a", "#b97c45", "#7d858f"][k]} stroke="#00000044" strokeWidth={3} />)}
            </g>
          )}
          {kind === "agenda" && (
            <g>
              <rect x={sx} y={sy} width={sw} height={sh} rx={8} fill={m.sheet} />
              <rect x={sx} y={sy} width={sw} height={70} rx={8} fill="#2f3a4a" />
              {Array.from({ length: Math.floor((sh - 90) / 60) }, (_, k) => (
                <g key={k}>
                  <line x1={sx} x2={sx + sw} y1={sy + 90 + k * 60} y2={sy + 90 + k * 60} stroke="#c9bfa8" strokeWidth={2} />
                  <text x={sx + 18} y={sy + 125 + k * 60} fontFamily="monospace" fontSize={22} fill="#a39a88">{`${8 + k}:00`}</text>
                </g>
              ))}
              <line x1={sx + 100} x2={sx + 100} y1={sy + 70} y2={sy + sh} stroke="#d9534f" strokeWidth={3} opacity={0.6} />
              {Array.from({ length: 11 }, (_, k) => <rect key={`e${k}`} x={sx + 30 + (k * (sw - 60)) / 10 - 8} y={sy - 22} width={16} height={44} rx={8} fill="#9aa1aa" stroke="#555" strokeWidth={2} />)}
            </g>
          )}
          {kind === "tiquete" && (
            <g>
              <path d={`M${sx},${sy} H${sx + sw} V${sy + sh} ${Array.from({ length: 16 }, (_, k) => `L${sx + sw - ((k + 0.5) * sw) / 16},${sy + sh + (k % 2 ? 0 : 18)}`).join(" ")} L${sx},${sy + sh} Z`} fill={m.sheet} />
              {Array.from({ length: 3 }, (_, k) => <line key={k} x1={sx + 30} x2={sx + sw - 30} y1={sy + 60 + k * 10} y2={sy + 60 + k * 10} stroke={m.ink} strokeDasharray="8 8" strokeWidth={2} opacity={0.4} />)}
            </g>
          )}
        </svg>
      </div>
      {/* objeto en primer plano, fuera del plano de la hoja: da la capa más cercana */}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", transform: `translateX(${o.fg.x}px) rotate(${o.fg.r}deg)` }}>
        {kind === "pizarra" && <g transform={`translate(${W * 0.7} ${H * 0.86}) rotate(-12)`}><rect x={0} y={0} width={W * 0.16} height={34} rx={8} fill="#f4f1e8" stroke="#00000040" strokeWidth={3} /><rect x={W * 0.11} y={0} width={W * 0.05} height={34} rx={8} fill={accent} /></g>}
        {kind === "cuaderno" && <g transform={`translate(${W * 0.58} ${H * 0.87}) rotate(-24)`}><rect x={0} y={0} width={W * 0.36} height={30} rx={6} fill="#e8b33a" stroke="#00000055" strokeWidth={3} /><path d={`M${W * 0.36},0 l40,15 l-40,15 Z`} fill="#e9d3a8" stroke="#00000055" strokeWidth={3} /><path d={`M${W * 0.36 + 28},10 l12,5 l-12,5 Z`} fill="#222" /></g>}
        {kind === "kraft" && <g transform={`translate(${W * 0.08} ${H * 0.82}) rotate(10)`}><ellipse cx={90} cy={50} rx={110} ry={58} fill="#d79a4a" stroke="#00000055" strokeWidth={4} /><path d="M-10,50 Q90,-10 190,50" stroke="#a5682c" strokeWidth={6} fill="none" /></g>}
        {kind === "espejo" && <g transform={`translate(${W * 0.62} ${H * 0.84}) rotate(-18)`}><circle cx={0} cy={0} r={34} fill="none" stroke="#c9cfd6" strokeWidth={12} /><circle cx={0} cy={80} r={34} fill="none" stroke="#c9cfd6" strokeWidth={12} /><path d="M20,20 L230,-30 M20,60 L230,40" stroke="#dfe3e8" strokeWidth={14} strokeLinecap="round" /><circle cx={30} cy={40} r={8} fill="#7d858f" /></g>}
        {kind === "agenda" && <g transform={`translate(${W * 0.66} ${H * 0.8}) rotate(12)`}><rect x={0} y={0} width={W * 0.14} height={W * 0.3} rx={30} fill="#2e3135" stroke="#00000066" strokeWidth={4} /><rect x={-6} y={-10} width={W * 0.14 + 12} height={36} rx={8} fill="#c9cfd6" /><rect x={W * 0.03} y={W * 0.08} width={W * 0.08} height={W * 0.02} rx={6} fill={accent} /></g>}
        {kind === "tiquete" && <g transform={`translate(${W * 0.72} ${H * 0.8}) rotate(8)`}><rect x={0} y={0} width={W * 0.22} height={W * 0.22} rx={20} fill="#2b2b2b" stroke="#00000066" strokeWidth={4} /><rect x={W * 0.03} y={W * 0.03} width={W * 0.16} height={W * 0.05} rx={6} fill={accent} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

