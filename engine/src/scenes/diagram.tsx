import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import type { VisualStyle } from "../styles";
import { clamp, displayCss, Emph, Icon, monoCss } from "./common";
import { getItem, ItemNode } from "../sets";

/**
 * Diagrama de flujo explicativo (plantilla `diagram`), versión con detalle (Diego, 2026-12-09: "me gustan pero
 * quiero que se vean de mayor calidad"): tarjetas con volumen y número de paso, subtítulo por nodo, nodo activo
 * que late, conexiones curvas con flujo animado, flecha y pulso con estela; etiqueta opcional en cada conexión.
 *
 * props: nodes [{id, label, sub?, icon?, item?, at?}] (at en s: aparece en la palabra; anclar.py acepta "word"),
 *        edges [[a, b, etiqueta?]] (por defecto en cadena), layout "column" | "row", title.
 * Todo sale de useCurrentFrame(); sin animaciones CSS.
 */
type Node = { id: string; label: string; sub?: string; icon?: string; item?: string; at?: number };

export const DiagramPro: React.FC<{ p: Record<string, any>; style: VisualStyle; frames: number; backdrop: React.ReactNode }> = ({ p, style, frames, backdrop }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame / fps;
  const nodes: Node[] = p.nodes ?? [];
  const n = Math.max(1, nodes.length);
  const edges: [string, string, string?][] = p.edges ?? nodes.slice(1).map((nd, i) => [nodes[i].id, nd.id]);
  const vertical = (p.layout ?? (f.name === "landscape" ? "row" : "column")) === "column";
  const dur = frames / fps;
  // tiempos de aparición: los dados (at) o escalonados en el primer 60 % de la escena
  const appear = nodes.map((nd, i) => nd.at ?? 0.15 + (i * dur * 0.6) / n);
  const tile = vertical ? Math.min(170, (H * 0.44) / n - 40) : Math.min(180, (W - 160) / n - 60);
  const top = H * (p.title ? 0.3 : 0.24);
  const bot = H * 0.66;
  const pos = (i: number) =>
    vertical
      ? { x: W * 0.3, y: n === 1 ? (top + bot) / 2 : top + (i * (bot - top)) / (n - 1) }
      : { x: W * 0.14 + (i * W * 0.72) / Math.max(1, n - 1), y: H * 0.42 };
  const idx = (id: string) => nodes.findIndex((x) => x.id === id);
  const active = appear.reduce((a, at, i) => (t >= at ? i : a), -1);
  const color = (i: number) => style.palette[i % Math.min(3, style.palette.length)];
  const pop = (d: number) => interpolate(d, [0, 0.18, 0.32], [0, 1.12, 1], clamp);
  const half = tile / 2 + 14;

  return (
    <>
      {backdrop}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id="dg-pulse">
            <stop offset="0" stopColor={style.palette[0]} stopOpacity={1} />
            <stop offset="0.5" stopColor={style.palette[0]} stopOpacity={0.5} />
            <stop offset="1" stopColor={style.palette[0]} stopOpacity={0} />
          </radialGradient>
        </defs>
        {edges.map(([a, b, lab], e) => {
          const ia = idx(a), ib = idx(b);
          if (ia < 0 || ib < 0) return null;
          const A = pos(ia), B = pos(ib);
          // de borde a borde de las tarjetas, con curva suave
          const [ax, ay, bx, by] = vertical ? [A.x, A.y + half, B.x, B.y - half - 10] : [A.x + half, A.y, B.x - half - 10, B.y];
          const bend = vertical ? W * 0.07 : -H * 0.04;
          const [c1x, c1y, c2x, c2y] = vertical ? [ax + bend, ay + (by - ay) * 0.35, bx + bend, ay + (by - ay) * 0.65] : [ax + (bx - ax) * 0.35, ay + bend, ax + (bx - ax) * 0.65, by + bend];
          const d = `M${ax},${ay} C${c1x},${c1y} ${c2x},${c2y} ${bx},${by}`;
          const k = interpolate(t - (appear[ib] - 0.35), [0, 0.35], [0, 1], clamp);
          if (k <= 0) return null;
          const bez = (q: number) => {
            const u = 1 - q;
            return { x: u * u * u * ax + 3 * u * u * q * c1x + 3 * u * q * q * c2x + q * q * q * bx, y: u * u * u * ay + 3 * u * u * q * c1y + 3 * u * q * q * c2y + q * q * q * by };
          };
          const end = bez(0.999), pre = bez(0.94);
          const ang = (Math.atan2(end.y - pre.y, end.x - pre.x) * 180) / Math.PI;
          const len = 2000;
          const q = ((t * 0.9 + e * 0.37) % 1);
          const mid = bez(0.5);
          return (
            <g key={e}>
              <path d={d} stroke={style.text} strokeOpacity={0.16} strokeWidth={22} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
              <path d={d} stroke={style.text} strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
              {k >= 1 && <path d={d} stroke={style.palette[0]} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="14 26" strokeDashoffset={-frame * 2.2} />}
              {k >= 1 && <polygon points="0,-18 30,0 0,18" fill={style.palette[0]} transform={`translate(${end.x} ${end.y}) rotate(${ang})`} />}
              {k >= 1 && [0, 0.05, 0.1].map((lag, j) => {
                const P = bez(Math.max(0, q - lag));
                return <circle key={j} cx={P.x} cy={P.y} r={(j === 0 ? 26 : 16 - j * 4)} fill="url(#dg-pulse)" opacity={1 - j * 0.3} />;
              })}
              {lab && k >= 1 && (
                <g transform={`translate(${mid.x + (vertical ? W * 0.16 : 0)} ${mid.y + (vertical ? 0 : -70)})`}>
                  <rect x={-lab.length * 11 - 22} y={-26} width={lab.length * 22 + 44} height={52} rx={26} fill={style.bgTop} stroke={style.palette[0]} strokeWidth={3} />
                  <text x={0} y={2} textAnchor="middle" dominantBaseline="central" style={{ ...monoCss(26, style.text) } as React.CSSProperties} fill={style.text}>{lab}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      {nodes.map((nd, i) => {
        const P0 = pos(i);
        const kk = pop(t - appear[i]);
        if (kk <= 0) return null;
        const c = color(i);
        const isAct = i === active;
        const ring = (t * 0.8) % 1;
        return (
          <div key={nd.id} style={{ position: "absolute", left: P0.x - half, top: P0.y - half, width: vertical ? W * 0.72 : half * 2, display: "flex", flexDirection: vertical ? "row" : "column", alignItems: "center", gap: vertical ? 34 : 16, transform: `scale(${kk})`, transformOrigin: `${half}px ${half}px` }}>
            <div style={{ position: "relative", width: half * 2, height: half * 2, flex: "none" }}>
              {isAct && [0, 0.5].map((o) => { const r = (ring + o) % 1; return <div key={o} style={{ position: "absolute", inset: -r * 40, borderRadius: 48 + r * 20, border: `4px solid ${c}`, opacity: (1 - r) * 0.7 }} />; })}
              <div style={{ position: "absolute", inset: 0, borderRadius: 44, background: `linear-gradient(160deg, ${c}55, ${c}1a 55%, ${style.bgTop}cc)`, border: `4px solid ${c}`, boxShadow: `0 22px 40px #0007, inset 0 3px 0 #ffffff40${isAct ? `, 0 0 50px ${c}88` : ""}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", left: 10, right: 10, top: 8, height: "38%", borderRadius: 36, background: "linear-gradient(180deg, #ffffff30, #ffffff00)" }} />
                {nd.item && getItem(nd.item) ? (
                  <svg width={tile} height={tile} style={{ overflow: "visible" }}>
                    <ItemNode name={nd.item} x={tile / 2} y={tile * 0.92} hPx={tile * 0.85} style={{ ...style, groundLine: style.ink }} frame={frame} />
                  </svg>
                ) : (
                  <Icon name={nd.icon ?? "circle"} size={tile * 0.55} color={isAct ? c : style.text} stroke={2.2} />
                )}
              </div>
              <div style={{ position: "absolute", left: -14, top: -14, width: 58, height: 58, borderRadius: 29, background: c, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px #0006", ...displayCss(30, style.bgTop) }}>{i + 1}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: vertical ? "flex-start" : "center", minWidth: 0 }}>
              <div style={{ ...displayCss(vertical ? 48 : 40, style.text), textAlign: vertical ? "left" : "center", lineHeight: 1 }}>{nd.label}</div>
              {nd.sub && <div style={{ ...monoCss(vertical ? 28 : 24, style.text), opacity: 0.72, textAlign: vertical ? "left" : "center" }}>{nd.sub}</div>}
            </div>
          </div>
        );
      })}
      {p.title && (
        <div style={{ position: "absolute", top: H * 0.13, left: f.safe.left, right: f.safe.right, ...displayCss(76, style.text), textAlign: "center" }}>
          <Emph text={p.title} accent={style.palette[0]} />
        </div>
      )}
    </>
  );
};
