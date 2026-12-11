import React from "react";
import type { VisualStyle } from "../../styles";
import { resolveColor, shade } from "../../styles";
import { OFICIO } from "./oficio";
import { FACHADA } from "./fachada";
import { TECNOLOGIA } from "./tecnologia";
import { NARRATIVA } from "./narrativa";
import type { ItemName } from "./names";
import type { ItemDef, ItemFx, ItemProps } from "./types";
import { CalendarioIl, CarpetaIl, CandadoIl, LupaIl, MaquinaTatuajeIl, RelojIl } from "./ilustrados";

export type { ItemDef, ItemFx, ItemProps, Layer } from "./types";
export { ITEM_NAMES } from "./names";
export type { ItemName } from "./names";

/** Registro único de piezas: el typecheck obliga a que cada nombre de names.ts tenga dibujo. */
const ILLUS: Partial<Record<ItemName, React.FC<ItemProps>>> = { calendario: CalendarioIl, carpeta: CarpetaIl, reloj: RelojIl, lupa: LupaIl, candado: CandadoIl, "maquina-tatuaje": MaquinaTatuajeIl };
const withIllus = (all: Record<ItemName, ItemDef>) =>
  Object.fromEntries(Object.entries(all).map(([k, v]) => [k, ILLUS[k as ItemName] ? { ...v, illus: ILLUS[k as ItemName] } : v])) as Record<ItemName, ItemDef>;
export const ITEMS: Record<ItemName, ItemDef> = withIllus({ ...OFICIO, ...FACHADA, ...TECNOLOGIA, ...NARRATIVA } as Record<ItemName, ItemDef>);

export const getItem = (name: string): ItemDef | undefined => (ITEMS as Record<string, ItemDef>)[name];

/**
 * Dibuja una pieza en (x, y) = centro de su base, con escala de alto `hPx`.
 * Aplica efectos (`fx`) y la entrada con rebote desde `appear` (frames relativos a la escena).
 */
export const ItemNode: React.FC<{
  name: string; x: number; y: number; hPx: number; style: VisualStyle; frame: number;
  fx?: ItemFx; color?: string; flip?: boolean; appear?: number; disappear?: number; text?: string;
}> = ({ name, x, y, hPx, style, frame, fx, color, flip, appear, disappear, text }) => {
  // variantes ilustradas: las piezas toman tonos medios de la bruma (legibles sobre cielo y pared) con contorno oscuro
  const il = style.illus;
  if (il) {
    const night = il.mode === "noche";
    style = { ...style, bgTop: shade(il.haze, night ? -0.05 : -0.04), bgBottom: shade(il.haze, night ? -0.35 : -0.12), ground: shade(il.haze, night ? 0.22 : -0.22), groundLine: il.line, ink: il.line };
  }
  const d = getItem(name);
  if (!d) {
    if (frame === 0) console.warn(`[sets] pieza desconocida: ${name}`);
    return null;
  }
  const h = hPx;
  const w = h * d.aspect;
  const t = appear === undefined ? 1 : Math.min(1, Math.max(0, (frame - appear) / 10));
  if (t <= 0) return null;
  const gone = disappear === undefined ? 1 : Math.min(1, Math.max(0, 1 - (frame - disappear) / 8)); // salida suave
  if (gone <= 0) return null;
  const pop = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.15 : 1; // rebote de entrada
  const pulse = fx === "pulse" ? 1 + 0.05 * Math.sin(frame / 6) : 1;
  const shake = fx === "shake" ? Math.sin(frame * 1.7) * h * 0.02 : 0;
  const op = fx === "blink" ? 0.35 + 0.65 * (Math.sin(frame / 4) > 0 ? 1 : 0) : fx === "off" ? 0.45 : 1;
  const k = t * pop * pulse;
  const Draw = (il && d.illus) || d.draw;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${(flip ? -1 : 1) * k} ${k}) translate(${-w / 2} ${-h})`} opacity={op * gone}>
      {fx === "glow" && <ellipse cx={w / 2} cy={h / 2} rx={w * 0.8} ry={h * 0.8} fill={style.glow} opacity={0.18 + 0.08 * Math.sin(frame / 10)} />}
      {fx === "emit" &&
        [0, 1, 2].map((i) => {
          const p = ((frame / 30 + i / 3) % 1);
          return <circle key={i} cx={w / 2} cy={h / 2} r={Math.max(w, h) * (0.5 + p)} fill="none" stroke={style.palette[0]} strokeWidth={style.lineWidth * 0.5} opacity={1 - p} />;
        })}
      <Draw style={fx === "off" ? { ...style, palette: style.palette.map(() => style.ground), warm: style.ground } : style} w={w} h={h} frame={appear === undefined ? frame : frame - appear} fx={fx} text={text} color={color === "warm" ? style.warm : color === "cold" ? style.cold : resolveColor(color)} />
    </g>
  );
};
