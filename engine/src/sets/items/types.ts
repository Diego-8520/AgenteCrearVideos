import type React from "react";
import type { VisualStyle } from "../../styles";

export type ItemFx = "pulse" | "blink" | "spin" | "emit" | "shake" | "glow" | "off" | "close" | "open" | "half";
export type Layer = "fondo" | "medio" | "frente";

/** Dibuja la pieza en la caja (0,0)-(w,h), apoyada en y = h. `frame` viene de useCurrentFrame(). */
export type ItemProps = { style: VisualStyle; w: number; h: number; frame: number; fx?: ItemFx; color?: string; text?: string };

export type ItemDef = {
  draw: React.FC<ItemProps>;
  /** ancho / alto */
  aspect: number;
  /** alto relativo al alto del cuadro a escala 1 */
  height: number;
  layer: Layer;
  tags: ("oficio" | "tecnologia")[];
};

/** Atajos de trazo y relleno comunes a todas las piezas (solo tokens del estilo). */
export const pen = (s: VisualStyle, k = 1) => ({ stroke: s.groundLine, strokeWidth: s.lineWidth * 0.7 * k, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const inkPen = (s: VisualStyle, k = 1) => ({ stroke: s.ink, strokeWidth: s.lineWidth * 0.7 * k, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const accent = (s: VisualStyle, c?: string) => c ?? s.palette[0];
