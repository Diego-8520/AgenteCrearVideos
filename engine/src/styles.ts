import { brand, color } from "./kit/tokens";
import defaultBrand from "../../brands/_plantilla/brand.json";
import type { Illustration } from "./brand-types";

/**
 * Estilos visuales de animación (capa distinta a la marca).
 * La marca manda en títulos, subtítulos, CTA y cierre; el estilo manda en
 * escenarios, personajes, luz y color de las ilustraciones.
 * Cada estilo debe tener su ficha medida en knowledge/estilos/<id>.md.
 */
export type VisualStyle = {
  id: string;
  label: string;
  /** Cielo/fondo en degradado vertical (si la marca prohíbe degradados, solo se usa en ilustración). */
  bgTop: string;
  bgBottom: string;
  ground: string;
  /** Piso de locación (si falta, `ground`). Lo pone el ambiente. */
  floor?: string;
  /** Utilería (decoración sin color pedido) cuando hay ambiente: contrasta con la pared, no es el acento. */
  prop?: string;
  /** Colores locales de utilería por pieza (rotan): evita que todo el cuarto quede de un solo tono. */
  utileria?: string[];
  groundLine: string;
  /** Trazo de personajes y objetos. */
  ink: string;
  lineWidth: number;
  /** Relleno de cabeza/cuerpo de personajes (si no es stickman puro). */
  skin: string;
  /** Contorno de personajes Toon (puede diferir del trazo de escenarios). */
  charLine: string;
  palette: string[];
  /** Luz ambiental: color de halo y fuerza (0..1). */
  glow: string;
  glowStrength: number;
  vignette: number;
  /** Contraste narrativo: temperatura cálida (planteamiento) → fría (explicación). */
  warm: string;
  cold: string;
  text: string;
  /** Textura de fondo estática (sin animación): retícula de interfaz, puntos o líneas. */
  pattern?: "none" | "dots" | "grid" | "lines";
  patternOpacity?: number;
  /** Subtítulos: tinta y fondo/contorno si la variante invierte la marca (si no, los de la marca). */
  captionInk?: string;
  captionPaper?: string;
  /** Variantes ilustradas (marca-cine): pieles, cabello, ropa, luz y sombreado de personajes y escenarios. */
  illus?: IllusStyle;
};

export type IllusStyle = {
  mode: "noche" | "dia";
  line: string; shadow: string; rim: string; light: string; haze: string; celestial: string; floor: string;
  skin: Record<string, string>; hair: Record<string, string>; cloth: Record<string, string>;
};

/**
 * Colores con nombre para storyboards (nunca hex sueltos: principio de marca independiente).
 * Tokens de la marca (signal, ink, muted…) y semánticos (danger, ok, warn) que la marca puede
 * definir en brand.color; si no, valores neutros por defecto.
 */
/** warm/cold: luz de contexto (día cálido, noche fría) para escenas narrativas, sin recurrir al acento (knowledge/marca-firma.md). */
const SEMANTIC: Record<string, string> = { danger: "#FF4D57", ok: "#2EE59D", warn: "#FFC93C", warm: "#FF9F43", cold: "#3D8BFF" };
/** Luz de contexto: la marca puede definir color.warm/cold; si no, los semánticos. */
const ctx = (k: "warm" | "cold"): string => (color as Record<string, string>)[k] ?? SEMANTIC[k];
export const resolveColor = (c?: string): string | undefined =>
  c === undefined ? undefined : (color as Record<string, string>)[c] ?? SEMANTIC[c] ?? c;

/** Mezcla un color hex hacia negro (amt < 0) o blanco (amt > 0). */
export const shade = (hex: string, amt: number): string => {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt));
  return "#" + ch.map((c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0")).join("");
};

const base = {
  lineWidth: 9,
  vignette: 0.35,
};

/** Paleta de ilustración del brand pack (o la de la plantilla si la marca no la define). */
const IL: Illustration = brand.illustration ?? (defaultBrand as unknown as { illustration: Illustration }).illustration;
const illus = (mode: "noche" | "dia"): IllusStyle => {
  const L = mode === "noche" ? IL.night : IL.day;
  return { mode, line: IL.line, shadow: IL.shadow, rim: L.rim, light: L.light, haze: L.haze, celestial: L.celestial, floor: L.floor, skin: IL.skin, hair: IL.hair, cloth: IL.cloth };
};

export const STYLES: Record<string, VisualStyle> = {
  /**
   * Estilo de la marca activa (por defecto): fondo y tinta del brand pack, acento
   * único para el protagonista y los énfasis, personajes en hueso con contorno oscuro.
   */
  marca: {
    ...base,
    id: "marca",
    label: "Marca (desde brand pack)",
    lineWidth: 8,
    bgTop: color.paper,
    bgBottom: color.surface,
    ground: color.elevated,
    groundLine: color.lineFocus,
    ink: color.ink,
    skin: color.ink,
    charLine: color.paper,
    palette: [color.signal, color.muted, color.subtle, color.highlight],
    glow: color.signal,
    glowStrength: 0.07,
    vignette: 0.45,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.ink,
  },
  /**
   * Variantes de la marca (mismos colores del brand pack, distinto tratamiento) para que cada
   * video se vea distinto sin salirse de la marca. Mapa formato → variante en knowledge/estilos-visuales.md.
   */
  /** Interfaz/tarjetas: fondo plano con retícula, trazo fino, sin halo. Mito vs. realidad, listas, "¿qué pasa si?". */
  "marca-ui": {
    ...base,
    id: "marca-ui",
    label: "Marca · interfaz",
    lineWidth: 4,
    bgTop: color.paper,
    bgBottom: color.paper,
    ground: color.surface,
    groundLine: color.line,
    ink: color.ink,
    skin: color.elevated,
    charLine: color.ink,
    palette: [color.signal, color.ink, color.muted, color.highlight],
    glow: color.signal,
    glowStrength: 0,
    vignette: 0.15,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.ink,
    pattern: "grid",
    patternOpacity: 0.07,
  },
  /** Neón: fondo más oscuro, halo fuerte del acento, contornos de acento. Objeto central que cambia de estado, misterio. */
  "marca-neon": {
    ...base,
    id: "marca-neon",
    label: "Marca · neón",
    lineWidth: 6,
    bgTop: shade(color.paper, -0.5),
    bgBottom: color.paper,
    ground: shade(color.paper, -0.3),
    groundLine: color.signal,
    ink: color.ink,
    skin: color.surface,
    charLine: color.signal,
    palette: [color.signal, color.ink, color.muted, color.lineFocus],
    glow: color.signal,
    glowStrength: 0.3,
    vignette: 0.65,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.ink,
    pattern: "dots",
    patternOpacity: 0.06,
  },
  /** Cartoon de contorno grueso sobre fondo medio: narrativo con personajes (F01, F10, F14). */
  "marca-cabezon": {
    ...base,
    id: "marca-cabezon",
    label: "Marca · cartoon grueso",
    lineWidth: 12,
    bgTop: color.highlight,
    bgBottom: color.elevated,
    ground: color.surface,
    groundLine: color.paper,
    ink: color.paper,
    skin: color.ink,
    charLine: color.paper,
    palette: [color.signal, color.ink, color.muted, color.subtle],
    glow: color.ink,
    glowStrength: 0.05,
    vignette: 0.25,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.ink,
  },
  /** Claro: la marca invertida (fondo hueso, tinta oscura). Contraste fuerte con los videos oscuros; explicativos y casos reales. */
  /**
   * Cine (noche): ilustración con volumen. Cielo índigo profundo, luz práctica cálida (lámparas, pantallas),
   * borde de luz lima en personajes (el acento de marca como luz), pieles y ropa con color propio y
   * sombreado en dos tonos. Piezas de marca (títulos, CTA) siguen en negro + lima.
   */
  "marca-cine": {
    ...base,
    id: "marca-cine",
    label: "Marca · cine noche",
    lineWidth: 6,
    bgTop: IL.night.skyTop,
    bgBottom: IL.night.skyBottom,
    ground: IL.night.wall,
    groundLine: IL.line,
    ink: IL.line,
    skin: IL.skin.triguena,
    charLine: IL.line,
    palette: [color.signal, IL.cloth.hueso, IL.cloth.carbon, IL.line],
    glow: IL.night.light,
    glowStrength: 0.16,
    vignette: 0.5,
    warm: IL.night.light,
    cold: IL.night.haze,
    text: color.ink,
    illus: illus("noche"),
  },
  /** Cine (día): la misma ilustración con luz de mañana cálida; subtítulos invertidos. */
  "marca-cine-dia": {
    ...base,
    id: "marca-cine-dia",
    label: "Marca · cine día",
    lineWidth: 6,
    bgTop: IL.day.skyTop,
    bgBottom: IL.day.skyBottom,
    ground: IL.day.wall,
    groundLine: IL.line,
    ink: IL.line,
    skin: IL.skin.triguena,
    charLine: IL.line,
    palette: [color.signal, IL.cloth.hueso, IL.cloth.carbon, IL.line],
    glow: IL.day.light,
    glowStrength: 0.22,
    vignette: 0.18,
    warm: IL.day.light,
    cold: IL.day.haze,
    text: color.paper,
    illus: illus("dia"),
  },
  "marca-claro": {
    ...base,
    id: "marca-claro",
    label: "Marca · claro",
    lineWidth: 7,
    bgTop: color.ink,
    bgBottom: shade(color.ink, -0.06),
    ground: shade(color.ink, -0.12),
    groundLine: color.paper,
    ink: color.paper,
    skin: shade(color.ink, 0.6),
    charLine: color.paper,
    palette: [color.signal, color.paper, color.subtle, color.muted],
    glow: color.signal,
    glowStrength: 0.05,
    vignette: 0.12,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.paper,
    pattern: "lines",
    patternOpacity: 0.05,
    captionInk: color.paper,
    captionPaper: color.ink,
  },
  /** Fondo y tinta de la marca activa: plano, sin degradado real. */
  "flat-ink": {
    ...base,
    id: "flat-ink",
    label: "Tinta plana (marca)",
    bgTop: color.paper,
    bgBottom: color.surface,
    ground: color.elevated,
    groundLine: color.lineFocus,
    ink: color.ink,
    skin: color.paper,
    charLine: color.ink,
    palette: [color.signal, color.ink, color.muted, color.subtle],
    glow: color.signal,
    glowStrength: 0.08,
    warm: ctx("warm"),
    cold: ctx("cold"),
    text: color.ink,
  },
  dusk: {
    ...base,
    id: "dusk",
    label: "Atardecer cinematográfico",
    bgTop: "#2B1E3F",
    bgBottom: "#F08A4B",
    ground: "#3A2436",
    groundLine: "#1A1020",
    ink: "#120A14",
    skin: "#FBE3C9",
    charLine: "#120A14",
    palette: ["#FFB25B", "#FF6F59", "#5B4B8A", "#2EC4B6"],
    glow: "#FFC48A",
    glowStrength: 0.45,
    warm: "#FFB25B",
    cold: "#5B6BB5",
    text: "#FFF4E6",
  },
  midnight: {
    ...base,
    id: "midnight",
    label: "Azul medianoche",
    bgTop: "#070B1F",
    bgBottom: "#1C2B5A",
    ground: "#0E1430",
    groundLine: "#02040D",
    ink: "#E8EEFF",
    skin: "#0A0F24",
    charLine: "#E8EEFF",
    palette: ["#7AA2FF", "#FFD166", "#EF476F", "#06D6A0"],
    glow: "#9DB8FF",
    glowStrength: 0.35,
    warm: "#FFD166",
    cold: "#7AA2FF",
    text: "#E8EEFF",
  },
  storybook: {
    ...base,
    id: "storybook",
    label: "Cuento suave",
    bgTop: "#FDF6E3",
    bgBottom: "#F3E1C0",
    ground: "#E7C99A",
    groundLine: "#5C4128",
    ink: "#3B2A1A",
    skin: "#FFF8EC",
    charLine: "#3B2A1A",
    palette: ["#E07A5F", "#81B29A", "#F2CC8F", "#3D405B"],
    glow: "#FFE8B0",
    glowStrength: 0.2,
    vignette: 0.2,
    warm: "#E07A5F",
    cold: "#3D405B",
    text: "#3B2A1A",
  },
  neon: {
    ...base,
    id: "neon",
    label: "Neón noir",
    bgTop: "#09040F",
    bgBottom: "#1B0B2E",
    ground: "#12081F",
    groundLine: "#FF2E88",
    ink: "#F5F3FF",
    skin: "#09040F",
    charLine: "#F5F3FF",
    palette: ["#FF2E88", "#20E3FF", "#B8FF3C", "#FFB800"],
    glow: "#FF2E88",
    glowStrength: 0.5,
    warm: "#FF2E88",
    cold: "#20E3FF",
    text: "#F5F3FF",
  },
};

export const getStyle = (id?: string): VisualStyle => {
  return STYLES[id ?? "marca"] ?? STYLES.marca;
};

/**
 * Ambientes de locación: color propio de cada lugar (pared, zócalo, piso, muebles, luz) para que las
 * escenas narrativas tengan vida sin usar el acento de marca (knowledge/marca-firma.md §1).
 * Se mezclan con el fondo del estilo activo (`fuerza`), así el video sigue dentro de la marca.
 * Valores por defecto; una marca puede redefinirlos en brand.json → "ambientes".
 */
export type Ambiente = { pared: string; zocalo: string; piso: string; mueble: string; luz: string; calido: string; frio: string; cieloArriba?: string; cieloAbajo?: string; utileria?: string[] };
/**
 * Color local natural (directiva 2026-12-06): pared neutra o crema con temperatura, madera, piso real,
 * metal acero, cielo azul o de atardecer. Nada de bañar el cuarto en un solo tono: la utilería rota
 * colores propios (`utileria`) y el acento de marca queda para letreros y UI.
 */
const AMBIENTES_BASE: Record<string, Ambiente> = {
  calido: { pared: "#C6BDAD", zocalo: "#8A5A3C", piso: "#A8A196", mueble: "#5E8A7E", luz: "#FFD08A", calido: "#E07A3F", frio: "#4FA3A5", utileria: ["#C8553D", "#6B9E5E", "#3F7CAC", "#E0A33A"] },
  fresco: { pared: "#B6BDC1", zocalo: "#5D7A8C", piso: "#B8B2A7", mueble: "#A57C55", luz: "#E8F4FF", calido: "#E8A94F", frio: "#4A90C2", utileria: ["#4A90C2", "#6FA86A", "#D9734E", "#E3C35A"] },
  retro: { pared: "#C4BCAA", zocalo: "#2E8C7A", piso: "#E2D8C2", mueble: "#C8553D", luz: "#FFE7A8", calido: "#E2583E", frio: "#2BA89A", utileria: ["#E2583E", "#2BA89A", "#F2B33D", "#3D6FA8"] },
  rosa: { pared: "#C8BBB6", zocalo: "#A8735E", piso: "#B9B2A8", mueble: "#9A6B4F", luz: "#FFE2D6", calido: "#E58A7A", frio: "#5BA7B8", utileria: ["#D9667A", "#5BA7B8", "#8DB36B", "#E8B04B"] },
  taller: { pared: "#ABA8A2", zocalo: "#5A6470", piso: "#7D776D", mueble: "#7F868E", luz: "#FFE2A0", calido: "#F0A12B", frio: "#4D8FD1", utileria: ["#F0A12B", "#C84B31", "#4D8FD1", "#5E8C4A"] },
  hogar: { pared: "#C9C0B2", zocalo: "#7E8FA6", piso: "#A8754A", mueble: "#8E5E3B", luz: "#FFDCA0", calido: "#E9954A", frio: "#6A9FD4", utileria: ["#C9604A", "#6E9E63", "#5C86C4", "#E2B54E"] },
  tecno: { pared: "#B3B8BF", zocalo: "#48505E", piso: "#6B717C", mueble: "#9AA1AC", luz: "#DDE6FF", calido: "#F08A5D", frio: "#3FB8E8", utileria: ["#3FB8E8", "#F08A5D", "#7D74C9", "#5FB37A"] },
  atardecer: { pared: "#C4B2A0", zocalo: "#8A6A55", piso: "#7E7A78", mueble: "#8A5A3C", luz: "#FFB866", calido: "#F0904A", frio: "#6C7FD6", cieloArriba: "#4A5DB5", cieloAbajo: "#F5A25A", utileria: ["#C8553D", "#5E8C4A", "#3F7CAC", "#E2B54E"] },
  dia: { pared: "#CEC5B5", zocalo: "#B5764A", piso: "#9C9890", mueble: "#9A6A45", luz: "#FFF4C8", calido: "#F2A63D", frio: "#3D8FE0", cieloArriba: "#4FA6F0", cieloAbajo: "#CDEBFF", utileria: ["#D9603B", "#4E9A5A", "#3D8FE0", "#E8B83D"] },
};
export const AMBIENTES: Record<string, Ambiente> = { ...AMBIENTES_BASE, ...((brand as { ambientes?: Record<string, Ambiente> }).ambientes ?? {}) };

const hsl = (h: string): [number, number, number] | null => {
  if (!/^#[0-9a-f]{6}$/i.test(h)) return null;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hh * 60 + 360) % 360, s, l];
};
/** Distancia de tono en grados (0..180); con `signed`, signo de a respecto a b. */
export const distTono = (a: string, b: string, signed = false): number => {
  const A = hsl(a), B = hsl(b);
  if (!A || !B) return 180;
  const d = ((A[0] - B[0] + 540) % 360) - 180;
  return signed ? d : Math.abs(d);
};
export const girarTono = (h: string, deg: number): string => {
  const c = hsl(h);
  if (!c) return h;
  const [hh, s, l] = [(c[0] + deg + 360) % 360, c[1], c[2]];
  const k = (n: number) => (n + hh / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
};

/** Aplica un ambiente a un estilo: paredes, piso y muebles toman el color del lugar; el acento (palette[0]) queda para letreros y UI. */
export const conAmbiente = (s: VisualStyle, nombre?: string, fuerza = 0.68): VisualStyle => {
  const a = nombre && nombre !== "marca" ? AMBIENTES[nombre] : undefined;
  if (!a) return s;
  const m = (x: string, y: string, t: number) => {
    const p = (h: string) => (/^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : null);
    const A = p(x), B = p(y);
    if (!A || !B) return x;
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };
  // el acento es la firma: si la luz cálida del lugar cae en su mismo tono, se gira 40° para no robarle significado
  const warm = distTono(a.calido, s.palette[0]) < 20 ? girarTono(a.calido, distTono(a.calido, s.palette[0], true) >= 0 ? 40 : -40) : a.calido;
  return {
    ...s,
    bgTop: m(s.bgTop, a.pared, fuerza),
    bgBottom: m(s.bgBottom, a.zocalo, fuerza),
    ground: m(s.ground, a.mueble, fuerza * 0.9),
    floor: m(s.ground, a.piso, fuerza * 0.85),
    palette: [s.palette[0], warm, a.frio, s.palette[3] ?? a.mueble],
    // utilería: de la luz cálida y la fría, la más lejana en tono a la pared (contraste figura-fondo)
    prop: distTono(warm, a.pared) >= distTono(a.frio, a.pared) ? warm : a.frio,
    utileria: a.utileria,
    glow: a.luz,
    warm,
    cold: a.frio,
  };
};
