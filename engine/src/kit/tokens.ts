import { Easing, getInputProps, staticFile } from "remotion";
import defaultBrand from "../../../brands/_plantilla/brand.json";
import type { Brand } from "../brand-types";

/**
 * Tokens de la marca activa. NO hay valores fijos de ninguna marca aquí:
 * todo sale del brand pack (`brands/<slug>/brand.json`) que llega en
 * inputProps.brand al renderizar (scripts/build_project.py lo inyecta).
 * En Studio sin props se usa la marca de plantilla.
 */
const props = getInputProps() as { brand?: Brand };
export const brand: Brand = (props.brand ?? (defaultBrand as unknown as Brand));

/** Ruta pública de un asset del brand pack (sincronizado a public/brands/<slug>/). */
export const brandAsset = (rel: string) => staticFile(`brands/${brand.slug}/${rel}`);

export const color = { ...brand.color, signalDim: hexA(brand.color.signal, 0.13) };

export const state = { available: "#4ADE80", warning: "#FBBF24" } as const;

export const font = {
  display: brand.font.display.family,
  body: brand.font.body.family,
  serif: (brand.font.serif ?? brand.font.body).family,
  mono: brand.font.mono.family,
};

/** Estilo tipográfico del display según la marca. */
export const displayType = {
  weight: brand.font.display.weight,
  width: brand.font.display.width ?? 100,
  uppercase: brand.font.display.uppercase ?? false,
  lineHeight: brand.font.display.lineHeight ?? 0.95,
  tracking: brand.font.display.tracking ?? "-0.02em",
};

export const FPS = 30;

const [o1, o2, o3, o4] = brand.motion?.easeOut ?? [0.16, 1, 0.3, 1];
const [i1, i2, i3, i4] = brand.motion?.easeInOut ?? [0.76, 0, 0.24, 1];
export const ease = {
  outExpo: Easing.bezier(o1, o2, o3, o4),
  inOutQuart: Easing.bezier(i1, i2, i3, i4),
};

export const shape = { radius: 0, grain: 0.05, gradients: false, shadows: false, ...brand.shape };

/** Tiempos en frames a 30 fps. */
export const timing = {
  rise: 33,
  stagger: 3,
  fade: 18,
  rule: 24,
  transition: 21,
  minHold: 60,
} as const;

export type FormatName = "vertical" | "feed" | "square" | "landscape";

export type Format = {
  name: FormatName;
  width: number;
  height: number;
  /** Márgenes seguros: la interfaz de cada red tapa estas franjas. */
  safe: { top: number; right: number; bottom: number; left: number };
  display: number;
  mono: number;
  lede: number;
};

export const formats: Record<FormatName, Format> = {
  vertical: { name: "vertical", width: 1080, height: 1920, safe: { top: 250, right: 120, bottom: 340, left: 80 }, display: 128, mono: 26, lede: 40 },
  feed: { name: "feed", width: 1080, height: 1350, safe: { top: 80, right: 80, bottom: 80, left: 80 }, display: 118, mono: 24, lede: 36 },
  square: { name: "square", width: 1080, height: 1080, safe: { top: 80, right: 80, bottom: 80, left: 80 }, display: 108, mono: 24, lede: 34 },
  landscape: { name: "landscape", width: 1920, height: 1080, safe: { top: 96, right: 120, bottom: 96, left: 120 }, display: 150, mono: 24, lede: 38 },
};

export const formatFromSize = (width: number, height: number): Format => {
  const r = width / height;
  if (r > 1.2) return formats.landscape;
  if (r > 0.95) return formats.square;
  if (r > 0.7) return formats.feed;
  return formats.vertical;
};

export const SITE = {
  name: brand.name,
  role: brand.role ?? "",
  url: brand.url ?? "",
  handle: brand.handle ?? "",
  location: brand.location ?? "",
};

function hexA(hex: string, a: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
