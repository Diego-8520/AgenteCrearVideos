import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import "./kit/fonts";
import { Grain, useCurrentFrame, useFormat } from "./kit/primitives";
import { ProgressBar } from "./kit/viral";
import { brand, color, SITE } from "./kit/tokens";
import { StoryboardSchema, type Scene, type Storyboard } from "./storyboard";
import { getStyle, resolveColor, type VisualStyle } from "./styles";
import { Camera } from "./camera";
import { Captions, captionBand } from "./captions/Captions";
import { TEMPLATES } from "./scenes";
import { buzz, displayCss, Icon, monoCss } from "./scenes/common";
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
  const k = interpolate(frame, [0, kind === "crossfade" ? XF : TRANS], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (kind === "cut" || k >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const style: React.CSSProperties = {};
  switch (kind) {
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
  const k = interpolate(frame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const top = overlay.position === "top" ? f.safe.top : overlay.position === "center" ? f.height * 0.45 : f.height - f.safe.bottom - 120;
  return (
    <div style={{ position: "absolute", top, left: f.safe.left, right: f.safe.right, textAlign: "center", opacity: k }}>
      <span style={{ ...displayCss(f.name === "landscape" ? 64 : 70, style.bgTop), background: style.palette[0], padding: "6px 20px", borderRadius: 12 }}>{overlay.text}</span>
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
  if (frame < t0 || frame >= t1) return null;
  const s = spring({ frame: frame - t0, fps, config: { damping: 9, stiffness: 180, mass: 0.6 } });
  const out = interpolate(frame, [t1 - 6, t1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const accent = resolveColor(p.color) ?? style.palette[0];
  const base = (f.name === "landscape" ? 46 : 54) * p.size;
  const [bx, br] = p.shake ? buzz((frame - t0) / fps, frame) : [0, 0]; // vibra junto con el sonido
  const rot = (p.kind === "stamp" ? -8 : 0) + br;
  // esquiva la franja de subtítulos: si se solapa, baja (o sube) el popup fuera de ella
  const textW = (p.text?.length ?? 0) * base * 0.62 + (p.icon ? base * 1.4 : 0);
  const half = ((p.kind === "icon" || (!p.text && p.icon) ? base * 1.15 : base * 0.85) + (p.kind === "stamp" ? textW * 0.5 * Math.sin((8 * Math.PI) / 180) : 0)) / height;
  let y = p.y;
  if (band && y + half > band[0] && y - half < band[1]) {
    const below = band[1] + half + 0.01;
    const above = band[0] - half - 0.01;
    y = below <= 0.9 ? below : above;
  }
  return (
    <div style={{ position: "absolute", left: p.x * width, top: y * height, transform: `translate(calc(-50% + ${bx}px), -50%) scale(${s * out}) rotate(${rot}deg)`, display: "flex", alignItems: "center", gap: 14 }}>
      {p.kind === "icon" || (!p.text && p.icon) ? (
        <div style={{ background: style.bgTop, border: `4px solid ${accent}`, borderRadius: 999, padding: base * 0.35, display: "flex" }}>
          <Icon name={p.icon} size={base * 1.6} color={accent} />
        </div>
      ) : (
        <div
          style={{
            ...displayCss(base, p.kind === "stamp" ? accent : style.bgTop),
            background: p.kind === "stamp" ? "transparent" : accent,
            border: p.kind === "stamp" ? `6px solid ${accent}` : undefined,
            padding: "8px 22px",
            borderRadius: p.kind === "stamp" ? 10 : 999,
            display: "flex",
            alignItems: "center",
            gap: 12,
            whiteSpace: "nowrap",
          }}
        >
          {p.icon && <Icon name={p.icon} size={base} color={p.kind === "stamp" ? accent : style.bgTop} />}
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

const SceneView: React.FC<{ scene: Scene; style: VisualStyle; frames: number; words: VoiceWord[]; band: [number, number] | null }> = ({ scene, style, frames, words, band }) => {
  const { fps } = useVideoConfig();
  const Tpl = TEMPLATES[scene.template];
  const flat = BRAND_TEMPLATES.has(scene.template);
  return (
    <VoiceContext.Provider value={{ words, sceneStart: scene.start }}>
    <TransitionIn kind={scene.transitionIn} focus={scene.focus}>
      <Camera spec={scene.camera ?? (flat ? { move: "static", amount: 0 } : undefined)} durationInFrames={frames}>
        <Tpl scene={scene} style={style} frames={frames} flat={flat} />
      </Camera>
      {scene.overlay && <Overlay overlay={scene.overlay} style={style} />}
      {(scene.popups ?? []).map((p, i) => (
        <Popup key={i} p={p} style={style} frames={frames} band={sceneHasCaptions(scene) ? band : null} />
      ))}
      {(scene.sfx ?? []).map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </TransitionIn>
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
        // con fundido cruzado la escena sigue XF cuadros debajo de la siguiente
        const overlap = next && (next.transitionIn === "crossfade" || next.transitionIn === "fade") ? XF : 0;
        const end = next ? Math.round(next.start * fps) + overlap : Math.max(Math.round(sc.end * fps), durationInFrames);
        const frames = Math.max(1, end - from);
        return (
          <Sequence key={sc.id} from={from} durationInFrames={frames} name={`${sc.id} · ${sc.template}`}>
            <SceneView scene={sc} style={sc.style ? getStyle(sc.style) : style} frames={frames} words={words} band={band} />
          </Sequence>
        );
      })}
      {sb.grade && sb.grade.length > 0 && <Grade keys={sb.grade} />}
      <RouteHud scenes={sb.scenes} style={style} />
      {sb.captions.style !== "none" && <Captions captions={visibleCaptions} position={capPos} style={sb.captions.style} ink={capStyle.captionInk} paper={capStyle.captionPaper} />}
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
