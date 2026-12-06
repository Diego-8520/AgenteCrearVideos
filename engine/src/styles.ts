import { brand, color } from "./kit/tokens";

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
export type Ambiente = { pared: string; zocalo: string; piso: string; mueble: string; luz: string; calido: string; frio: string; cieloArriba?: string; cieloAbajo?: string };
const AMBIENTES_BASE: Record<string, Ambiente> = {
  calido: { pared: "#E8673A", zocalo: "#B23A2E", piso: "#C98A45", mueble: "#9C4A2C", luz: "#FFC266", calido: "#FFA43A", frio: "#2EC4B6" },
  fresco: { pared: "#2FA3D6", zocalo: "#1F6FA8", piso: "#A8D8E8", mueble: "#3E86B8", luz: "#D6F3FF", calido: "#FFC93C", frio: "#3ED1F0" },
  retro: { pared: "#17B39B", zocalo: "#E0413A", piso: "#F2E2BE", mueble: "#B8302A", luz: "#FFE7A8", calido: "#FF7A3D", frio: "#22D3B6" },
  rosa: { pared: "#F0679A", zocalo: "#B83A72", piso: "#F2C2A8", mueble: "#9E3A78", luz: "#FFD6E4", calido: "#FF8FAB", frio: "#52C7E0" },
  taller: { pared: "#3F7FBF", zocalo: "#2A4F80", piso: "#7A7468", mueble: "#F2B21E", luz: "#FFDD8A", calido: "#FFB21E", frio: "#4D9BFF" },
  hogar: { pared: "#7C8CF0", zocalo: "#5560C8", piso: "#C88A52", mueble: "#B0703F", luz: "#FFDCA0", calido: "#FFA94D", frio: "#6FC3FF" },
  tecno: { pared: "#4B4FD9", zocalo: "#2A2C8F", piso: "#2E3170", mueble: "#6A5CF0", luz: "#A0A8FF", calido: "#FF7A59", frio: "#2FE0F5" },
  atardecer: { pared: "#D9503A", zocalo: "#9C2E3A", piso: "#7A6C78", mueble: "#B23A48", luz: "#FFB866", calido: "#FFA43A", frio: "#7B6CFF", cieloArriba: "#4B3AA8", cieloAbajo: "#FF8A3D" },
  dia: { pared: "#F2B33D", zocalo: "#D9622B", piso: "#A89A88", mueble: "#E0703A", luz: "#FFF4C8", calido: "#FFB13D", frio: "#3D9BFF", cieloArriba: "#3FA2FF", cieloAbajo: "#BDE6FF" },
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
    glow: a.luz,
    warm,
    cold: a.frio,
  };
};
