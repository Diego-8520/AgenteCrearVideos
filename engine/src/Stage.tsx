import React from "react";
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame, useFormat } from "./kit/primitives";
import type { Scene } from "./storyboard";
import type { VisualStyle } from "./styles";
import { Floor } from "./sets/walls";
import { frameShot, protegerSubtitulos, unionBox, type Box, type Framing, type Shot, type ShotType } from "./framing";
import { CaptionBandContext } from "./captions/Captions";
import { mix, Glow, LightPass, ItemNode, Location, SetBackground, Sky, Vignette, itemBox, resolveSet, type ResolvedSet, type SetKind } from "./sets";

export type ShotKey = { at: number; type: ShotType; subject?: string; angle?: Shot["angle"]; side?: Shot["side"]; change?: "corte" | "barrido" | "zoom" };
export type StageState = {
  rs: ResolvedSet | null;
  locW: number;
  framing: Framing;
  shot: ShotKey | null;
  /** Pieza del inserto de detalle (plano `detalle` cuyo sujeto es una pieza). */
  insert: { item: string; color?: string; fx?: string } | null;
  /** Opacidad del inserto (0..1): entra mezclado en barrido/zoom. */
  insertK: number;
  /** Lleva un punto de la locación a coordenadas de cuadro. */
  toFrame: (x: number, y: number) => { x: number; y: number; s: number };
};

const ITEM_MARGIN: Partial<Record<ShotType, number>> = { entero: 3, americano: 2.5, medio: 2, "primer-plano": 1.4, "sobre-hombro": 2, pov: 1.6 };
const BLEND = 12; // frames de barrido/zoom entre planos (0,4 s)

/** Planos de la escena: `shots` (cortes internos) o `shot` (uno solo). */
export const shotsOf = (scene: Scene): ShotKey[] => (scene.shots?.length ? [...scene.shots].sort((a, b) => a.at - b.at) : scene.shot ? [{ at: 0, ...scene.shot }] : []);

/** Cajas de las piezas con id de la locación (y de la escena `objects`), en px de locación. */
export const itemSubjects = (rs: ResolvedSet | null, W: number, H: number): Record<string, Box & { item: string; color?: string; fx?: string }> => {
  const out: Record<string, Box & { item: string; color?: string; fx?: string }> = {};
  if (!rs) return out;
  for (const it of rs.items) {
    const b = itemBox(it, rs, W, H);
    if (!b) continue;
    const box = { x: b.x, y: b.y, w: b.w, h: b.h, item: it.item, color: it.color, fx: it.fx };
    if (it.id) out[it.id] = box;
    if (!out[it.item]) out[it.item] = box; // también por nombre de pieza ("detalle de sillon-barbero")
  }
  return out;
};

/** Calcula el encuadre activo en este frame (con mezcla en barrido/zoom). */
export const useStage = (scene: Scene, chars: Record<string, Box>, extraItems?: Record<string, Box & { item: string }>): StageState => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const rs = resolveSet(scene.set ?? { kind: "ground" });
  const locW = (rs?.width ?? 1) * W;
  const items = { ...itemSubjects(rs, W, H), ...(extraItems ?? {}) };
  const shots = shotsOf(scene);
  const band = React.useContext(CaptionBandContext);
  const view = { W, H, locW, safeBottom: H - f.safe.bottom, safeTop: f.safe.top, capTop: band ? band[0] * H : undefined };
  const base: Framing = { scale: 1, x: -(locW - W) / 2, y: 0, horizonShift: 0 };
  const todos = unionBox(Object.values(chars));
  // cara y torso de los personajes del plano siempre por encima de los subtítulos
  const frameOf = (k: ShotKey): Framing => {
    const fr = frameOfRaw(k);
    const subj = k.subject && chars[k.subject] ? chars[k.subject] : k.type === "primer-plano" || k.type === "detalle" ? null : todos;
    return protegerSubtitulos(fr, k.type, subj, view);
  };
  const frameOfRaw = (k: ShotKey): Framing => {
    if (k.type === "conjunto" && !k.subject) return frameShot(k, unionBox(Object.values(chars)), view);
    const subj = k.subject ? chars[k.subject] ?? items[k.subject] ?? null : null;
    if (k.subject && !subj && frame === 0) console.warn(`[stage] sujeto inexistente: ${k.subject} (escena ${scene.id})`);
    // una pieza no tiene "cintura" ni "cara": los planos de persona sobre una pieza se encuadran con margen
    if (subj && k.subject && !chars[k.subject] && ITEM_MARGIN[k.type]) {
      const m = ITEM_MARGIN[k.type] ?? 2;
      const box = { x: subj.x - (subj.w * (m - 1)) / 2, y: subj.y - (subj.h * (m - 1)) / 2, w: subj.w * m, h: subj.h * m };
      return frameShot({ ...k, type: "conjunto" }, box, view);
    }
    return frameShot(k, subj, view);
  };
  const t = frame / fps;
  let idx = -1;
  shots.forEach((k, i) => { if (t >= k.at) idx = i; });
  const shot = idx >= 0 ? shots[idx] : null;
  let framing = shot ? frameOf(shot) : protegerSubtitulos(base, "general", todos, view);
  if (shot && idx > 0 && (shot.change === "barrido" || shot.change === "zoom")) {
    const d = frame - shot.at * fps;
    if (d < BLEND) {
      const prev = frameOf(shots[idx - 1]);
      const p = interpolate(d, [0, BLEND], [0, 1], { extrapolateRight: "clamp", easing: shot.change === "zoom" ? Easing.out(Easing.cubic) : Easing.inOut(Easing.cubic) });
      framing = { scale: prev.scale + (framing.scale - prev.scale) * p, x: prev.x + (framing.x - prev.x) * p, y: prev.y + (framing.y - prev.y) * p, horizonShift: framing.horizonShift };
    }
  }
  const it = shot?.type === "detalle" && shot.subject && !chars[shot.subject] ? items[shot.subject] : undefined;
  const insert = it ? { item: (it as { item: string }).item, color: (it as { color?: string }).color, fx: (it as { fx?: string }).fx } : null;
  const dIns = shot ? frame - shot.at * fps : 0;
  const insertK = insert && shot && idx > 0 && (shot.change === "barrido" || shot.change === "zoom") ? Math.min(1, Math.max(0, dIns / BLEND)) : 1;
  if (insert && insertK < 1 && idx > 0) framing = frameOf(shots[idx - 1]); // debajo, el plano anterior mientras entra el inserto
  const toFrame = (x: number, y: number) => ({ x: x * framing.scale + framing.x, y: y * framing.scale + framing.y, s: framing.scale });
  return { rs, locW, framing, shot, insert, insertK, toFrame };
};

/**
 * Escenario con planos: locación (o escenario legado) + capa media (personajes/piezas) + capa frente,
 * todo bajo el encuadre del plano activo. Parallax: fondo y frente se desplazan distinto que la capa media.
 * El inserto de `detalle` sobre una pieza la redibuja grande con su propio trazo (sin escalar la línea).
 */
export const Stage: React.FC<{
  scene: Scene; style: VisualStyle; flat: boolean; st: StageState;
  mid: React.ReactNode; foreground?: React.ReactNode;
  /** Piezas propias de la escena en capa frente (desenfoque + parallax como las de la locación). */
  front?: React.ReactNode;
}> = ({ scene, style, flat, st, mid, foreground, front }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const { rs, locW, framing: fr, insert } = st;
  const insertEl = insert ? (
      <AbsoluteFill>
        <Sky style={style} flat={flat} />
        <Glow style={style} r={0.5} />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {rs && rs.floor !== "ninguno" && (
            <g>
              <rect x={0} y={H * 0.74 - H * 0.08} width={W} height={H * 0.08} fill={style.bgBottom} opacity={0.6} />
              <Floor kind={rs.floor} style={style} W={W} H={H} horizon={H * 0.74} />
            </g>
          )}
          <ellipse cx={W / 2} cy={H * 0.745} rx={W * 0.3} ry={H * 0.02} fill="#1B2440" opacity={0.3} />
          <ItemNode name={insert.item} x={W / 2} y={H * 0.74} hPx={H * 0.4} style={{ ...style, groundLine: mix(style.groundLine, style.ink, 0.55) }} frame={frame} fx={insert.fx as never} color={insert.color} />
        </svg>
        <Vignette strength={style.vignette} />
      </AbsoluteFill>
    ) : null;
  if (insertEl && st.insertK >= 1) return insertEl;
  // parallax relativo al encuadre de referencia (centro de la locación a escala 1)
  const dx = (fr.x + (locW - W) / 2) / Math.max(0.0001, fr.scale);
  const offset = (l: "fondo" | "medio" | "frente") => ({ x: l === "fondo" ? -dx * 0.15 : l === "frente" ? dx * 0.2 : 0, y: l === "fondo" ? -fr.horizonShift * 0.3 : 0 });
  const layer: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: locW, height: H };
  return (
    <AbsoluteFill>
      {rs && <Sky style={style} flat={flat} />}
      {rs && <Glow style={style} />}
      <div style={{ ...layer, transformOrigin: "0 0", transform: `translate(${fr.x}px, ${fr.y}px) scale(${fr.scale})` }}>
        {rs ? (
          <svg width={locW} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <Location spec={rs} style={style} frame={frame} fps={fps} W={W} H={H} layers={["fondo", "medio"]} offset={offset} />
          </svg>
        ) : (
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>
            <SetBackground kind={(scene.set?.kind ?? "ground") as SetKind} style={style} flat={flat} tint={scene.set?.tint} dim={scene.set?.dim} />
          </div>
        )}
        <svg width={locW} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{mid}</svg>
        {rs && (
          <svg width={locW} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <Location spec={rs} style={style} frame={frame} fps={fps} W={W} H={H} layers={["frente"]} offset={offset} />
          </svg>
        )}
        {front && (
          <svg width={locW} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs><filter id={`fr-${scene.id}`}><feGaussianBlur stdDeviation={6} /></filter></defs>
            <g transform={`translate(${offset("frente").x} 0)`} filter={`url(#fr-${scene.id})`}>{front}</g>
          </svg>
        )}
      </div>
      {foreground && <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>{foreground}</svg>}
      {rs && scene.set?.tint && <AbsoluteFill style={{ background: scene.set.tint, mixBlendMode: "multiply", opacity: 0.6 }} />}
      {rs && scene.set?.dim ? <AbsoluteFill style={{ background: "#000", opacity: scene.set.dim }} /> : null}
      {rs && <LightPass style={style} />}
      {rs && <Vignette strength={style.vignette} />}
      {insertEl && <AbsoluteFill style={{ opacity: st.insertK }}>{insertEl}</AbsoluteFill>}
    </AbsoluteFill>
  );
};
