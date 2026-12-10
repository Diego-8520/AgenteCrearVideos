import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { useCurrentFrame, useFormat } from "./kit/primitives";
import type { Scene } from "./storyboard";
import { shade, type VisualStyle } from "./styles";
import { StationIcon } from "./scenes/route";
import { monoCss } from "./scenes/common";

type Journey = { station: number; at?: number };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Mini mapa del recorrido: une las escenas de detalle con la plantilla `route`.
 * Cada escena marca dónde va el viaje con `props.journey: {station, word|at}`; el mapa aparece en la
 * primera escena con `journey`, desaparece en las escenas `route` (ahí manda el mapa grande) y tras la última.
 * Las estaciones (rótulo e ícono) salen de la primera escena `route` del video.
 */
export const RouteHud: React.FC<{ scenes: Scene[]; style: VisualStyle }> = ({ scenes, style }) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const f = useFormat();
  const t = frame / fps;
  const route = scenes.find((s) => s.template === "route");
  const marks = scenes.flatMap((s) => {
    const j = (s.props as { journey?: Journey }).journey;
    return j ? [{ t: s.start + (j.at ?? 0), station: j.station, sc: s }] : [];
  });
  if (!route || marks.length === 0 || f.name === "landscape") return null;
  const stations = (route.props as { stations?: { label: string; icon?: string }[] }).stations ?? [];
  const n = stations.length;
  const t0 = marks[0].sc.start, t1 = marks[marks.length - 1].sc.end;
  if (t < t0 - 0.1 || t > t1 + 0.5) return null;
  const inRoute = scenes.find((s) => t >= s.start && t < s.end)?.template === "route";
  const vis = interpolate(t, [t0, t0 + 0.35, t1 - 0.2, t1 + 0.2], [0, 1, 1, 0], clamp) * (inRoute ? 0 : 1);
  if (vis <= 0.01) return null;
  let cur = -1, since = 99;
  for (const m of marks) if (t >= m.t) { if (m.station !== cur) since = t - m.t; cur = m.station; }
  const il = style.illus;
  const accent = style.palette[0];
  const line = il?.line ?? style.ink;
  const base = style.text;
  const lw = style.lineWidth * 0.55;
  // franja horizontal justo debajo de los subtítulos: el viaje se lee junto al texto, nunca en un borde
  const xa = W * 0.3, xb = W * 0.7, y0 = H * 0.305;
  const pos = (i: number) => ({ x: xa + ((xb - xa) * i) / Math.max(1, n - 1), y: y0 });
  const R = W * 0.026;
  const d = stations.map((_, i) => { const q = pos(i); return `${i ? "L" : "M"}${q.x},${q.y}`; }).join(" ");
  const litD = stations.slice(0, Math.max(0, cur) + 1).map((_, i) => { const q = pos(i); return `${i ? "L" : "M"}${q.x},${q.y}`; }).join(" ");
  const pop = spring({ frame: since * fps, fps, config: { damping: 9, stiffness: 200 } });
  const slide = (1 - vis) * -H * 0.02;
  const q = cur >= 0 ? pos(cur) : pos(0);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: vis }}>
      <g transform={`translate(0 ${slide})`}>
        <rect x={xa - R * 2} y={y0 - R * 1.7} width={xb - xa + R * 6.2} height={R * 3.4} rx={R * 1.7} fill={shade(il?.shadow ?? "#000000", -0.2)} opacity={0.6} />
        <path d={d} fill="none" stroke={line} strokeWidth={lw * 3} strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} fill="none" stroke={shade(base, -0.4)} strokeWidth={lw * 1.2} strokeLinejoin="round" opacity={0.6} />
        {cur > 0 && <path d={litD} fill="none" stroke={accent} strokeWidth={lw * 1.6} strokeLinejoin="round" strokeLinecap="round" />}
        {stations.map((s, i) => {
          const p = pos(i);
          const on = i <= cur;
          const k = i === cur ? 1 + 0.35 * (1 - pop) : 1;
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={R * 1.2 * k} fill={line} />
              <circle cx={p.x} cy={p.y} r={R * k} fill={on ? accent : shade(base, -0.65)} />
              <StationIcon name={s.icon} i={i} cx={p.x} cy={p.y} r={R * 0.6 * k} color={on ? line : base} accent={on ? shade(accent, -0.45) : base} lw={lw * 0.8} />
            </g>
          );
        })}
        {cur >= 0 && (
          <g>
            {since < 0.6 && <circle cx={q.x} cy={q.y} r={R * (1.3 + since * 3)} fill="none" stroke={accent} strokeWidth={lw * (1 - since / 0.6) * 1.5} opacity={1 - since / 0.6} />}
            {/* "Audio" en miniatura junto a su parada */}
            <g transform={`translate(${q.x} ${q.y - R * 2.05 + Math.sin(t * 5) * R * 0.15})`}>
              <rect x={-R * 1.1} y={-R * 0.75} width={R * 2.2} height={R * 1.5} rx={R * 0.75} fill={accent} stroke={line} strokeWidth={lw * 0.8} />
              <circle cx={-R * 0.32} cy={-R * 0.12} r={R * 0.26} fill="#FFFFFF" /><circle cx={R * 0.32} cy={-R * 0.12} r={R * 0.26} fill="#FFFFFF" />
              <circle cx={-R * 0.28} cy={-R * 0.1} r={R * 0.13} fill={line} /><circle cx={R * 0.36} cy={-R * 0.1} r={R * 0.13} fill={line} />
            </g>
          </g>
        )}
        <text x={xb + R * 2.6} y={y0 + R * 0.4} textAnchor="middle" style={{ ...monoCss(20, accent) }} fill={accent}>{cur >= 0 ? `${cur + 1}/${n}` : ""}</text>
      </g>
    </svg>
  );
};
