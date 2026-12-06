import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { BrandMark, Display, RichText, serifStyle, useCurrentFrame, useFormat } from "./primitives";
import { LimeFill } from "./elements";
import { Highlight } from "./motions";
import { color, displayType, ease, font, SITE } from "./tokens";

/**
 * Recursos de inicio, retención y cierre inspirados en lo que repiten los
 * videos cortos que funcionan (gancho en 0–3 s sin intro lenta, golpe visual en
 * el primer segundo, cambios de encuadre, barra de progreso, CTA corto al
 * final), reinterpretados con la marca: expo-out, máscaras, lima escaso,
 * esquinas rectas. Ninguno impone guion: son piezas.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const useP = (delay: number, duration: number, easing = ease.outExpo) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], { ...clamp, easing });
};
const disp = (size: number): React.CSSProperties => ({
  fontFamily: font.display,
  fontWeight: displayType.weight,
  fontVariationSettings: `"wdth" ${displayType.width}`,
  fontSize: size,
  lineHeight: 0.9,
  letterSpacing: displayType.tracking,
  textTransform: displayType.uppercase ? "uppercase" : "none",
  color: color.ink,
});
const mono = (size: number, c: string = color.muted): React.CSSProperties => ({
  fontFamily: font.mono,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: c,
});

/* ================================================================== */
/* INICIO                                                              */
/* ================================================================== */

/**
 * Gancho palabra a palabra: cada palabra entra de golpe (escala 1.08→1 en
 * 6 frames, sin rebote), al ritmo de la voz. `*palabra*` = serif. Dura palabras × perWord.
 */
export const HookWords: React.FC<{ text: string; size?: number; delay?: number; perWord?: number }> = ({ text, size, delay = 0, perWord = 5 }) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const s = size ?? f.display;
  const words = text.match(/\*[^*]+\*|\S+/g) ?? [];
  return (
    <div style={{ ...disp(s), display: "flex", flexWrap: "wrap", columnGap: "0.25em", rowGap: "0.05em" }}>
      {words.map((w, i) => {
        const t = frame - delay - i * perWord;
        const p = interpolate(t, [0, 6], [0, 1], { ...clamp, easing: ease.outExpo });
        return (
          <span key={i} style={{ display: "inline-block", opacity: t >= 0 ? 1 : 0, transform: `scale(${1.08 - 0.08 * p}) translateY(${(1 - p) * 8}%)`, transformOrigin: "left bottom" }}>
            <RichText text={w} />
          </span>
        );
      })}
    </div>
  );
};

/** Gancho "POV:" (o cualquier etiqueta): la etiqueta se escribe en mono lima y el titular sube. ~1.2 s */
export const LabelHook: React.FC<{ label?: string; lines: string[]; delay?: number; size?: number }> = ({ label = "POV:", lines, delay = 0, size }) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const n = Math.min(label.length, Math.max(0, Math.floor((frame - delay) / 1.5)));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: f.mono }}>
      <div style={mono(f.mono * 1.4, color.signal)}>{label.slice(0, n)}</div>
      <Display lines={lines.map((l) => l.toUpperCase().replace(/\*([^*]+)\*/g, (_, w: string) => `*${w.toLowerCase()}*`))} delay={delay + label.length * 1.5} size={size} />
    </div>
  );
};

/** Gancho de lista ("5 cosas que…"): número gigante en contorno que se rellena, y el texto al lado. ~1.3 s */
export const ListHook: React.FC<{ count: number | string; text: string; delay?: number; size?: number }> = ({ count, text, delay = 0, size }) => {
  const f = useFormat();
  const big = size ?? f.display * 3;
  const appear = useP(delay, 24);
  const fill = useP(delay + 14, 18);
  const txt = useP(delay + 10, 26);
  return (
    <div style={{ display: "flex", flexDirection: f.name === "landscape" ? "row" : "column", alignItems: f.name === "landscape" ? "center" : "flex-start", gap: f.mono * 1.5 }}>
      <div
        style={{
          ...disp(big),
          lineHeight: 0.8,
          letterSpacing: "-0.06em",
          color: `rgba(237,235,230,${fill})`,
          WebkitTextStroke: `2px ${fill > 0.5 ? color.ink : color.lineFocus}`,
          opacity: appear,
          transform: `translateY(${(1 - appear) * 30}px)`,
        }}
      >
        {count}
      </div>
      <div style={{ ...disp(f.display * 0.62), opacity: txt, transform: `translateY(${(1 - txt) * 24}px)`, maxWidth: "12ch" }}>
        <RichText text={text.toUpperCase().replace(/\*([^*]+)\*/g, (_, w: string) => `*${w.toLowerCase()}*`)} />
      </div>
    </div>
  );
};

/**
 * Golpe de marca de menos de 1 s para abrir: barrido lima de izquierda a
 * derecha que destapa el símbolo D·Cursor. Ocupa toda la pantalla. 24 frames.
 */
export const IntroFlash: React.FC<{ delay?: number; size?: number }> = ({ delay = 0, size }) => {
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame - delay;
  const left = interpolate(t, [10, 20], [0, 100], { ...clamp, easing: ease.inOutQuart });
  const right = interpolate(t, [0, 10], [100, 0], { ...clamp, easing: ease.inOutQuart });
  const mark = interpolate(t, [10, 22], [0, 1], { ...clamp, easing: ease.outExpo });
  return (
    <AbsoluteFill style={{ backgroundColor: color.paper, alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.9 + 0.1 * mark})`, opacity: t >= 10 ? 1 : 0 }}>
        <BrandMark size={size ?? Math.round(Math.min(f.width, f.height) * 0.28)} />
      </div>
      <AbsoluteFill style={{ backgroundColor: color.signal, clipPath: `inset(0 ${right}% 0 ${left}%)`, opacity: t >= 0 && t < 20 ? 1 : 0 }} />
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* RETENCIÓN (durante el video)                                        */
/* ================================================================== */

/** Barra de progreso lima del ancho del video (arriba o abajo). Avanza de `delay` al final. */
export const ProgressBar: React.FC<{ position?: "top" | "bottom"; thickness?: number; delay?: number; track?: boolean }> = ({
  position = "top",
  thickness = 8,
  delay = 0,
  track = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [delay, durationInFrames - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: position === "top" ? "flex-start" : "flex-end", pointerEvents: "none" }}>
      <div style={{ height: thickness, backgroundColor: track ? color.line : "transparent" }}>
        <div style={{ height: "100%", width: `${p * 100}%`, backgroundColor: color.signal }} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Punch-in de corte (jump-cut): alterna entre encuadre normal y acercado en
 * los frames de `at` (in, out, in…). Envuelve cualquier cosa: cámara, pantalla, texto.
 */
export const PunchZoom: React.FC<{ at: number[]; amount?: number; origin?: string; children: React.ReactNode }> = ({ at, amount = 1.15, origin = "50% 40%", children }) => {
  const frame = useCurrentFrame();
  let s = 1;
  at.forEach((a, i) => {
    const target = i % 2 === 0 ? amount : 1;
    const from = i % 2 === 0 ? 1 : amount;
    if (frame >= a) s = interpolate(frame, [a, a + 5], [from, target], { ...clamp, easing: ease.outExpo });
  });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

/**
 * Cámara sobre una grabación de pantalla: se desplaza y acerca a puntos
 * (coordenadas 0–1) en los frames indicados, con curva in-out. Sin bordes vacíos.
 */
export type FocusKey = { at: number; x: number; y: number; scale: number };
export const ZoomFocus: React.FC<{ keys: FocusKey[]; children: React.ReactNode; duration?: number }> = ({ keys, children, duration = 18 }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const list = [{ at: 0, x: 0.5, y: 0.5, scale: 1 }, ...keys].sort((a, b) => a.at - b.at);
  let cur = list[0];
  for (let i = 1; i < list.length; i++) {
    const k = list[i];
    if (frame < k.at) break;
    const p = interpolate(frame, [k.at, k.at + duration], [0, 1], { ...clamp, easing: ease.inOutQuart });
    cur = { at: k.at, x: cur.x + (k.x - cur.x) * p, y: cur.y + (k.y - cur.y) * p, scale: cur.scale + (k.scale - cur.scale) * p };
  }
  const s = cur.scale;
  const tx = Math.min(0, Math.max(W - W * s, W / 2 - cur.x * W * s));
  const ty = Math.min(0, Math.max(H - H * s, H / 2 - cur.y * H * s));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Señala una zona (coordenadas 0–1): oscurece el resto, marco lima que se dibuja y etiqueta mono. */
export const Spotlight: React.FC<{ x: number; y: number; w: number; h: number; label?: string; delay?: number; outAt?: number }> = ({ x, y, w, h, label, delay = 0, outAt }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const f = useFormat();
  const p = useP(delay, 16);
  const out = outAt === undefined ? 1 : interpolate(frame, [outAt, outAt + 8], [1, 0], clamp);
  const box = { left: x * W, top: y * H, width: w * W, height: h * H };
  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: "none" }}>
      {/* Velo: un rectángulo transparente con un contorno enorme de tinta al 70 %. */}
      <div style={{ position: "absolute", ...box, boxShadow: `0 0 0 9999px rgba(11,11,10,${0.7 * p})` }} />
      <div style={{ position: "absolute", ...box, border: `4px solid ${color.signal}`, clipPath: `inset(0 ${(1 - p) * 100}% ${(1 - p) * 100}% 0)` }} />
      {label ? (
        <div style={{ position: "absolute", left: box.left, top: box.top - f.mono * 2.2, ...mono(f.mono, color.signalInk), backgroundColor: color.signal, padding: "6px 12px", opacity: p }}>{label}</div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Antes / después: una línea lima barre de izquierda a derecha descubriendo el "después". ~1.3 s */
export const BeforeAfter: React.FC<{ before: React.ReactNode; after: React.ReactNode; delay?: number; duration?: number; labels?: [string, string] }> = ({
  before,
  after,
  delay = 0,
  duration = 40,
  labels = ["Antes", "Después"],
}) => {
  const f = useFormat();
  const pos = useP(delay, duration, ease.inOutQuart) * 100;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill>{before}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{after}</AbsoluteFill>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 4, marginLeft: -2, backgroundColor: color.signal, opacity: pos > 0 && pos < 100 ? 1 : 0 }} />
      <div style={{ position: "absolute", top: f.safe.top, right: f.safe.right, ...mono(f.mono, color.ink), backgroundColor: color.paper, padding: "6px 12px", opacity: pos < 95 ? 1 : 0 }}>{labels[0]}</div>
      <div style={{ position: "absolute", top: f.safe.top, left: f.safe.left, ...mono(f.mono, color.signalInk), backgroundColor: color.signal, padding: "6px 12px", opacity: pos > 5 ? 1 : 0 }}>{labels[1]}</div>
    </AbsoluteFill>
  );
};

/** Etiqueta de paso "02/05 — Label" para videos por pasos o listas. Entra con barrido. */
export const StepTag: React.FC<{ current: number; total: number; label?: string; delay?: number }> = ({ current, total, label, delay = 0 }) => {
  const f = useFormat();
  const p = useP(delay, 18);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "10px 16px", backgroundColor: color.paper, border: `2px solid ${color.lineFocus}`, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
      <span style={mono(f.mono * 1.1, color.signal)}>{`${pad(current)}/${pad(total)}`}</span>
      {label ? <span style={mono(f.mono * 1.1, color.ink)}>{`— ${label}`}</span> : null}
    </div>
  );
};

/**
 * Terminal: comandos que se escriben (prompt lima) y salidas que aparecen al
 * terminar cada uno. Muy usado en videos de programación.
 */
export type TermLine = { cmd?: string; out?: string };
export const Terminal: React.FC<{ lines: TermLine[]; title?: string; delay?: number; cps?: number; size?: number }> = ({ lines, title = "zsh", delay = 0, cps = 32, size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFormat();
  const s = size ?? (f.name === "landscape" ? 30 : 28);
  const perChar = fps / cps;
  let t = delay;
  const sched = lines.map((l) => {
    const start = t;
    const typed = l.cmd ? l.cmd.length * perChar : 0;
    const outAt = start + typed + (l.cmd ? 6 : 0);
    t = outAt + (l.out ? 8 : 0);
    return { ...l, start, outAt };
  });
  const active = sched.findIndex((l) => frame < l.outAt);
  return (
    <div style={{ backgroundColor: color.surface, border: `2px solid ${color.line}`, fontFamily: font.mono, fontSize: s, lineHeight: 1.55 }}>
      <div style={{ height: 44, borderBottom: `2px solid ${color.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: 12, height: 12, backgroundColor: color.lineFocus }} />
        ))}
        <span style={{ ...mono(18, color.subtle), marginLeft: 12 }}>{title}</span>
      </div>
      <div style={{ padding: "24px 28px", whiteSpace: "pre-wrap" }}>
        {sched.map((l, i) => {
          if (frame < l.start) return null;
          const n = l.cmd ? Math.min(l.cmd.length, Math.floor((frame - l.start) / perChar)) : 0;
          const typing = i === active || (active === -1 && i === sched.length - 1);
          return (
            <div key={i}>
              {l.cmd !== undefined ? (
                <div style={{ color: color.ink }}>
                  <span style={{ color: color.signal }}>$ </span>
                  {l.cmd.slice(0, n)}
                  {typing && frame < l.outAt ? <span style={{ display: "inline-block", width: "0.6em", height: "1em", verticalAlign: "-0.15em", backgroundColor: color.signal }} /> : null}
                </div>
              ) : null}
              {l.out && frame >= l.outAt ? <div style={{ color: color.muted }}>{l.out}</div> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================== */
/* CIERRE                                                              */
/* ================================================================== */

/** CTA de seguir: símbolo, frase con palabra serif, usuario en mono y botón que se rellena de lima. ~1.5 s */
export const FollowCTA: React.FC<{ text?: string; handle?: string; button?: string; delay?: number }> = ({
  text = "Sígueme para *más*",
  handle = SITE.handle,
  button = "Seguir",
  delay = 0,
}) => {
  const f = useFormat();
  const frame = useCurrentFrame();
  const m = useP(delay, 20);
  const n = Math.min(handle.length, Math.max(0, Math.floor((frame - delay - 16) / 1.2)));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: f.mono * 1.6, alignItems: "flex-start" }}>
      <div style={{ opacity: m, transform: `translateY(${(1 - m) * 20}px)` }}>
        <BrandMark size={f.display * 0.9} blinkFrom={delay + 20} />
      </div>
      <Display lines={[text.toUpperCase().replace(/\*([^*]+)\*/g, (_, w: string) => `*${w.toLowerCase()}*`)]} delay={delay + 6} size={f.display * 0.8} />
      <div style={mono(f.mono * 1.3, color.ink)}>{handle.slice(0, n)}</div>
      <LimeFill delay={delay + 30}>{`${button} ↗`}</LimeFill>
    </div>
  );
};

/**
 * Cierre de una sola acción: marca + la pregunta o la petición (una) + el usuario como firma, sin botón.
 * Reemplaza a FollowCTA en la plantilla `cta` (directiva 2026-12-06: prohibido "sígueme" y CTA doble).
 */
export const ActionCTA: React.FC<{ text: string; handle?: string; delay?: number }> = ({ text, handle = SITE.handle, delay = 0 }) => {
  const f = useFormat();
  const m = useP(delay, 20);
  const h = useP(delay + 18, 20);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: f.mono * 1.6, alignItems: "flex-start" }}>
      <div style={{ opacity: m, transform: `translateY(${(1 - m) * 20}px)` }}>
        <BrandMark size={f.display * 0.9} blinkFrom={delay + 20} />
      </div>
      <Display lines={[text.toUpperCase().replace(/\*([^*]+)\*/g, (_, w: string) => `*${w.toLowerCase()}*`)]} delay={delay + 6} size={f.display * 0.8} />
      <div style={{ ...mono(f.mono * 1.1, color.muted), opacity: h }}>{handle}</div>
    </div>
  );
};

/** "Comenta X y te envío…": palabra clave con banda lima. Patrón de CTA muy usado. ~1.2 s */
export const CommentPrompt: React.FC<{ keyword: string; label?: string; sub?: string; delay?: number }> = ({ keyword, label = "Comenta", sub, delay = 0 }) => {
  const f = useFormat();
  const a = useP(delay, 18);
  const c = useP(delay + 22, 24);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: f.mono * 1.4, alignItems: "flex-start" }}>
      <div style={{ ...mono(f.mono * 1.3, color.muted), opacity: a }}>{label}</div>
      <Highlight display size={f.display * 0.95} delay={delay + 8}>{keyword.toUpperCase()}</Highlight>
      {sub ? <div style={{ ...serifStyle, fontSize: f.lede * 1.3, color: color.ink, opacity: c, transform: `translateY(${(1 - c) * 16}px)` }}>{sub}</div> : null}
    </div>
  );
};

/**
 * Pantalla final de YouTube (1920×1080, 5–20 s): deja libres las zonas donde
 * YouTube coloca los videos sugeridos y el botón de suscripción (marcos de
 * guía). `guides={false}` para el render final si no quieres los marcos.
 */
export const EndScreenYouTube: React.FC<{ title?: string; url?: string; delay?: number; guides?: boolean }> = ({
  title = "Sigue *viendo*",
  url = SITE.url,
  delay = 0,
  guides = true,
}) => {
  const frame = useCurrentFrame();
  const p = useP(delay, 24);
  const g = useP(delay + 10, 20);
  const slot = (left: number, top: number, w: number, h: number, round = false) => (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: w,
        height: h,
        border: guides ? `2px dashed ${color.lineFocus}` : "none",
        borderRadius: round ? "50%" : 0,
        backgroundColor: color.surface,
        clipPath: `inset(${(1 - g) * 100}% 0 0 0)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ backgroundColor: color.paper }}>
      <div style={{ position: "absolute", left: 120, top: 120, display: "flex", flexDirection: "column", gap: 36, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
        <BrandMark size={120} blinkFrom={delay + 20} />
        <Display lines={[title.toUpperCase().replace(/\*([^*]+)\*/g, (_, w: string) => `*${w.toLowerCase()}*`)]} delay={delay + 4} size={110} cursor />
        <div style={mono(24, color.muted)}>{url}</div>
      </div>
      {/* Zonas de elementos de YouTube: 2 videos y suscripción */}
      {slot(1040, 150, 760, 428)}
      {slot(1040, 618, 760, 428 * 0.72)}
      {slot(120, 760, 200, 200, true)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, backgroundColor: color.line }}>
        <div style={{ height: "100%", width: `${Math.min(1, Math.max(0, (frame - delay) / 30)) * 100}%`, backgroundColor: color.signal }} />
      </div>
    </AbsoluteFill>
  );
};
