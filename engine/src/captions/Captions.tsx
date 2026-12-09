import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, Sequence, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import { brand, color, displayType, font, shape } from "../kit/tokens";

/**
 * Subtítulos estilo shorts. Presets medidos en 52 referencias (knowledge/subtitulos.md):
 *  - karaoke : 2–4 palabras, activa en color de acento (por defecto anterior).
 *  - keyword : A. karaoke arriba (~0,18 H); dichas/pendientes en gris, activa en blanco;
 *              palabras clave (*x* en el guion) en caja del color de acento.
 *  - word    : B. una palabra por página, MAYÚS cursiva con contorno grueso (~0,62 H).
 *  - phrase  : C. frase acumulada pequeña (diálogos 0,30 H / neón 0,65 H).
 *  - block   : frase completa en bloque.
 * Las palabras clave llegan marcadas desde tts.py con el separador invisible U+2063.
 */
export type CaptionStyle = "karaoke" | "keyword" | "word" | "phrase" | "block" | "none";
export type CaptionPos = "top" | "upper-middle" | "middle" | "lower" | "body";
export const KEY_MARK = "⁣";

const pick = (k: string | undefined, fallback: string) => (k && k in color ? (color as Record<string, string>)[k] : k) ?? fallback;

type Tok = { text: string; fromMs: number; toMs: number };

type PageT = { startMs: number; durationMs: number; tokens: Tok[] };

/**
 * Agrupa palabras en páginas: máx. maxWords y maxMs por página, y corta siempre
 * en pausas entre frases (hueco > 220 ms), para no mezclar el final de una frase
 * con el inicio de la siguiente.
 */
export const paginate = (captions: Caption[], maxWords: number, maxMs: number): PageT[] => {
  const pages: PageT[] = [];
  let cur: Tok[] = [];
  const flush = () => {
    if (!cur.length) return;
    pages.push({ startMs: cur[0].fromMs, durationMs: cur[cur.length - 1].toMs - cur[0].fromMs, tokens: cur });
    cur = [];
  };
  captions.forEach((c, i) => {
    const prev = captions[i - 1];
    const gap = prev ? c.startMs - prev.endMs : 0;
    if (cur.length && (cur.length >= maxWords || c.endMs - cur[0].fromMs > maxMs || gap > 220)) flush();
    cur.push({ text: cur.length ? c.text : c.text.replace(/^\s+/, ""), fromMs: c.startMs, toMs: c.endMs });
  });
  flush();
  return pages;
};

/**
 * Banda vertical de subtítulos de la escena activa (fracción de alto) o null si la escena no los lleva.
 * El encuadre (Stage/framing) la usa para que cara y torso queden siempre por encima.
 */
export const CaptionBandContext = React.createContext<[number, number] | null>(null);

/**
 * Posición única (directiva 2026-12-06): debajo del torso del personaje, en la zona segura central-baja,
 * por encima de la interfaz inferior de TikTok/Reels/Shorts. Las posiciones antiguas se ignoran.
 */
const POSICION: CaptionPos = "lower";
/** Placa de subtítulos sobre superficies: opuesta al texto (casi negra si el texto es claro, papel si es oscuro). */
const plateFor = (text: string): string => {
  const m = /^#?([0-9a-f]{6})/i.exec(text.trim());
  if (!m) return "rgba(12,12,16,0.82)";
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.5 ? "rgba(12,12,16,0.82)" : "rgba(250,248,242,0.92)";
};


const Page: React.FC<{ tokens: Tok[]; startMs: number; position: CaptionPos; mode: Exclude<CaptionStyle, "none">; ink?: string; paper?: string; plates?: [number, number][] }> = ({ tokens, startMs, position, mode, ink, paper: paperIn, plates }) => {
  const paper = paperIn ?? color.paper;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFormat();
  const cfg = brand.captions ?? {};
  const nowMs = startMs + (frame / fps) * 1000;
  const pop = interpolate(frame, [0, mode === "word" ? 3 : 4], [mode === "word" ? 0.7 : 0.86, 1], { extrapolateRight: "clamp" });
  const land = f.name === "landscape";
  const size = { karaoke: land ? 62 : 76, keyword: land ? 54 : 62, word: land ? 96 : 118, phrase: land ? 44 : 50, block: land ? 56 : 66 }[mode];
  const top = {
    top: land ? f.height * 0.08 : f.height * 0.18,
    "upper-middle": f.height * 0.3,
    middle: f.height * 0.45,
    body: land ? f.height * 0.72 : f.height * 0.62,
    lower: f.height - f.safe.bottom - size * 2.6,
  }[position];
  const accent = pick(cfg.activeColor, color.signal);
  const base = ink ?? pick(cfg.textColor, color.ink);
  const isKey = (t: string) => t.includes(KEY_MARK);
  const clean = (t: string) => t.split(KEY_MARK).join("");

  // familia tipográfica por modo
  const fam = mode === "word" || mode === "karaoke" ? (cfg.font === "mono" ? font.mono : cfg.font === "body" ? font.body : font.display) : font.body;
  const upper = mode === "word" ? true : mode === "karaoke" ? cfg.uppercase ?? displayType.uppercase : false;
  const outline = mode === "word" ? Math.max(cfg.outline ?? 10, 12) : mode === "karaoke" ? cfg.outline ?? 10 : 0;
  // sobre superficies físicas el subtítulo cae en la mesa (clara o con textura): placa oscura detrás, siempre legible
  const onSurface = !!plates?.some(([a, b]) => nowMs >= a && nowMs < b);
  const plate = onSurface && !outline;
  const boxedPage = (mode === "karaoke" && !!cfg.background) || plate;
  // modo word: una palabra larga ("HAMBURGUESERÍA") no puede salirse del cuadro → encoge hasta caber
  const longest = Math.max(1, ...tokens.map((t) => clean(t.text).trim().length));
  const fit = mode === "word" ? Math.min(size, (f.width - f.safe.left - f.safe.right - outline * 2) / (longest * 0.66)) : size;

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top, left: f.safe.left, right: f.safe.right, display: "flex", justifyContent: "center", transform: `scale(${pop})` }}>
        <div
          style={{
            fontFamily: fam,
            fontWeight: mode === "word" || mode === "karaoke" ? (cfg.font === "body" ? 800 : displayType.weight) : 700,
            fontStyle: mode === "word" ? "italic" : "normal",
            fontVariationSettings: `"wdth" ${Math.min(displayType.width, 112)}`,
            fontSize: fit,
            lineHeight: mode === "keyword" || mode === "phrase" ? 1.25 : 1.02,
            letterSpacing: mode === "word" ? "-0.01em" : "-0.015em",
            textTransform: upper ? "uppercase" : "none",
            textAlign: "center",
            whiteSpace: "pre-wrap",
            WebkitTextStroke: outline ? `${outline}px ${paper}` : undefined,
            paintOrder: "stroke fill",
            textShadow: outline || plate ? undefined : "0 3px 12px rgba(0,0,0,0.55)",
            background: plate ? plateFor(base) : boxedPage ? paper : undefined,
            boxShadow: plate ? "0 8px 24px rgba(0,0,0,0.35)" : undefined,
            padding: boxedPage ? "10px 22px" : undefined,
            borderRadius: boxedPage ? shape.radius : undefined,
          }}
        >
          {tokens.map((t, i) => {
            const on = nowMs >= t.fromMs && nowMs < t.toMs;
            const said = nowMs >= t.toMs;
            const txt = clean(t.text);
            if (mode === "word") return <span key={i} style={{ color: isKey(t.text) ? accent : base }}>{txt.trim()}</span>;
            if (mode === "keyword" || mode === "phrase") {
              const key = isKey(t.text);
              const lead = txt.startsWith(" ") ? " " : "";
              const c = key ? color.signalInk : on ? base : said ? `${base}` : `${base}66`;
              return (
                <React.Fragment key={i}>
                  {lead}
                  <span
                    style={{
                      color: key ? c : on ? base : said && mode === "phrase" ? base : `${base}80`,
                      background: key ? accent : undefined,
                      padding: key ? "0 0.18em" : undefined,
                      borderRadius: key ? Math.min(shape.radius, 8) : undefined,
                      fontWeight: on || key ? 800 : 600,
                    }}
                  >
                    {txt.trimStart()}
                  </span>
                </React.Fragment>
              );
            }
            return (
              <span key={i} style={{ color: on || isKey(t.text) ? accent : base }}>
                {txt}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Franja vertical (fracciones 0–1 de la altura) que ocupan los subtítulos con 2 líneas,
 * para que popups y otros elementos la esquiven. null si no hay subtítulos.
 */
export const captionBand = (style: CaptionStyle | undefined, position: CaptionPos | undefined, land: boolean, height: number, safeBottom: number): [number, number] | null => {
  const cfg = brand.captions ?? {};
  const mode = (style ?? (cfg.style as CaptionStyle | undefined) ?? "karaoke") as CaptionStyle;
  if (mode === "none") return null;
  void position; // compat: las posiciones antiguas del storyboard o del brand pack ya no aplican
  const pos = POSICION;
  const size = { karaoke: land ? 62 : 76, keyword: land ? 54 : 62, word: land ? 96 : 118, phrase: land ? 44 : 50, block: land ? 56 : 66 }[mode];
  const lh = mode === "keyword" || mode === "phrase" ? 1.25 : 1.02;
  const top = { top: land ? height * 0.08 : height * 0.18, "upper-middle": height * 0.3, middle: height * 0.45, body: land ? height * 0.72 : height * 0.62, lower: height - safeBottom - size * 2.6 }[pos];
  const lines = mode === "word" ? 1 : mode === "phrase" ? 3 : 2;
  return [(top - 20) / height, (top + size * lh * lines + 30) / height];
};

/** ink/paper: colores de subtítulo según la variante visual (p. ej. marca-claro invierte tinta y fondo). */
/** plates: tramos [ms inicio, ms fin) con superficie física: ahí el subtítulo va sobre placa. */
export const Captions: React.FC<{ captions: Caption[]; position?: CaptionPos; style?: CaptionStyle; ink?: string; paper?: string; plates?: [number, number][] }> = ({ captions, position, style, ink, paper, plates }) => {
  const { fps } = useVideoConfig();
  const cfg = brand.captions ?? {};
  const mode = (style ?? (cfg.style as CaptionStyle | undefined) ?? "karaoke") as CaptionStyle;
  const maxWords = cfg.maxWordsPerPage ?? 3;
  const [words, ms] = ({ karaoke: [maxWords, 1400], keyword: [6, 2400], word: [1, 1000], phrase: [9, 3600], block: [8, 3000], none: [1, 1] } as const)[mode];
  const pages = useMemo(() => paginate(captions, words, ms), [captions, words, ms]);
  if (mode === "none" || !captions.length) return null;
  // la posición del brand pack aplica a los modos clásicos; los presets A/B/C traen la medida en referencias
  void position; // compat: las posiciones antiguas del storyboard o del brand pack ya no aplican
  const pos = POSICION;
  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const endMs = next ? Math.min(next.startMs, page.startMs + page.durationMs + 400) : page.startMs + page.durationMs + 400;
        const dur = Math.max(1, Math.round(((endMs - page.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page tokens={page.tokens} startMs={page.startMs} position={pos} mode={mode} ink={ink} paper={paper} plates={plates} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
