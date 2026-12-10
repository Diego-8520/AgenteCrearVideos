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
const SEMANTIC: Record<string, string> = { danger: "#E5484D", ok: "#3DD68C", warn: "#F5C542" };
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
    warm: color.signal,
    cold: color.muted,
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
    warm: color.signal,
    cold: color.muted,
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
    warm: color.signal,
    cold: color.muted,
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
    warm: color.signal,
    cold: color.muted,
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
    warm: color.signal,
    cold: color.subtle,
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
    warm: color.signal,
    cold: color.muted,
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
