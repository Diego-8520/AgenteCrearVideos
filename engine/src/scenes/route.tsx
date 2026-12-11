import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useVideoConfig } from "remotion";
import { getLength, getPointAtLength, getTangentAtLength } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import type { Scene } from "../storyboard";
import { shade, type VisualStyle } from "../styles";
import { Glow, ItemNode, Sky, Vignette } from "../sets";
import { clamp, displayCss, monoCss } from "./common";

type Station = { label: string; sub?: string; icon?: string };
type Step = { at: number; station: number };
type Focus = { at: number; station: number; mystery?: boolean; until?: number };

/**
 * ROUTE: línea de metro con estaciones y un viajero que la recorre.
 * La vía baja en zigzag (curvas S) con rieles y durmientes; cada estación es un andén ilustrado con ícono
 * propio (`icon`: texto | intencion | precios | respuesta | reserva | número por defecto) y un cartel que entra
 * deslizándose del lado contrario a la vía. El viajero (pieza, por defecto "nota-voz") va junto a la vía,
 * se inclina según la velocidad, deja estelas, frena con rebote y al llegar la estación se enciende
 * (onda, chispas, ícono que salta). La cámara sigue al viajero con un vaivén leve.
 * props: stations [{label, sub, icon}], steps [{at, station}] (−1 = antes de la primera),
 *        focus {at, station, mystery?, until?}, traveler, lit (la vía se pinta con el acento), reveal (entrada una a una).
 */
export const RouteScene: React.FC<{ scene: Scene; style: VisualStyle; frames: number; flat: boolean }> = ({ scene, style, frames, flat }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame / fps;
  const p = scene.props as { stations?: Station[]; steps?: Step[]; focus?: Focus; traveler?: string; lit?: boolean; reveal?: boolean; pull?: boolean; dive?: boolean };
  const dur = frames / fps;
  const stations = p.stations ?? [];
  const n = Math.max(1, stations.length);
  const land = f.name === "landscape";
  const il = style.illus;
  const accent = style.palette[0];
  const line = il?.line ?? style.ink;
  const base = style.text;
  const lw = style.lineWidth;

  // ── geometría: estaciones en zigzag y vía con curvas S ──
  const yTop = land ? H * 0.3 : H * 0.47, yBot = land ? H * 0.82 : H * 0.88;
  const xL = land ? W * 0.3 : W * 0.32, xR = land ? W * 0.7 : W * 0.68;
  const pos = (i: number) => ({ x: i % 2 === 0 ? xL : xR, y: n === 1 ? (yTop + yBot) / 2 : yTop + ((yBot - yTop) * i) / (n - 1) });
  const gap = n === 1 ? H * 0.1 : (yBot - yTop) / (n - 1);
  const start = { x: xL, y: yTop - gap * 0.9 };
  const segs: string[] = [];
  let prev = start;
  for (let i = 0; i < n; i++) {
    const q = pos(i);
    segs.push(`C${prev.x},${prev.y + (q.y - prev.y) * 0.62} ${q.x},${q.y - (q.y - prev.y) * 0.62} ${q.x},${q.y}`);
    prev = q;
  }
  const d = `M${start.x},${start.y} ${segs.join(" ")}`;
  const total = getLength(d);
  // longitud acumulada hasta cada estación
  const stLen: number[] = [];
  for (let i = 0; i < n; i++) stLen.push(getLength(`M${start.x},${start.y} ${segs.slice(0, i + 1).join(" ")}`));
  const lenOf = (s: number) => (s < 0 ? 0 : stLen[Math.min(s, n - 1)]);

  // ── viajero: posición a lo largo de la vía, velocidad y llegada ──
  const steps = [...(p.steps ?? [])].sort((a, b) => a.at - b.at);
  const ease = Easing.bezier(0.7, -0.15, 0.25, 1.15); // arranque con anticipación y frenado con leve rebase
  const travel = (tt: number) => {
    let from = -1, to = -1, k = 1, at = -99;
    for (const s of steps) if (tt >= s.at) { if (s.at <= 0) { from = to = s.station; at = -99; } else { from = to; to = s.station; at = s.at; } }
    const dur = 0.75;
    k = interpolate(tt, [at, at + dur], [0, 1], { ...clamp, easing: ease });
    return { len: lenOf(from) + (lenOf(to) - lenOf(from)) * k, to, from, at, k, dur };
  };
  const tr = travel(t);
  const len = Math.max(0, Math.min(total, tr.len));
  const lenPrev = Math.max(0, Math.min(total, travel(t - 1 / fps).len));
  const speed = Math.min(1, Math.abs(len - lenPrev) / (H * 0.02));
  const pt = getPointAtLength(d, len) ?? start;
  const tan = getTangentAtLength(d, Math.min(total - 0.01, Math.max(0.01, len))) ?? { x: 0, y: 1 };
  const side = Math.max(-1, Math.min(1, (pt.x - W / 2) / (xR - W / 2))); // −1 izquierda … 1 derecha
  const off = side * W * 0.09;
  const arrive = tr.at > -99 ? (t - (tr.at + tr.dur)) * fps : -1;
  const landBounce = arrive >= 0 && arrive < 18 ? Math.sin((arrive / 18) * Math.PI * 2) * Math.exp(-arrive / 8) : 0;
  const lean = (tan.x * (len >= lenPrev ? 1 : -1)) * speed * 18;

  // ── cámara: sigue al viajero (más cerca al moverse) con vaivén de ruido ──
  const fo = p.focus;
  const fk = fo ? interpolate(t, [fo.at, fo.at + 0.5], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) * (fo.until !== undefined ? interpolate(t, [fo.until, fo.until + 0.4], [1, 0], clamp) : 1) : 0;
  const intro = p.reveal ? interpolate(t, [0, 0.9], [0, 1], { ...clamp, easing: Easing.bezier(0.33, 1, 0.68, 1) }) : 1;
  // Regla de foco (Diego 2026-12-10): lo que capta la atención no se va a los bordes ni se aleja del texto.
  // Con pasos, la cámara sigue a la estación activa y la deja bajo los subtítulos (~0,5 H), centrando estación + cartel;
  // sin pasos (presentación de la línea) muestra la línea entera, compacta.
  const followK = steps.length > 0 ? intro : 0;
  const midY = (start.y + yBot) / 2;
  const fpos = fo ? pos(fo.station) : pt;
  const ox = W / 2, oy = midY; // encuadre general
  const fx = pt.x - side * W * 0.16, fy = pt.y; // grupo viajero + estación + cartel, centrado
  const fcx = fo ? (fo.station % 2 === 0 ? fpos.x + W * 0.16 : fpos.x - W * 0.16) : W / 2;
  const zoom = (0.88 + (1.0 - 0.88) * followK) * (1 + 0.03 * speed) + 0.1 * fk;
  const tx = (ox + (fx - ox) * followK) * (1 - fk) + fcx * fk;
  const ty = (oy + (fy - oy) * followK) * (1 - fk) + fpos.y * fk;
  const anchorY = H * (0.6 - 0.04 * Math.max(followK, fk));
  const sway = noise2D("ruta", t * 0.35, 0) * 0.8;
  // pull: la escena empieza metida en la estación donde está el viajero y se aleja (viene de la escena de detalle)
  // dive: al final la cámara se zambulle en la estación alcanzada (la escena siguiente entra con "match")
  const pullK = p.pull ? 1 - interpolate(t, [0, 0.5], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) }) : 0;
  const diveK = p.dive ? interpolate(t, [dur - 0.4, dur], [0, 1], { ...clamp, easing: Easing.bezier(0.64, 0, 0.78, 0) }) : 0;
  const hot = tr.to >= 0 ? pos(Math.min(tr.to, n - 1)) : pt;
  const mk = Math.max(pullK, diveK);
  const zoomF = zoom * (1 + 1.8 * pullK + 4 * diveK);
  const txF = tx + (hot.x - tx) * mk, tyF = ty + (hot.y - ty) * mk;
  const camera = `translate(${W / 2} ${anchorY}) rotate(${sway}) scale(${zoomF}) translate(${-txF} ${-tyF})`;
  const toScreen = (q: { x: number; y: number }) => {
    const a = (sway * Math.PI) / 180;
    const x = (q.x - txF) * zoomF, y = (q.y - tyF) * zoomF;
    return { x: W / 2 + x * Math.cos(a) - y * Math.sin(a), y: anchorY + x * Math.sin(a) + y * Math.cos(a) };
  };

  // aparición de cada estación (reveal) y llegada
  const appear = (i: number) => (p.reveal ? spring({ frame: frame - 6 - i * 6, fps, config: { damping: 12, stiffness: 160 } }) : 1);
  /** Segundo en que el viajero llega (o pasa) por la estación i; −99 si ya estaba al empezar; null si no llega. */
  const reachedAt = (i: number): number | null => {
    for (const s of steps) {
      if (s.station < i) continue;
      if (s.at <= 0) return -99;
      return s.at + (s.station === i ? 0.75 : 0.35);
    }
    return null;
  };
  const tunnel = il ? shade(il.haze, -0.35) : style.bgBottom;
  return (
    <AbsoluteFill>
      <Sky style={style} flat={flat} />
      <Glow style={style} y={0.62} r={0.75} />
      <AbsoluteFill style={{ maskImage: "linear-gradient(to bottom, transparent 0%, transparent 27%, black 37%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, transparent 27%, black 37%)" }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {/* estelas de velocidad (fondo, paralaje) */}
        {Array.from({ length: 14 }).map((_, i) => {
          const sx = ((i * 0.6180339) % 1) * W;
          const sp = 0.4 + ((i * 0.37) % 1);
          const y = ((((t * sp * 1.4 + i * 0.13) % 1) + 1) % 1) * H * 1.3 - H * 0.15;
          return <path key={i} d={`M${sx},${H - y} v${-H * 0.12 * sp}`} stroke={il?.haze ?? base} strokeWidth={lw * 0.5} strokeLinecap="round" opacity={0.08 + 0.35 * speed * sp} />;
        })}
        <g transform={camera}>
          {/* túnel/lecho de la vía */}
          <path d={d} fill="none" stroke={tunnel} strokeWidth={W * 0.085} strokeLinecap="round" opacity={0.55} />
          {/* durmientes */}
          <path d={d} fill="none" stroke={shade(tunnel, 0.35)} strokeWidth={W * 0.06} strokeDasharray={`${lw * 0.9} ${lw * 2.6}`} opacity={0.9} />
          {/* rieles */}
          <path d={d} fill="none" stroke={line} strokeWidth={lw * 3.4} strokeLinecap="round" />
          <path d={d} fill="none" stroke={shade(base, -0.35)} strokeWidth={lw * 1.6} strokeLinecap="round" opacity={0.55} />
          {/* tramo recorrido: se enciende con el acento (con halo) */}
          {p.lit !== false && len > 0 && (
            <g>
              <path d={d} fill="none" stroke={accent} strokeWidth={lw * 5} strokeLinecap="round" strokeDasharray={`${len} ${total + 10}`} opacity={0.22} />
              <path d={d} fill="none" stroke={accent} strokeWidth={lw * 1.9} strokeLinecap="round" strokeDasharray={`${len} ${total + 10}`} />
              {/* pulso que corre por el tramo encendido */}
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={lw * 1.2} strokeLinecap="round" strokeDasharray={`${H * 0.03} ${total + 10}`} strokeDashoffset={-((t * H * 0.5) % Math.max(1, len))} opacity={0.6} />
            </g>
          )}
          {/* estaciones */}
          {stations.map((s, i) => {
            const q = pos(i);
            const ra = reachedAt(i);
            const since = ra === null ? -1 : (t - ra) * fps;
            const reached = ra !== null && since >= 0;
            const pop = reached ? 1 + 0.35 * spring({ frame: since, fps, config: { damping: 7, stiffness: 220 } }) - 0.35 * spring({ frame: since - 6, fps, config: { damping: 14 } }) : 1;
            const dim = fo && fk > 0 && fo.station !== i ? 1 - 0.7 * fk : 1;
            const R = W * 0.052 * appear(i) * pop;
            return (
              <g key={i} opacity={dim}>
                {/* andén: plataforma bajo la estación */}
                <ellipse cx={q.x + R * 0.12} cy={q.y + R * 0.95} rx={R * 1.25} ry={R * 0.3} fill={il?.shadow ?? "#000"} opacity={0.5} />
                {reached && since < 24 && [0, 7].map((dl) => {
                  const u = Math.max(0, Math.min(1, (since - dl) / 18));
                  return u > 0 && u < 1 ? <circle key={dl} cx={q.x} cy={q.y} r={R * (1 + u * 1.8)} fill="none" stroke={accent} strokeWidth={lw * (1 - u) * 1.2} opacity={1 - u} /> : null;
                })}
                {reached && since < 20 && Array.from({ length: 8 }).map((_, k) => {
                  const a = (k / 8) * Math.PI * 2 + 0.3;
                  const u = since / 20;
                  return <circle key={k} cx={q.x + Math.cos(a) * R * (1.2 + u * 1.4)} cy={q.y + Math.sin(a) * R * (1.2 + u * 1.4)} r={lw * 0.5 * (1 - u)} fill={k % 2 ? accent : il?.light ?? accent} />;
                })}
                <circle cx={q.x} cy={q.y} r={R * 1.18} fill={line} />
                <circle cx={q.x} cy={q.y} r={R} fill={reached ? accent : shade(tunnel, 0.15)} stroke={reached ? shade(accent, 0.4) : shade(base, -0.3)} strokeWidth={lw * 0.6} />
                <path d={`M${q.x - R * 0.7},${q.y - R * 0.45} A${R * 0.8},${R * 0.8} 0 0 1 ${q.x - R * 0.1},${q.y - R * 0.82}`} fill="none" stroke="#FFFFFF" strokeWidth={lw * 0.5} strokeLinecap="round" opacity={reached ? 0.7 : 0.25} />
                <StationIcon name={s.icon} i={i} cx={q.x} cy={q.y} r={R * 0.62} color={reached ? line : base} accent={reached ? shade(accent, -0.45) : base} lw={lw} />
              </g>
            );
          })}
          {fo?.mystery && fk > 0 && (() => {
            const q = pos(fo.station);
            const blink = 0.55 + 0.45 * Math.abs(Math.sin(t * 5));
            return <text x={q.x} y={q.y - W * 0.08} textAnchor="middle" fontSize={W * 0.1} fontFamily="Archivo" fontWeight={800} fill={accent} stroke={line} strokeWidth={lw * 0.6} paintOrder="stroke" opacity={fk * blink}>?</text>;
          })()}
          {/* estelas del viajero */}
          {speed > 0.05 && [1, 2, 3].map((k) => {
            const b = getPointAtLength(d, Math.max(0, len - k * H * 0.03 * (len >= lenPrev ? 1 : -1))) ?? pt;
            return <circle key={k} cx={b.x + off * (1 - k * 0.15)} cy={b.y - H * 0.035} r={H * 0.018 * (1 - k * 0.22)} fill={accent} opacity={speed * (0.45 - k * 0.12)} />;
          })}
          <g transform={`rotate(${lean} ${pt.x + off} ${pt.y}) translate(${pt.x + off} ${pt.y + H * 0.035}) scale(${1 + landBounce * 0.08} ${1 - landBounce * 0.1}) translate(${-(pt.x + off)} ${-(pt.y + H * 0.035)})`}>
            <ItemNode name={p.traveler ?? "nota-voz"} x={pt.x + off} y={pt.y + H * 0.035} hPx={H * 0.075} style={style} frame={frame} />
          </g>
        </g>
      </svg>
      {/* carteles (tipografía de marca): entran deslizándose desde el lado contrario a la vía */}
      {stations.map((s, i) => {
        const q = pos(i);
        const sc = toScreen(q);
        const left = i % 2 === 1; // estación a la derecha → cartel a la izquierda
        const ra = reachedAt(i);
        const reached = ra !== null && t >= ra;
        const isNext = tr.to + 1 === i || tr.to === i;
        const dim = fo && fk > 0 && fo.station !== i ? 1 - 0.75 * fk : 1;
        const ap = appear(i);
        const slide = (1 - ap) * W * 0.25 * (left ? -1 : 1);
        const hl = reached && ra !== null ? spring({ frame: (t - ra) * fps, fps, config: { damping: 12 } }) : 0;
        const gapX = W * 0.06 * zoomF;
        return (
          <div key={i} style={{
            position: "absolute", top: sc.y - 58 * zoomF, opacity: ap * dim * (reached || isNext ? 1 : 0.6) * (1 - mk),
            ...(left ? { right: W - sc.x + gapX } : { left: sc.x + gapX }),
            transform: `translateX(${slide}px) scale(${(0.92 + 0.08 * hl) * Math.min(1, zoom)})`, transformOrigin: left ? "right center" : "left center",
            padding: "10px 22px 12px", borderRadius: 18, background: reached ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0.18)",
            border: `3px solid ${reached ? accent : "rgba(255,255,255,0.12)"}`, textAlign: left ? "right" : "left", maxWidth: W * 0.6,
          }}>
            <div style={{ ...monoCss(26, reached ? accent : style.text), opacity: 0.9 }}>Parada {i + 1}</div>
            <div style={{ ...displayCss(48, style.text), whiteSpace: "nowrap" }}>{s.label}</div>
            {s.sub && <div style={{ ...monoCss(22, style.text), opacity: 0.6 }}>{s.sub}</div>}
          </div>
        );
      })}
      </AbsoluteFill>
      <Vignette strength={style.vignette} />
    </AbsoluteFill>
  );
};

/** Íconos de estación dibujados (sin fuentes de íconos): uno por tipo de paso. */
export const StationIcon: React.FC<{ name?: string; i: number; cx: number; cy: number; r: number; color: string; accent: string; lw: number }> = ({ name, i, cx, cy, r, color, accent, lw }) => {
  const st = { fill: "none", stroke: color, strokeWidth: lw * 0.55, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "texto": // globo con renglones
      return (
        <g>
          <path d={`M${cx - r},${cy - r * 0.7} h${r * 2} v${r * 1.15} h${-r * 1.2} l${-r * 0.45},${r * 0.45} v${-r * 0.45} h${-r * 0.35} Z`} {...st} />
          <path d={`M${cx - r * 0.65},${cy - r * 0.32} h${r * 1.3} M${cx - r * 0.65},${cy + r * 0.05} h${r * 0.85}`} {...st} stroke={accent} />
        </g>
      );
    case "intencion": // diana
      return (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.95} {...st} />
          <circle cx={cx} cy={cy} r={r * 0.55} {...st} />
          <circle cx={cx} cy={cy} r={r * 0.18} fill={accent} />
          <path d={`M${cx + r * 0.2},${cy - r * 0.2} L${cx + r * 1.05},${cy - r * 1.05}`} {...st} />
        </g>
      );
    case "precios": // carpeta con signo de precio
      return (
        <g>
          <path d={`M${cx - r},${cy - r * 0.55} h${r * 0.7} l${r * 0.2},${r * 0.25} h${r * 1.1} v${r * 1.15} h${-r * 2} Z`} {...st} />
          <text x={cx} y={cy + r * 0.48} textAnchor="middle" fontSize={r * 1.05} fontWeight={800} fontFamily="Archivo" fill={accent}>$</text>
        </g>
      );
    case "respuesta": // avión de papel
      return (
        <g>
          <path d={`M${cx - r},${cy} L${cx + r},${cy - r * 0.8} L${cx + r * 0.35},${cy + r * 0.9} L${cx - r * 0.1},${cy + r * 0.2} Z`} {...st} />
          <path d={`M${cx - r * 0.1},${cy + r * 0.2} L${cx + r},${cy - r * 0.8}`} {...st} stroke={accent} />
        </g>
      );
    case "reserva": // calendario con check
      return (
        <g>
          <rect x={cx - r * 0.9} y={cy - r * 0.7} width={r * 1.8} height={r * 1.6} rx={r * 0.2} {...st} />
          <path d={`M${cx - r * 0.9},${cy - r * 0.25} h${r * 1.8} M${cx - r * 0.45},${cy - r * 0.95} v${r * 0.45} M${cx + r * 0.45},${cy - r * 0.95} v${r * 0.45}`} {...st} />
          <path d={`M${cx - r * 0.42},${cy + r * 0.35} l${r * 0.3},${r * 0.28} l${r * 0.55},${r * 0.55 - r}`} {...st} stroke={accent} />
        </g>
      );
    default:
      return <text x={cx} y={cy + r * 0.4} textAnchor="middle" fontSize={r * 1.2} fontFamily="JetBrains Mono" fontWeight={700} fill={color}>{i + 1}</text>;
  }
};
