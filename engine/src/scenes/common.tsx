import React from "react";
import { interpolate } from "remotion";
import { icons } from "lucide-react";
import { useCurrentFrame } from "../kit/primitives";
import { color as brandTok, displayType, ease, font, shape } from "../kit/tokens";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progreso 0→1 con la curva de la marca. */
export const useP = (delay: number, duration: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], { ...clamp, easing: ease.outExpo });
};

export const displayCss = (size: number, c: string): React.CSSProperties => ({
  fontFamily: font.display,
  fontWeight: displayType.weight,
  fontVariationSettings: `"wdth" ${displayType.width}`,
  fontSize: size,
  lineHeight: Math.max(0.9, displayType.lineHeight),
  letterSpacing: displayType.tracking,
  textTransform: displayType.uppercase ? "uppercase" : "none",
  color: c,
});

export const bodyCss = (size: number, c: string): React.CSSProperties => ({ fontFamily: font.body, fontWeight: 500, fontSize: size, lineHeight: 1.2, color: c });
export const monoCss = (size: number, c: string): React.CSSProperties => ({ fontFamily: font.mono, fontWeight: 500, fontSize: size, letterSpacing: "0.06em", textTransform: "uppercase", color: c });

/** Ícono Lucide por nombre ("Smartphone", "smartphone", "shopping-cart"). */
/** Vibración de celular sincronizada con audio/sfx/vibracion.wav: 2 pulsos de 0,38 s cada 0,55 s (1,05 s).
 * `since` = segundos desde que empieza; devuelve desplazamiento [x px, rotación °] (0 fuera del zumbido). */
export const buzz = (since: number, frame: number, amp = 1): [number, number] => {
  if (since < 0 || since > 1.05 || since % 0.55 > 0.38) return [0, 0];
  return [Math.sin(frame * 2.9) * 7 * amp, Math.sin(frame * 2.3 + 1) * 3 * amp];
};

export const Icon: React.FC<{ name?: string; size: number; color: string; stroke?: number }> = ({ name, size, color, stroke = 2 }) => {
  if (!name) return null;
  const pascal = name
    .split(/[-_\s]/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
  const all = icons as Record<string, React.FC<{ size?: number; color?: string; strokeWidth?: number }>>;
  // lucide 1.x renombró "XCircle" → "CircleX", "HelpCircle" → "CircleQuestionMark", etc.
  const m = pascal.match(/^(.*)(Circle|Square)$/);
  const alt = m ? `${m[2]}${m[1]}` : pascal;
  const Cmp = all[pascal] ?? all[alt] ?? all[alt.replace("Help", "QuestionMark")] ?? icons.CircleQuestionMark;
  return <Cmp size={size} color={color} strokeWidth={stroke} />;
};

/** Caja con la forma de la marca (radio/sombra según brand.shape). */
export const Panel: React.FC<{ children: React.ReactNode; bg: string; border: string; style?: React.CSSProperties }> = ({ children, bg, border, style }) => (
  <div
    style={{
      background: bg,
      border: `3px solid ${border}`,
      borderRadius: shape.radius,
      boxShadow: shape.shadows ? "0 18px 40px rgba(0,0,0,0.35)" : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Texto con *énfasis* en color de acento. */
/** Superficie física activa (scenes/surfaces.tsx): en materiales claros el énfasis va como resaltador. */
export const SurfaceContext = React.createContext<{ kind: string; light: boolean; ink: string; accent: string } | null>(null);

export const Emph: React.FC<{ text: string; accent: string }> = ({ text, accent }) => {
  const surf = React.useContext(SurfaceContext);
  const parts = text.split(/(\*[^*]+\*)/g);
  if (surf?.light) {
    return (
      <>
        {parts.map((p, i) =>
          p.startsWith("*") && p.endsWith("*") ? (
            <span key={i} style={{ background: surf.accent, color: surf.ink, padding: "0 0.12em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{p.slice(1, -1)}</span>
          ) : (
            <React.Fragment key={i}>{p}</React.Fragment>
          ),
        )}
      </>
    );
  }
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          // contorno fino del papel de la marca: el acento se lee igual sobre fondo claro (marca-claro) y oscuro
          <span key={i} style={{ color: accent, WebkitTextStroke: `0.045em ${brandTok.paper}`, paintOrder: "stroke fill" }}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
};

/**
 * Zona de escenario: los subtítulos van debajo del torso, en la banda baja (~0,71–0,82 H en vertical,
 * directiva 2026-12-06), así que el contenido de las plantillas ocupa de la zona segura superior
 * hasta 0,69 H. En horizontal los subtítulos van abajo y el contenido respeta la zona segura.
 */
export const stagePad = (f: { name: string; height: number; safe: { top: number; right: number; bottom: number; left: number } }) => {
  const top = f.name === "landscape" ? f.safe.top : f.safe.top + 30;
  const bottom = f.name === "landscape" ? f.safe.bottom + 170 : Math.round(f.height * 0.31);
  return `${top}px ${f.safe.right}px ${bottom}px ${f.safe.left}px`;
};

/** Luminancia relativa aproximada de un hex (#rgb o #rrggbb); 0.5 si no es hex. */
export const lum = (hex: string): number => {
  const m = hex.replace("#", "");
  const h = m.length === 3 ? m.split("").map((c) => c + c).join("") : m.slice(0, 6);
  if (!/^[0-9a-f]{6}$/i.test(h)) return 0.5;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** El más oscuro de dos colores (tinta sobre una placa de acento claro). */
export const darker = (a: string, b: string): string => (lum(a) <= lum(b) ? a : b);
