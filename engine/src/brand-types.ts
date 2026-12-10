/** Contrato del brand pack (brands/<slug>/brand.json). Ver brands/brand.schema.json. */
export type FontSpec = {
  family: string;
  file: string;
  weight: number;
  weightRange?: string;
  width?: number;
  uppercase?: boolean;
  lineHeight?: number;
  tracking?: string;
  italic?: boolean;
};

export type Brand = {
  slug: string;
  name: string;
  shortName?: string;
  handle?: string;
  role?: string;
  url?: string;
  location?: string;
  color: {
    paper: string;
    surface: string;
    elevated: string;
    highlight: string;
    ink: string;
    muted: string;
    subtle: string;
    line: string;
    lineFocus: string;
    signal: string;
    signalInk: string;
  };
  /** Paleta de ilustración (variantes marca-cine): pieles, cabello, ropa, cielo y luz de noche y de día. */
  illustration?: Illustration;
  font: { display: FontSpec; body: FontSpec; serif?: FontSpec | null; mono: FontSpec };
  motion?: { easeOut?: [number, number, number, number]; easeInOut?: [number, number, number, number]; forbidden?: string[] };
  shape?: { radius?: number; grain?: number; gradients?: boolean; shadows?: boolean };
  logo: { symbol: string; symbolOnDark?: string; horizontal?: string; note?: string; symbolPath?: string; symbolViewBox?: string; cursor?: boolean };
  captions?: {
    style?: "karaoke" | "keyword" | "word" | "phrase" | "block" | "none";
    uppercase?: boolean;
    font?: "display" | "body" | "mono";
    activeColor?: string;
    textColor?: string;
    outline?: number;
    background?: boolean;
    position?: "top" | "upper-middle" | "middle" | "lower" | "body";
    maxWordsPerPage?: number;
  };
  voice?: Record<string, unknown>;
  business?: Record<string, unknown>;
  socials?: Record<string, string>;
  hashtags?: string[];
  rules?: string[];
};

export type IllusLight = { skyTop: string; skyBottom: string; haze: string; light: string; celestial: string; wall: string; floor: string; rim: string };
export type Illustration = {
  line: string; shadow: string; night: IllusLight; day: IllusLight;
  skin: Record<string, string>; hair: Record<string, string>; cloth: Record<string, string>;
};
