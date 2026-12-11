import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import "./kit/fonts";
import { BrandMark, Grain, useCurrentFrame, useFormat } from "./kit/primitives";
import { ProgressBar } from "./kit/viral";
import { brand, color, font, SITE } from "./kit/tokens";
import { StoryboardSchema, type Scene, type Storyboard } from "./storyboard";
import { getStyle, resolveColor, type VisualStyle } from "./styles";
import { Camera } from "./camera";
import { Captions, CaptionBandContext, captionBand } from "./captions/Captions";
import { TEMPLATES } from "./scenes";
import { buzz, darker, displayCss, Icon, monoCss } from "./scenes/common";
import { useGsap } from "./anim/gsap";
import { isSurface, useSheetTransform, SurfaceContext, SurfaceSheet, surfaceInfo, surfaceStyle } from "./scenes/surfaces";
import { VoiceContext, type VoiceWord } from "./voice-context";
import { KEY_MARK } from "./captions/Captions";
import { RouteHud } from "./RouteHud";

export type VideoProps = {
  storyboard: Storyboard;
  /** Subtítulos palabra a palabra (formato @remotion/captions), los genera scripts/tts.py. */
  captions?: Caption[];
  /** Brand pack: lo lee kit/tokens vía getInputProps(); aquí solo viaja en props. */
  brand?: unknown;
};

const TRANS = 8;

/** Plantillas donde el texto en pantalla ya dice lo mismo que la voz: sin subtítulos (salvo props.captions = true). */
const NO_CAPTIONS = new Set<Scene["template"]>(["hook", "kinetic", "cta", "title-card", "quote"]);

/** Cuadros de solapamiento del fundido cruzado (la escena anterior sigue debajo). */
const XF = 12;

/** Plantillas de marca: se pintan con colores de marca, no del estilo ilustrado. */
const sceneHasCaptions = (sc: Scene) => {
  const c = (sc.props as Record<string, unknown>).captions;
  return c === true || (c !== false && !NO_CAPTIONS.has(sc.template));
};
const BRAND_TEMPLATES = new Set<Scene["template"]>(["code", "cta", "title-card"]);

const TransitionIn: React.FC<{ kind: Scene["transitionIn"]; focus?: Scene["focus"]; children: React.ReactNode }> = ({ kind, focus, children }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = interpolate(frame, [0, kind === "crossfade" || kind === "fade" ? XF : TRANS], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (kind === "cut" || k >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const style: React.CSSProperties = {};
  switch (kind) {
    // fade = fundido cruzado: la escena anterior sigue debajo (nunca se ve el fondo vacío ni negro)
    case "fade":
    case "crossfade": style.opacity = k; break;
    case "slide": style.transform = `translateX(${(1 - k) * width}px)`; break;
    case "whip": style.transform = `translateX(${(1 - k) * width * 0.6}px)`; style.filter = `blur(${(1 - k) * 24}px)`; break;
    case "zoom": style.transform = `scale(${1.25 - 0.25 * k})`; style.opacity = k; break;
    case "wipe": style.clipPath = `inset(0 ${(1 - k) * 100}% 0 0)`; break;
    case "curtain": style.clipPath = `inset(${(1 - k) * 50}% 0 ${(1 - k) * 50}% 0)`; break;
    // iris: círculo que se abre desde el punto de interés (focus)
    case "iris": style.clipPath = `circle(${k * 120}% at ${(focus?.x ?? 0.5) * 100}% ${(focus?.y ?? 0.45) * 100}%)`; break;
    // match: entra desde un acercamiento al mismo punto donde estaba el sujeto anterior (sin fundido)
    case "match": style.transform = `scale(${1.6 - 0.6 * k})`; style.transformOrigin = `${(focus?.x ?? 0.5) * 100}% ${(focus?.y ?? 0.45) * 100}%`; break;
  }
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

const Overlay: React.FC<{ overlay: NonNullable<Scene["overlay"]>; style: VisualStyle }> = ({ overlay, style }) => {
  const f = useFormat();
  const frame = useCurrentFrame();
  // visible desde el frame 0 (gancho textual en el primer cuadro): entra con un pop de escala, no con fundido
  const k = interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // top: bajo el handle de la marca; bottom: por encima de la banda de subtítulos (debajo del torso)
  const top = overlay.position === "top" ? f.safe.top + 90 : overlay.position === "center" ? f.height * 0.45 : f.name === "landscape" ? f.height - f.safe.bottom - 120 : f.height * 0.6;
  const partes = overlay.text.split(/(\*[^*]+\*)/).filter(Boolean);
  return (
    <div style={{ position: "absolute", top, left: f.safe.left, right: f.safe.right, textAlign: "center", transform: `scale(${1.12 - 0.12 * k})` }}>
      {/* énfasis invertido (fondo oscuro, texto acento): nunca acento sobre acento (knowledge/color.md §1) */}
      <span style={{ ...displayCss(f.name === "landscape" ? 64 : 70, darker(style.bgTop, style.ink)), background: style.palette[0], padding: "6px 20px", borderRadius: 12, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", lineHeight: 1.25 }}>
        {partes.map((x, i) => (x.startsWith("*") ? <span key={i} style={{ color: style.palette[0], background: darker(style.bgTop, style.ink), padding: "0 12px", borderRadius: 8 }}>{x.slice(1, -1)}</span> : <React.Fragment key={i}>{x}</React.Fragment>))}
      </span>
    </div>
  );
};

/** Ícono/chip/sello que salta sincronizado con una palabra. */
const Popup: React.FC<{ p: NonNullable<Scene["popups"]>[number]; style: VisualStyle; frames: number; band: [number, number] | null }> = ({ p, style, frames, band }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const f = useFormat();
  const t0 = p.at * fps;
  const t1 = p.until !== undefined ? p.until * fps : frames;
  // GSAP: entra con rebote elástico y sale encogiéndose (línea de tiempo pausada, movida por el cuadro)
  const g = useGsap(() => ({ k: { s: 0, out: 1 } }), (tl, v) => {
    tl.to(v.k, { s: 1, duration: 0.55, ease: "elastic.out(1, 0.55)" }, p.at);
    tl.to(v.k, { out: 0, duration: 0.2, ease: "power2.in" }, Math.max(p.at + 0.55, t1 / fps - 0.2));
  }, [p.at, t1, fps]);
  if (frame < t0 || frame >= t1) return null;
  const s = g.k.s;
  const out = g.k.out;
  const accent = resolveColor(p.color) ?? style.palette[0];
  const base = (f.name === "landscape" ? 46 : 54) * p.size;
  const [bx, br] = p.shake ? buzz((frame - t0) / fps, frame) : [0, 0]; // vibra junto con el sonido
  const rot = (p.rotate ?? (p.kind === "stamp" && !p.role ? -8 : 0)) + br;
  // esquiva la franja de subtítulos: si se solapa, baja (o sube) el popup fuera de ella
  const textW = (p.text?.length ?? 0) * base * 0.62 + (p.icon ? base * 1.4 : 0);
  const half = ((p.kind === "icon" || (!p.text && p.icon) ? base * 1.15 : base * 0.85) + (p.kind === "stamp" ? textW * 0.5 * Math.sin((8 * Math.PI) / 180) : 0)) / height;
  let y = p.y;
  if (band && y + half > band[0] && y - half < band[1]) {
    const below = band[1] + half + 0.01;
    const above = band[0] - half - 0.01;
    y = below <= 0.9 ? below : above;
  }
  const box = { position: "absolute" as const, left: p.x * width, top: y * height, transform: `translate(calc(-50% + ${bx}px), -50%) scale(${s * out}) rotate(${rot}deg)`, display: "flex", alignItems: "center", gap: 14 };
  if (p.kind === "tag" && p.text) {
    // etiqueta de precio: cuelga de un hilo que viene de arriba, se mece y se voltea en `flip` (frente → reverso)
    const paper = style.ink === darker(style.bgTop, style.ink) ? style.bgTop : style.ink;
    const inkT = darker(style.bgTop, style.ink);
    const tw = width * 0.62 * p.size;
    const th = tw * 0.62;
    const ft = p.flip !== undefined ? (frame - t0) / fps - (p.flip - p.at) : -1;
    const fk = interpolate(ft, [0, 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const backSide = fk > 0.5;
    const sx = Math.abs(Math.cos(fk * Math.PI));
    const swing = Math.sin((frame - t0) / 9) * 6 * Math.exp(-(frame - t0) / 40) + (fk > 0 && fk < 1 ? Math.sin(fk * Math.PI) * 4 : 0);
    const ty = Math.max(0.12, Math.min(y, (band ? band[0] : 0.85) - th / height / 2 - 0.02));
    const txt = backSide ? p.back ?? p.text : p.text;
    const longest = Math.max(...txt.split(" ").map((x) => x.length));
    const fs = Math.min(th * (txt.length > 12 ? 0.2 : 0.28), (tw * 0.86) / Math.max(5, longest) / 0.78);
    return (
      <div style={{ position: "absolute", left: p.x * width - tw / 2, top: ty * height - th / 2, width: tw, height: th, transform: `scale(${s * out}) rotate(${(p.rotate ?? 0) + swing}deg)`, transformOrigin: "50% -40%" }}>
        <svg width={tw} height={th * 1.6} style={{ position: "absolute", left: 0, top: -th * 0.6, overflow: "visible" }}>
          <path d={`M${tw / 2},${-height} L${tw / 2},${th * 0.6 + th * 0.16}`} stroke={style.ink} strokeOpacity={0.75} strokeWidth={4} />
        </svg>
        <div style={{ position: "absolute", inset: 0, transform: `scaleX(${Math.max(0.02, sx)})` }}>
          <svg width={tw} height={th} style={{ position: "absolute", inset: 0 }}>
            <path d={`M${tw * 0.18},0 H${tw * 0.82} L${tw},${th * 0.22} V${th} H0 V${th * 0.22} Z`} fill={backSide ? accent : paper} stroke={inkT} strokeWidth={6} />
            <path d={`M${tw * 0.06},${th * 0.3} H${tw * 0.94}`} stroke={backSide ? inkT : accent} strokeWidth={4} strokeDasharray="10 8" opacity={0.6} />
            <circle cx={tw / 2} cy={th * 0.16} r={th * 0.055} fill={darker(style.bgTop, style.ink)} stroke={inkT} strokeWidth={3} />
          </svg>
          <div style={{ position: "absolute", left: tw * 0.07, right: tw * 0.07, top: th * 0.34, bottom: th * 0.06, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...displayCss(fs, inkT), lineHeight: 0.95 }}>{txt}</div>
        </div>
      </div>
    );
  }
  if (p.role && p.text) {
    // jerarquía por función: el acento pesa en énfasis y llamada; dato, contexto y transición respiran
    const grow = interpolate(frame - t0, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    // placa legible en variantes claras y oscuras: fondo = el más oscuro de (fondo, tinta), texto = el otro
    const plateBg = darker(style.bgTop, style.ink);
    const plateInk = plateBg === style.bgTop ? style.ink : style.bgTop;
    const outline = { WebkitTextStroke: `0.06em ${plateBg}`, paintOrder: "stroke fill" } as React.CSSProperties;
    const icon = p.icon ? <Icon name={p.icon} size={base * 0.9} color={p.role === "contexto" ? plateInk : accent} /> : null;
    const body: Record<string, React.ReactNode> = {
      enfasis: (
        <div style={{ ...displayCss(base, plateBg), background: accent, padding: "8px 22px", borderRadius: 999, display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap" }}>{icon}{p.text}</div>
      ),
      dato: (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ ...displayCss(base * 1.9, plateInk), ...outline, whiteSpace: "nowrap" }}>{p.text}</div>
          <div style={{ height: base * 0.16, width: `${grow * 100}%`, background: accent, borderRadius: 99, marginTop: 4 }} />
        </div>
      ),
      contexto: (
        <div style={{ ...monoCss(base * 0.55, plateInk), background: plateBg, border: `2px solid ${plateInk}44`, padding: "8px 16px", borderRadius: 8, display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", opacity: 0.94 }}>{icon}{p.text}</div>
      ),
      llamada: (
        <div style={{ ...displayCss(base * 0.85, plateInk), background: plateBg, border: `5px solid ${accent}`, padding: "8px 22px", borderRadius: 14, display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap" }}>
          {icon ?? <Icon name="arrow-right" size={base * 0.8} color={accent} />}{p.text}
        </div>
      ),
      transicion: (
        <div style={{ fontFamily: font.serif, fontStyle: "italic", fontSize: base * 1.25, color: plateInk, ...outline, whiteSpace: "nowrap", opacity: grow }}>{p.text}</div>
      ),
    };
    return <div style={box}>{body[p.role]}</div>;
  }
  return (
    <div style={box}>
      {p.kind === "icon" || (!p.text && p.icon) ? (
        <div style={{ background: darker(style.bgTop, style.ink), border: `4px solid ${accent}`, borderRadius: 999, padding: base * 0.35, display: "flex" }}>
          <Icon name={p.icon} size={base * 1.6} color={accent} />
        </div>
      ) : (
        <div
          style={{
            ...displayCss(base, p.kind === "stamp" ? accent : darker(style.bgTop, style.ink)),
            // sello: placa oscura bajo el acento (nunca lima sobre fondo claro); chip: acento con tinta oscura
            background: p.kind === "stamp" ? darker(style.bgTop, style.ink) : accent,
            border: p.kind === "stamp" ? `6px solid ${accent}` : undefined,
            padding: "8px 22px",
            borderRadius: p.kind === "stamp" ? 10 : 999,
            display: "flex",
            alignItems: "center",
            gap: 12,
            whiteSpace: "nowrap",
          }}
        >
          {p.icon && <Icon name={p.icon} size={base} color={p.kind === "stamp" ? accent : darker(style.bgTop, style.ink)} stroke={2.6} />}
          {p.text}
        </div>
      )}
    </div>
  );
};

const Watermark: React.FC = () => {
  const f = useFormat();
  return (
    <div style={{ position: "absolute", left: f.name === "landscape" ? undefined : 0, right: f.name === "landscape" ? f.safe.right : 0, top: f.name === "landscape" ? f.height - 64 : f.safe.top + 20, textAlign: f.name === "landscape" ? "right" : "center", ...monoCss(f.name === "landscape" ? 22 : 26, color.ink), opacity: 0.55, textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>
      {SITE.handle}
    </div>
  );
};

/** Firma de marca dentro de la historia: el logo aparece pegado (sticker) o firmado, con el cursor que parpadea. */
const Signature: React.FC<{ sig: NonNullable<Scene["signature"]> }> = ({ sig }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t0 = Math.round(sig.at * fps);
  const k = spring({ frame: frame - t0, fps, config: { damping: 14, stiffness: 160 } });
  if (frame < t0) return null;
  const size = 150 * sig.size;
  const sticker = sig.kind === "sticker";
  return (
    <div style={{ position: "absolute", left: sig.x * width, top: sig.y * height, transform: `translate(-50%,-50%) rotate(${sig.rotate * k}deg) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5), display: "flex", alignItems: "center", gap: size * 0.18, padding: sticker ? `${size * 0.16}px ${size * 0.24}px` : 0, background: sticker ? color.paper : "transparent", border: sticker ? `${Math.max(3, size * 0.03)}px solid ${color.ink}` : "none", borderRadius: sticker ? size * 0.12 : 0 }}>
      <BrandMark size={size * 0.62} blinkFrom={t0 + 8} />
      <div style={{ display: "flex", flexDirection: "column", gap: size * 0.04 }}>
        <div style={{ ...monoCss(size * 0.2, color.ink) }}>{SITE.handle}</div>
        {SITE.role && <div style={{ ...monoCss(size * 0.14, color.muted) }}>{SITE.role}</div>}
      </div>
    </div>
  );
};

const SceneView: React.FC<{ scene: Scene; style: VisualStyle; frames: number; words: VoiceWord[]; band: [number, number] | null }> = ({ scene, style, frames, words, band }) => {
  const { fps } = useVideoConfig();
  const Tpl = TEMPLATES[scene.template];
  const flat = BRAND_TEMPLATES.has(scene.template);
  // superficie física (pizarra, cuaderno…): mesa + hoja en perspectiva; el texto se escribe sobre la hoja
  const surfKind = (scene.props as Record<string, unknown>).surface;
  const surf = isSurface(surfKind) ? surfKind : null;
  const sStyle = surf ? surfaceStyle(style, surf) : style;
  const body = <Tpl scene={scene} style={sStyle} frames={frames} flat={flat} />;
  const sheetT = useSheetTransform();
  return (
    <VoiceContext.Provider value={{ words, sceneStart: scene.start }}>
    <SurfaceContext.Provider value={surf ? surfaceInfo(surf, style) : null}>
    <TransitionIn kind={scene.transitionIn} focus={scene.focus}>
      <Camera spec={scene.camera ?? (flat ? { move: "static", amount: 0 } : undefined)} durationInFrames={frames}>
        {surf ? (
          <>
            <SurfaceSheet kind={surf} style={style} />
            <AbsoluteFill style={{ transform: sheetT, transformOrigin: "50% 45%", paddingTop: "4%", paddingBottom: "22%" }}>{body}</AbsoluteFill>
          </>
        ) : body}
      </Camera>
      {scene.overlay && <Overlay overlay={scene.overlay} style={style} />}
      {scene.signature && <Signature sig={scene.signature} />}
      {(scene.popups ?? []).map((p, i) => (
        <Popup key={i} p={p} style={style} frames={frames} band={sceneHasCaptions(scene) ? band : null} />
      ))}
      {(scene.sfx ?? []).map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </TransitionIn>
    </SurfaceContext.Provider>
    </VoiceContext.Provider>
  );
};

/** Tinte global por acto: cada clave entra con un fundido de 0,8 s sobre la anterior. */
const Grade: React.FC<{ keys: NonNullable<Storyboard["grade"]> }> = ({ keys }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sorted = [...keys].sort((a, b) => a.at - b.at);
  const t = frame / fps;
  const i = sorted.reduce((acc, k, idx) => (k.at <= t ? idx : acc), -1);
  if (i < 0) return null;
  const cur = sorted[i];
  const prev = i > 0 ? sorted[i - 1] : null;
  const k = interpolate(t, [cur.at, cur.at + 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const resolve = (c: string) => resolveColor(c) ?? c;
  const layer = (g: typeof cur, op: number) => (
    <AbsoluteFill style={{ background: resolve(g.color), mixBlendMode: g.blend, opacity: op, pointerEvents: "none" }} />
  );
  return (
    <>
      {prev && k < 1 && layer(prev, prev.strength * (1 - k))}
      {layer(cur, cur.strength * k)}
    </>
  );
};

export const Video: React.FC<VideoProps> = ({ storyboard, captions = [] }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const sb = useMemo(() => StoryboardSchema.parse(storyboard), [storyboard]);
  const style = getStyle(sb.meta.style);
  const music = sb.audio.music;
  const visibleCaptions = useMemo(() => {
    const hidden = sb.scenes
      .filter((sc) => (sc.props as Record<string, unknown>).captions === false || (NO_CAPTIONS.has(sc.template) && (sc.props as Record<string, unknown>).captions !== true))
      .map((sc) => [sc.start * 1000, sc.end * 1000] as const);
    return captions.filter((c) => !hidden.some(([a, b]) => c.startMs >= a && c.startMs < b));
  }, [captions, sb.scenes]);
  const plates = useMemo(() => sb.scenes.filter((sc) => isSurface((sc.props as Record<string, unknown>).surface)).map((sc) => [sc.start * 1000, sc.end * 1000] as [number, number]), [sb.scenes]);
  const words = useMemo<VoiceWord[]>(() => captions.map((c) => ({ text: c.text.split(KEY_MARK).join("").trim(), startMs: c.startMs, endMs: c.endMs })), [captions]);
  const f = useFormat();
  const capMode = sb.captions.style ?? brand.captions?.style ?? "karaoke";
  const capPos = sb.captions.position ?? (f.name === "landscape" && (capMode === "karaoke" || capMode === "block") ? "lower" : undefined);
  const band = captionBand(sb.captions.style, capPos, f.name === "landscape", f.height, f.safe.bottom);
  // los subtítulos siguen la variante de la escena activa (p. ej. una escena "marca-claro" invierte tinta y fondo)
  const now = useCurrentFrame() / fps;
  const active = sb.scenes.find((sc) => now >= sc.start && now < sc.end);
  const capStyle = active?.style ? getStyle(active.style) : style;
  return (
    <AbsoluteFill style={{ background: style.bgTop }}>
      {sb.scenes.map((sc, i) => {
        const from = Math.round(sc.start * fps);
        const next = sb.scenes[i + 1];
        // toda transición que no sea corte deja la escena anterior XF cuadros debajo: sin cuadros vacíos ni negros
        const overlap = next && next.transitionIn !== "cut" ? XF : 0;
        const end = next ? Math.round(next.start * fps) + overlap : Math.max(Math.round(sc.end * fps), durationInFrames);
        const frames = Math.max(1, end - from);
        return (
          <Sequence key={sc.id} from={from} durationInFrames={frames} name={`${sc.id} · ${sc.template}`}>
            <CaptionBandContext.Provider value={sceneHasCaptions(sc) ? band : null}>
              {/* la primera escena entra por corte: el frame 1 ya muestra el gancho sobre la escena en movimiento */}
              <SceneView scene={i === 0 ? { ...sc, transitionIn: "cut" } : sc} style={sc.style ? getStyle(sc.style) : style} frames={frames} words={words} band={band} />
            </CaptionBandContext.Provider>
          </Sequence>
        );
      })}
      {sb.grade && sb.grade.length > 0 && <Grade keys={sb.grade} />}
      <RouteHud scenes={sb.scenes} style={style} />
      {sb.captions.style !== "none" && <Captions captions={visibleCaptions} position={capPos} style={sb.captions.style} ink={capStyle.captionInk} paper={capStyle.captionPaper} plates={plates} />}
      {sb.watermark && <Watermark />}
      {sb.progressBar && <ProgressBar />}
      <Grain opacity={0.04} />
      {sb.audio.voice && <Audio src={staticFile(sb.audio.voice)} />}
      {music && (
        <Audio
          src={staticFile(music.src)}
          loop
          // entrada de 0,5 s y salida de 1,5 s; bajo la voz queda en duckTo
          volume={(f) => (sb.audio.voice ? music.duckTo : music.volume) * Math.min(1, f / (fps * 0.5), Math.max(0, (durationInFrames - f) / (fps * 1.5)))}
        />
      )}
    </AbsoluteFill>
  );
};
