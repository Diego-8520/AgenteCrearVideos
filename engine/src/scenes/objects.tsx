import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import type { Scene } from "../storyboard";
import { resolveColor, type VisualStyle } from "../styles";
import { ItemNode, itemBox, resolveSetOr, type PlacedItem, type ResolvedSet } from "../sets";
import { Stage, useStage } from "../Stage";
import { arcPath, linkPath, wifiArcs, type LinkKind } from "../links";
import type { Box } from "../framing";
import { bodyCss, clamp, Panel } from "./common";

const ptAt = (d: string, l: number) => getPointAtLength(d, l) ?? { x: 0, y: 0 };

type Link = { from: string; to: string; kind: LinkKind; flow?: "paquetes" | "pulso" | "none"; at?: number; cut?: number };
type Callout = { target: string; text: string; at?: number; side?: "izq" | "der" };

/**
 * OBJECTS: escena sin personajes para explicativos. Piezas colocadas + conexiones animadas
 * (cable, fibra, wifi, flecha, rayo, órbita) con flujo de paquetes o pulsos, cortes (`cut`) que
 * muestran fallas, y rótulos con línea guía. Usa la misma locación y los mismos planos que `character`.
 */
export const ObjectsScene: React.FC<{ scene: Scene; style: VisualStyle; frames: number; flat: boolean }> = ({ scene, style, flat }) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const p = scene.props as { items?: PlacedItem[]; links?: Link[]; callouts?: Callout[] };
  const set = scene.set ?? { kind: "ground" as const, preset: "vacio" };
  const rs: ResolvedSet = resolveSetOr(set.preset || set.kind === "shop" ? set : { ...set, preset: "vacio" }, "vacio");
  const sceneWithSet = { ...scene, set: { ...set, preset: rs.preset } } as Scene;
  const items = (p.items ?? []).map((it, k) => ({ ...it, id: it.id ?? `i${k}`, layer: it.layer ?? ("medio" as const) }));
  const boxes: Record<string, Box & { item: string; color?: string; fx?: string }> = {};
  for (const it of items) {
    const b = itemBox({ ...it, y: it.y ?? 0.6 }, rs, W, H);
    if (b) boxes[it.id] = { x: b.x, y: b.y, w: b.w, h: b.h, item: it.item, color: it.color, fx: it.fx };
  }
  const st = useStage(sceneWithSet, {}, boxes);
  const t = frame / fps;
  const accent = style.palette[0];
  // en explicativos las piezas son protagonistas: contorno con la tinta (más contraste que groundLine)
  const itemStyle = { ...style, groundLine: style.ink };
  const danger = resolveColor("danger")!;

  const links = (p.links ?? []).map((l, k) => {
    const a = boxes[l.from], b = boxes[l.to];
    if (!a || !b) return null;
    const at = l.at ?? 0;
    const cut = l.cut !== undefined && t >= l.cut;
    const col = cut ? danger : accent;
    if (l.kind === "wifi") {
      if (t < at) return null;
      return (
        <g key={k}>
          {!cut && wifiArcs(a, b, ((t - at) * 0.8) % 1).map((w, i) => (
            <path key={i} d={arcPath(w.cx, w.cy, w.r, w.dir)} fill="none" stroke={col} strokeWidth={style.lineWidth * 0.9} strokeLinecap="round" opacity={w.opacity} />
          ))}
          {cut && <path d={arcPath(a.x + a.w / 2, a.y + a.h / 2, Math.max(a.w, a.h) * 0.6, Math.atan2(b.y - a.y, b.x - a.x))} fill="none" stroke={danger} strokeWidth={style.lineWidth} strokeDasharray="10 14" />}
        </g>
      );
    }
    const d = linkPath(a, b, l.kind);
    const k01 = interpolate(frame - at * fps, [0, 16], [0, 1], clamp);
    if (k01 <= 0) return null;
    const ev = evolvePath(k01, d);
    const len = getLength(d);
    const dashes = l.kind === "fibra" ? "2 12" : undefined;
    const packets = k01 >= 1 && !cut && (l.flow ?? "paquetes") !== "none";
    const cutAt = l.cut !== undefined ? ptAt(d, len / 2) : null;
    return (
      <g key={k}>
        <path d={d} fill="none" stroke={col} strokeOpacity={0.85} strokeWidth={style.lineWidth * (l.kind === "rayo" ? 1.1 : 0.8)} strokeLinecap="round" strokeDasharray={dashes ?? ev.strokeDasharray} strokeDashoffset={dashes ? -frame * 2 : ev.strokeDashoffset} />
        {l.kind === "flecha" && k01 >= 1 && (() => {
          const e = ptAt(d, len), e0 = ptAt(d, Math.max(0, len - 20));
          const ang = Math.atan2(e.y - e0.y, e.x - e0.x), s = style.lineWidth * 3;
          return <path d={`M${e.x},${e.y} l${-Math.cos(ang - 0.5) * s},${-Math.sin(ang - 0.5) * s} M${e.x},${e.y} l${-Math.cos(ang + 0.5) * s},${-Math.sin(ang + 0.5) * s}`} stroke={col} strokeWidth={style.lineWidth * 0.8} strokeLinecap="round" />;
        })()}
        {packets && (l.flow ?? "paquetes") === "paquetes" &&
          [0, 1, 2].map((i) => {
            const u = ((t - at) * 0.6 + i / 3) % 1;
            const q = ptAt(d, u * len);
            return <rect key={i} x={q.x - 13} y={q.y - 10} width={26} height={20} rx={5} fill={style.text} stroke={col} strokeWidth={style.lineWidth * 0.5} />;
          })}
        {packets && l.flow === "pulso" && (() => {
          const u = ((t - at) * 0.9) % 1;
          const q = ptAt(d, u * len);
          return <circle cx={q.x} cy={q.y} r={14 + 6 * Math.sin(frame / 3)} fill={col} opacity={0.9} />;
        })()}
        {cut && cutAt && (
          <g transform={`translate(${cutAt.x} ${cutAt.y})`}>
            <circle r={30} fill={style.bgBottom} stroke={danger} strokeWidth={style.lineWidth * 0.7} />
            <path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke={danger} strokeWidth={style.lineWidth * 0.9} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  });

  const drawItems = (front: boolean) =>
    items.filter((it) => (it.layer === "frente") === front).map((it) => {
        const b = itemBox({ ...it, y: it.y ?? 0.6 }, rs, W, H);
        if (!b) return null;
        return <ItemNode key={it.id} name={it.item} x={b.cx} y={b.baseY} hPx={b.hPx} style={itemStyle} frame={frame} fx={it.fx} color={it.color} flip={it.flip} appear={it.at !== undefined ? it.at * fps : undefined} text={(it as any).text} disappear={it.until !== undefined ? it.until * fps : undefined} />;
      });
  const mid = (
    <g>
      {links}
      {drawItems(false)}
    </g>
  );

  // rótulos en coordenadas de cuadro (no se escalan con el plano)
  const callouts = st.insert ? [] : (p.callouts ?? []).filter((c) => boxes[c.target] && t >= (c.at ?? 0));
  const lines = callouts.map((c, k) => {
    const b = boxes[c.target];
    const tip = st.toFrame(b.x + b.w / 2, b.y);
    const right = (c.side ?? (tip.x < W / 2 ? "der" : "izq")) === "der";
    const lx = Math.min(W - f.safe.right - 40, Math.max(f.safe.left + 40, tip.x + (right ? W * 0.18 : -W * 0.18)));
    const ly = Math.min(H - f.safe.bottom - 80, Math.max(f.safe.top + 60, tip.y - H * 0.08));
    const k01 = interpolate(frame - (c.at ?? 0) * fps, [0, 10], [0, 1], clamp);
    return { c, k, tip, lx, ly, right, k01 };
  }).filter((l) => l.tip.x > 0 && l.tip.x < W && l.tip.y > 0 && l.tip.y < H); // objetivo fuera de cuadro: sin rótulo

  return (
    <AbsoluteFill>
      <Stage
        scene={sceneWithSet}
        style={style}
        flat={flat}
        st={st}
        mid={mid}
        front={drawItems(true)}
        foreground={lines.map(({ k, tip, lx, ly, k01 }) => (
          <g key={k} opacity={k01}>
            <path d={`M${tip.x},${tip.y} L${lx},${ly}`} stroke={style.text} strokeWidth={3} strokeDasharray="6 6" />
            <circle cx={tip.x} cy={tip.y} r={8} fill={accent} />
          </g>
        ))}
      />
      {lines.map(({ c, k, lx, ly, right, k01 }) => (
        <div key={k} style={{ position: "absolute", left: right ? lx : undefined, right: right ? undefined : W - lx, top: ly - 34, transform: `scale(${k01})`, transformOrigin: right ? "0% 50%" : "100% 50%" }}>
          <Panel bg={style.bgTop} border={accent} style={{ padding: "10px 20px", borderRadius: 18 }}>
            <div style={{ ...bodyCss(38, style.text), fontWeight: 700, whiteSpace: "nowrap" }}>{c.text}</div>
          </Panel>
        </div>
      ))}
    </AbsoluteFill>
  );
};
