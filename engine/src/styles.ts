import { color } from "./kit/tokens";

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
    warm: color.signal,
    cold: color.muted,
    text: color.ink,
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
