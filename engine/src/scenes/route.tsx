import React from "react";
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import type { Scene } from "../storyboard";
import type { VisualStyle } from "../styles";
import { Glow, ItemNode, Sky, Vignette } from "../sets";
import { clamp, displayCss, monoCss } from "./common";

type Station = { label: string; sub?: string };
type Step = { at: number; station: number };
type Focus = { at: number; station: number; mystery?: boolean; until?: number };

/**
 * ROUTE: línea con estaciones (metro, ruta, proceso por pasos) y un viajero que avanza.
 * props: stations [{label, sub}], steps [{at, station}] (station −1 = antes de la primera),
 *        focus {at, station, mystery?, until?} (acerca la cámara a una estación; mystery muestra "?"),
 *        traveler (pieza, por defecto "nota-voz"; viaja a la izquierda de la línea), lit (bool: la línea se pinta con el acento hasta el viajero),
 *        reveal (bool: las estaciones entran una a una; úsalo en la primera aparición).
 * Vertical: la línea baja por la izquierda y los rótulos van a la derecha (debajo de la banda de subtítulos).
 */
export const RouteScene: React.FC<{ scene: Scene; style: VisualStyle; frames: number; flat: boolean }> = ({ scene, style, flat }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame / fps;
  const p = scene.props as { stations?: Station[]; steps?: Step[]; focus?: Focus; traveler?: string; lit?: boolean; reveal?: boolean };
  const stations = p.stations ?? [];
  const n = Math.max(1, stations.length);
  const vertical = f.name !== "landscape";
  const x0 = vertical ? W * 0.3 : W * 0.12;
  const y0 = vertical ? H * 0.45 : H * 0.5;
  const y1 = vertical ? H * 0.88 : H * 0.5;
  const x1 = vertical ? x0 : W * 0.88;
  const pos = (i: number) => {
    const u = n === 1 ? 0.5 : i / (n - 1);
    return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u };
  };
  const start = vertical ? { x: x0, y: y0 - H * 0.07 } : { x: x0 - W * 0.08, y: y0 };
  const posOf = (s: number) => (s < 0 ? start : pos(s));

  // posición del viajero: interpolación suave entre pasos
  const steps = [...(p.steps ?? [])].sort((a, b) => a.at - b.at);
  let from = -1, to = -1, k = 1;
  for (const s of steps) {
    if (t >= s.at) {
      from = to;
      to = s.station;
      k = interpolate(t, [s.at, s.at + 0.6], [0, 1], { ...clamp, easing: Easing.bezier(0.76, 0, 0.24, 1) });
    }
  }
  const a = posOf(from), b = posOf(to);
  const tv = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  const progress = to < 0 ? 0 : ((from < 0 ? 0 : from) + (to - Math.max(0, from)) * k) / Math.max(1, n - 1);

  // cámara de foco
  const fo = p.focus;
  const fk = fo ? interpolate(t, [fo.at, fo.at + 0.5], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) * (fo.until !== undefined ? interpolate(t, [fo.until, fo.until + 0.4], [1, 0], clamp) : 1) : 0;
  const fp = fo ? pos(fo.station) : { x: W / 2, y: H / 2 };
  const zoom = 1 + 0.7 * fk;
  const cx = W / 2 + (W * 0.36 - fp.x) * fk;
  const cy = H * 0.62 + (H * 0.62 - fp.y) * fk;
  const camera = `translate(${cx - W / 2} ${cy - H * 0.62}) translate(${W / 2} ${H * 0.62}) scale(${zoom}) translate(${-W / 2} ${-H * 0.62})`;

  const accent = style.palette[0];
  const base = style.text;
  // reveal: las estaciones entran una a una (primera aparición de la ruta); si no, ya están puestas
  const appear = (i: number) => (p.reveal ? interpolate(frame - 4 - i * 5, [0, 10], [0, 1], clamp) : 1);
  const lineLen = Math.hypot(x1 - x0, y1 - y0);
  return (
    <AbsoluteFill>
      <Sky style={style} flat={flat} />
      <Glow style={style} y={0.6} r={0.7} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={camera}>
          <path d={`M${start.x},${start.y} L${x0},${y0} L${x1},${y1}`} stroke={base} strokeOpacity={0.25} strokeWidth={style.lineWidth * 2.2} strokeLinecap="round" fill="none" />
          {p.lit !== false && progress > 0 && (
            <path d={`M${x0},${y0} L${x0 + (x1 - x0) * progress},${y0 + (y1 - y0) * progress}`} stroke={accent} strokeWidth={style.lineWidth * 2.2} strokeLinecap="round" fill="none" />
          )}
          {stations.map((s, i) => {
            const q = pos(i);
            const reached = to >= i && (to > i || k >= 1);
            const dim = fo && fk > 0 && fo.station !== i ? 1 - 0.7 * fk : 1;
            const r = W * 0.03 * appear(i);
            return (
              <g key={i} opacity={dim}>
                <circle cx={q.x} cy={q.y} r={r} fill={reached ? accent : style.bgBottom} stroke={reached ? accent : base} strokeWidth={style.lineWidth * 0.8} />
                <text x={q.x} y={q.y + r * 0.36} textAnchor="middle" fontSize={r * 1.05} fontFamily="JetBrains Mono" fontWeight={700} fill={reached ? style.bgBottom : base}>{i + 1}</text>
              </g>
            );
          })}
          {fo?.mystery && fk > 0 && (() => {
            const q = pos(fo.station);
            const blink = 0.55 + 0.45 * Math.abs(Math.sin(t * 5));
            return <text x={q.x} y={q.y - W * 0.055} textAnchor="middle" fontSize={W * 0.09} fontFamily="Archivo" fontWeight={800} fill={accent} opacity={fk * blink}>?</text>;
          })()}
          <ItemNode name={p.traveler ?? "nota-voz"} x={tv.x - W * 0.13} y={tv.y + H * 0.03} hPx={H * 0.095} style={style} frame={frame} />
        </g>
      </svg>
      {/* rótulos (fuera del SVG para la tipografía de marca), siguen a la cámara */}
      {stations.map((s, i) => {
        const q = pos(i);
        const sx = cx - W / 2 + W / 2 + (q.x - W / 2) * zoom;
        const sy = cy - H * 0.62 + H * 0.62 + (q.y - H * 0.62) * zoom;
        const dim = fo && fk > 0 && fo.station !== i ? 1 - 0.75 * fk : 1;
        const reached = to >= i && (to > i || k >= 1);
        return (
          <div key={i} style={{ position: "absolute", left: sx + W * 0.06 * zoom, top: sy - 46, opacity: appear(i) * dim, maxWidth: W * 0.62 }}>
            <div style={{ ...monoCss(28, reached ? accent : style.text), opacity: 0.85 }}>Parada {i + 1}</div>
            <div style={{ ...displayCss(52, style.text), whiteSpace: "nowrap" }}>{s.label}</div>
            {s.sub && <div style={{ ...monoCss(24, style.text), opacity: 0.6 }}>{s.sub}</div>}
          </div>
        );
      })}
      <Vignette strength={style.vignette} />
    </AbsoluteFill>
  );
};
