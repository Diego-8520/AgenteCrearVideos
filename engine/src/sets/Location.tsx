import React from "react";
import type { VisualStyle } from "../styles";
import { getItem, ItemNode, type Layer } from "./items";
import type { PlacedItem, ResolvedSet } from "./presets";
import { Floor, Wall } from "./walls";
import { AMBIENTES, conAmbiente, resolveColor } from "../styles";

export type Box = { x: number; y: number; w: number; h: number };

/** Mezcla dos colores hex (t = 0 → a, 1 → b); si no son hex devuelve a. */
export const mix = (a: string, b: string, t: number): string => {
  const p = (h: string) => (/^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : null);
  const A = p(a), B = p(b);
  if (!A || !B) return a;
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

/** Caja (px de locación) de una pieza colocada; `null` si la pieza no existe. */
export const itemBox = (it: PlacedItem, rs: ResolvedSet, W: number, H: number): (Box & { layer: Layer; cx: number; baseY: number; hPx: number }) | null => {
  const d = getItem(it.item);
  if (!d) return null;
  const hPx = d.height * H * (it.scale ?? 1);
  const w = hPx * d.aspect;
  const layer = it.layer ?? d.layer;
  const baseY = (it.y ?? (layer === "fondo" ? rs.horizon : layer === "medio" ? 0.8 : 1.02)) * H;
  const cx = it.x * W;
  return { x: cx - w / 2, y: baseY - hPx, w, h: hPx, layer, cx, baseY, hPx };
};

/**
 * Locación componible: pared + piso + piezas, en coordenadas de locación (ancho = width·W).
 * `layers` elige qué capas dibujar (los personajes van entre "medio" y "frente").
 * `offset(layer)` desplaza cada capa (parallax); el desenfoque de "frente" es un filtro SVG estático.
 */
export const Location: React.FC<{
  spec: ResolvedSet; style: VisualStyle; frame: number; fps: number; W: number; H: number;
  layers?: Layer[]; offset?: (layer: Layer) => { x: number; y: number };
}> = ({ spec, style: base, frame, fps, W, H, layers = ["fondo", "medio", "frente"], offset }) => {
  // contorno de piezas más visible que la línea de escenario (legibilidad en celular)
  const amb = spec.ambiente ? AMBIENTES[spec.ambiente] : undefined;
  const sa = conAmbiente(base, spec.ambiente);
  const s = { ...sa, groundLine: mix(sa.groundLine, sa.ink, 0.3) };
  const locW = spec.width * W;
  const horizon = spec.horizon * H;
  const fid = `blur-${React.useId().replace(/:/g, "")}`;
  const cid = `wall-${React.useId().replace(/:/g, "")}`;
  const o = (l: Layer) => offset?.(l) ?? { x: 0, y: 0 };
  const draw = (l: Layer) =>
    spec.items.map((it, k) => {
      const b = itemBox(it, spec, W, H);
      if (!b || b.layer !== l) return null;
      // color local por pieza: la utilería rota los colores propios del ambiente (no un solo tono para todo)
      const local = it.color ?? (s.utileria?.length ? s.utileria[k % s.utileria.length] : undefined);
      // sombra de contacto: lo que se apoya en el piso proyecta una elipse (ancla la pieza al suelo)
      const onFloor = it.y === undefined && l !== "frente";
      const shadow = onFloor ? <ellipse key={`sh-${l}-${k}`} cx={b.cx} cy={b.baseY + 2} rx={b.hPx * 0.42} ry={Math.max(6, b.hPx * 0.06)} fill="#000" opacity={0.22} /> : null;
      return [shadow, <ItemNode key={`${l}-${k}`} name={it.item} x={b.cx} y={b.baseY} hPx={b.hPx} style={s} frame={frame} fx={it.fx} color={local} flip={it.flip} appear={it.at !== undefined ? it.at * fps : undefined} text={it.text} disappear={it.until !== undefined ? it.until * fps : undefined} />];
    });
  const top = H * 0.18;
  // luz de contexto (no el acento de marca): el exterior respira con cielo propio; la marca queda en el letrero
  const sky = { warm: amb?.cieloAbajo ?? resolveColor("warm") ?? s.ground, cold: amb?.cieloArriba ?? resolveColor("cold") ?? s.ground };
  const kSky = amb?.cieloArriba ? 0.62 : 0.3;
  return (
    <g>
      <defs>
        <filter id={fid}><feGaussianBlur stdDeviation={6} /></filter>
        <clipPath id={cid}><rect x={0} y={spec.outdoor ? top : -H} width={locW} height={spec.outdoor ? horizon - top : horizon + H} /></clipPath>
      </defs>
      {layers.includes("fondo") && (
        <g transform={`translate(${o("fondo").x} ${o("fondo").y})`}>
          {spec.outdoor && (
            // exterior que se lee abierto: cielo más claro que el fondo, sol difuso y siluetas de edificios lejanos
            <g>
              <defs>
                <linearGradient id={`${cid}-sky`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={mix(base.bgTop, sky.cold, kSky)} />
                  <stop offset="1" stopColor={mix(base.bgTop, sky.warm, kSky + 0.05)} />
                </linearGradient>
              </defs>
              <rect x={0} y={-H} width={locW} height={top + H} fill={`url(#${cid}-sky)`} />
              <circle cx={locW * 0.78} cy={top - H * 0.07} r={H * 0.05} fill={mix(base.bgTop, sky.warm, 0.85)} opacity={0.75} />
              <circle cx={locW * 0.78} cy={top - H * 0.07} r={H * 0.1} fill={mix(base.bgTop, sky.warm, 0.7)} opacity={0.25} />
              {Array.from({ length: Math.ceil(locW / 150) + 1 }, (_, k) => {
                const h = H * (0.03 + ((k * 37) % 5) * 0.012);
                return <rect key={`sk${k}`} x={k * 150 - 20} y={top - h} width={130} height={h} fill={mix(base.bgTop, sky.cold, 0.35)} opacity={0.8} />;
              })}
            </g>
          )}
          {spec.outdoor && spec.wall !== "ninguna" && (
            <g>
              <rect x={0} y={top} width={locW} height={horizon - top} fill={s.ground} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.7} />
              {Array.from({ length: Math.ceil(locW / 120) }, (_, k) => (
                <path key={k} d={`M${k * 120},${top} h120 l-18,${H * 0.05} h-84 z`} fill={k % 2 ? mix(s.bgTop, sky.warm, 0.55) : s.bgTop} stroke={s.groundLine} strokeWidth={s.lineWidth * 0.4} />
              ))}
            </g>
          )}
          {/* la pared sigue hacia arriba fuera de cuadro: en planos abiertos no queda un vacío negro arriba */}
          {!spec.outdoor && spec.wall !== "ninguna" && !spec.conceptual && <rect x={0} y={-H} width={locW} height={horizon + H} fill={s.illus ? s.ground : s.bgBottom} opacity={s.illus ? 1 : 0.55} />}
          <g clipPath={spec.conceptual ? undefined : `url(#${cid})`}>
            {spec.outdoor ? (
              <Wall kind={spec.wall} style={s} W={locW} horizon={horizon} H={horizon} />
            ) : (
              <Wall kind={spec.wall} style={s} W={locW} horizon={horizon + H} H={spec.conceptual ? 2 * H : horizon + H} top={-H} />
            )}
          </g>
          {amb && !spec.outdoor && !spec.conceptual && (
            <g style={{ mixBlendMode: "screen" }}>
              <defs>
                <radialGradient id={`${cid}-luz`}><stop offset="0" stopColor={amb.luz} stopOpacity={0.55} /><stop offset="1" stopColor={amb.luz} stopOpacity={0} /></radialGradient>
              </defs>
              {Array.from({ length: Math.ceil(spec.width) }, (_, k) => (
                <ellipse key={`luz${k}`} cx={(k + 0.5) * W} cy={horizon * 0.3} rx={W * 0.55} ry={horizon * 0.75} fill={`url(#${cid}-luz)`} />
              ))}
            </g>
          )}
          <Floor kind={spec.floor} style={s.illus ? { ...s, ground: s.illus.floor } : s} W={locW} H={H * 2} horizon={horizon} />
          {/* profundidad (Diego, 2026-12-09: "agrega efectos de profundidad a cada escena"): el piso se oscurece hacia
              la cámara y una oclusión ambiental marca el encuentro pared-piso (sin ella todo parece flotar) */}
          {!spec.conceptual && spec.floor !== "ninguno" && (
            <g>
              <defs>
                <linearGradient id={`${cid}-piso`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#000" stopOpacity={0} />
                  <stop offset="1" stopColor="#000" stopOpacity={0.32} />
                </linearGradient>
                <linearGradient id={`${cid}-ao`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#000" stopOpacity={0} />
                  <stop offset="0.55" stopColor="#000" stopOpacity={0.3} />
                  <stop offset="1" stopColor="#000" stopOpacity={0} />
                </linearGradient>
              </defs>
              <rect x={0} y={horizon} width={locW} height={H * 1.2 - horizon} fill={`url(#${cid}-piso)`} />
              <rect x={0} y={horizon - H * 0.035} width={locW} height={H * 0.06} fill={`url(#${cid}-ao)`} />
            </g>
          )}
          {draw("fondo")}
          {/* perspectiva atmosférica: lo lejano (pared y fondo) más pálido y con menos contraste; el primer plano queda nítido */}
          {!spec.conceptual && (
            <rect x={0} y={-H} width={locW} height={horizon + H} fill={spec.outdoor ? sky.cold : amb?.luz ?? s.glow} opacity={spec.outdoor ? 0.2 : 0.1} />
          )}
        </g>
      )}
      {layers.includes("medio") && <g transform={`translate(${o("medio").x} ${o("medio").y})`}>{draw("medio")}</g>}
      {layers.includes("frente") && <g transform={`translate(${o("frente").x} ${o("frente").y})`} filter={`url(#${fid})`}>{draw("frente")}</g>}
    </g>
  );
};
