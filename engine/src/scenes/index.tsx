import { CaptionBandContext } from "../captions/Captions";
import { useGsap } from "../anim/gsap";
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import { color as brandColor, SITE } from "../kit/tokens";
import { Counter } from "../kit/motions";
import { CodeBlock } from "../kit/primitives";
import { Terminal, ActionCTA, CommentPrompt, EndScreenYouTube } from "../kit/viral";
import type { Scene } from "../storyboard";
import type { VisualStyle } from "../styles";
import { SetBackground, Sky, Glow, Vignette, resolveSet, ItemNode, getItem } from "../sets";
import { ObjectsScene } from "./objects";
import { ThreeScene } from "./three";
import { CommentCta } from "./cta";
import { PhoneFace, type ObjFace } from "./phoneFace";
import { DiagramPro } from "./diagram";
import { ChatScreen, NotifStack, ScanScreen, ShopScreen, StatusBar, uiColors, useNotifs } from "./phoneUi";
import { RouteScene } from "./route";
import { Stage, useStage, shotsOf } from "../Stage";
import type { Box } from "../framing";
import { Stick } from "../characters/Stick";
import { charXAt, Toon } from "../characters/Toon";
import { clamp, displayCss, bodyCss, monoCss, Icon, Panel, Emph, useP, stagePad, buzz, SurfaceContext } from "./common";

export type SceneProps = { scene: Scene; style: VisualStyle; frames: number; flat: boolean };

const P = (scene: Scene) => scene.props as Record<string, any>;

/* ---------- fondo genérico para plantillas sin escenario ---------- */
/** Tinta sobre una placa de acento (`palette[0]`): sobre superficie clara el acento es la tinta oscura → blanco; sobre oscura el acento es claro → casi negro. */
const onBadge = (surf: { light: boolean } | null, style: VisualStyle) => (surf ? (surf.light ? "#FFFFFF" : "#141414") : style.bgTop);

const Backdrop: React.FC<{ style: VisualStyle; flat: boolean }> = ({ style, flat }) => React.useContext(SurfaceContext) ? null : (
  <>
    <Sky style={style} flat={flat} />
    <Glow style={style} y={0.4} r={0.7} />
    {/* luz de contexto: fondo con color sin teñir con el acento (knowledge/marca-firma.md) */}
    <Glow style={{ ...style, glow: style.cold, glowStrength: 0.42 }} x={0.1} y={0.05} r={0.75} />
    <Glow style={{ ...style, glow: style.warm, glowStrength: 0.34 }} x={0.95} y={1} r={0.7} />
    <Vignette strength={style.vignette} />
  </>
);

/* ---------- HOOK: frase gancho gigante palabra a palabra ---------- */
const Hook: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  const f = useFormat();
  const frame = useCurrentFrame();
  const words: string[] = (p.text ?? "").match(/\*[^*]+\*|\S+/g) ?? [];
  const per = p.perWord ?? 4;
  const size = p.size ?? (f.name === "landscape" ? 120 : 112);
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: stagePad(f) }}>
        {p.icon && (
          <div style={{ marginBottom: 40, transform: `scale(${interpolate(frame, [0, 10], [0.6, 1], { ...clamp })})` }}>
            <Icon name={p.icon} size={f.width * 0.22} color={style.palette[0]} stroke={1.8} />
          </div>
        )}
        <div style={{ ...displayCss(size, style.text), textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "0.25em" }}>
          {words.map((w, i) => {
            const t = frame - i * per;
            const k = interpolate(t, [0, 6], [0, 1], clamp);
            const em = w.startsWith("*");
            return (
              <span key={i} style={{ transform: `scale(${t >= 0 ? 1.25 - 0.25 * k : 1.25})`, display: "inline-block", color: em ? style.palette[0] : style.text }}>
                {w.replace(/\*/g, "")}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- KINETIC: líneas de texto que entran una a una ---------- */
const Kinetic: React.FC<SceneProps> = ({ scene, style, flat, frames }) => {
  const p = P(scene);
  const f = useFormat();
  const frame = useCurrentFrame();
  const lines: string[] = p.lines ?? [p.text ?? ""];
  const gap = Math.max(6, Math.floor((frames * 0.6) / Math.max(1, lines.length)));
  const size = p.size ?? (f.name === "landscape" ? 96 : 92);
  const { fps } = useVideoConfig();
  // GSAP: cada línea cae escalonada con rebote y se endereza (back.out), en vez de un fundido lineal
  const g = useGsap(
    () => Object.fromEntries(lines.map((_, i) => [`l${i}`, { o: 0, y: 70, r: i % 2 ? 3 : -3, sc: 0.9 }])) as Record<string, Record<string, number>>,
    (tl, v) => lines.forEach((_, i) => tl.to(v[`l${i}`], { o: 1, y: 0, r: 0, sc: 1, duration: 0.5, ease: "back.out(2.2)" }, (i * gap) / fps)),
    [lines.join("|"), gap, fps],
  );
  void frame;
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", padding: stagePad(f), gap: 18 }}>
        {lines.map((l, i) => {
          const v = g[`l${i}`];
          return (
            <div key={i} style={{ ...displayCss(size, style.text), opacity: v.o, transform: `translateY(${v.y}px) rotate(${v.r}deg) scale(${v.sc})`, transformOrigin: "left center", textAlign: p.align ?? "left" }}>
              <Emph text={l} accent={style.palette[0]} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- CHARACTER: escenario + personajes + bocadillos ---------- */
const CharacterScene: React.FC<SceneProps> = ({ scene, style, frames, flat }) => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  // storyboards legados con kind "shop": x de personajes relativa al cuadro → centrar en la locación
  const rsC = resolveSet(scene.set ?? { kind: "ground" });
  const off = rsC?.frameOffset ?? 0;
  // los pies siempre sobre el suelo (Diego, 2026-12-09: "los personajes siguen caminando en el aire"): en exteriores
  // el suelo empieza en el horizonte (base de la fachada); un pie por encima camina sobre la pared → bajar a la acera
  const suelo = rsC?.outdoor ? rsC.horizon + 0.07 : 0;
  const chars = (scene.characters ?? []).map((c0) => {
    const c = suelo && c0.y < suelo ? { ...c0, y: suelo } : c0;
    return off ? { ...c, x: c.x + off, poses: c.poses.map((p) => (p.toX !== undefined ? { ...p, toX: p.toX + off } : p)) } : c;
  });
  const size = (f.name === "landscape" ? height * 0.42 : height * 0.26) * (P(scene).charScale ?? 1);
  const t = frame / fps;
  // cajas de personajes en px de locación (para encuadrar planos)
  // x actual (sigue la caminata toX): un plano sobre alguien que camina lo encuadra donde está, no donde empezó.
  // Se evalúa 0,5 s después del corte (fijo) para que el encuadre no persiga al personaje cuadro a cuadro.
  const shotAt = (() => { let a = 0; for (const k of shotsOf(scene)) if (t >= k.at) a = k.at; return a; })();
  const boxes: Record<string, Box> = Object.fromEntries(chars.map((c) => {
    const h = size * 1.15 * (c.scale ?? 1);
    const tx = shotAt + 0.5;
    return [c.id, { x: charXAt(c, tx) * width - h * 0.3, y: c.y * height - h, w: h * 0.6, h }];
  }));
  const st = useStage(scene, boxes);
  const staged = !!resolveSet(scene.set ?? { kind: "ground" }) || shotsOf(scene).length > 0;
  const draw = (c: (typeof chars)[number], extra?: Partial<(typeof chars)[number]>) => {
    const spec = { ...c, ...extra };
    return c.rig === "stick" ? <Stick key={c.id} spec={spec} style={style} sceneFrames={frames} size={size} /> : <Toon key={c.id} spec={spec} style={style} sceneFrames={frames} size={size * 1.15} />;
  };
  // sobre-hombro / pov: el primer personaje que no es sujeto va en primer término, grande y cortado por el borde
  const sh = st.shot && (st.shot.type === "sobre-hombro" || st.shot.type === "pov") && st.shot.subject && boxes[st.shot.subject] ? st.shot : null;
  const observer = sh ? chars.find((c) => c.id !== sh.subject) : undefined;
  const subjectSide = sh?.side ?? "der";
  const fg = observer && sh ? draw(observer, {
    x: subjectSide === "der" ? 0.12 : 0.88,
    y: sh.type === "pov" ? 1.45 : 1.18,
    scale: (observer.scale ?? 1) * (sh.type === "pov" ? 2.6 : 1.9),
    poses: observer.poses.map((p) => ({ ...p, facing: subjectSide === "der" ? "right" : "left", toX: undefined })),
    say: undefined, label: undefined,
  }) : null;
  const pos = (c: (typeof chars)[number]) => (staged ? st.toFrame(c.x * width, c.y * height) : { x: c.x * width, y: c.y * height, s: 1 });
  return (
    <AbsoluteFill>
      {staged ? (
        <Stage scene={scene} style={style} flat={flat} st={st} mid={chars.filter((c) => c !== observer).map((c) => draw(c))} foreground={fg} />
      ) : (
        <>
          <SetBackground kind={scene.set?.kind ?? "ground"} style={style} flat={flat} tint={scene.set?.tint} dim={scene.set?.dim} spec={scene.set} />
          <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>{chars.map((c) => draw(c))}</svg>
        </>
      )}
      {!st.insert && chars
        .filter((c) => c !== observer && c.say && t >= c.say.at && t < (c.say.until ?? 99))
        .map((c) => {
          const k = interpolate(frame - c.say!.at * fps, [0, 6], [0, 1], clamp);
          const q = pos(c);
          const left = Math.min(Math.max(q.x - 260, f.safe.left), width - f.safe.right - 520);
          const top = Math.max(f.safe.top, q.y - size * 1.12 * q.s - 120);
          return (
            <div key={c.id} style={{ position: "absolute", left, top, width: 520, display: "flex", justifyContent: "center", transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
              <Panel bg={style.text} border={style.ink} style={{ padding: "18px 26px", borderRadius: 28 }}>
                <div style={{ ...bodyCss(44, style.bgTop === style.text ? "#111" : style.ink === style.text ? "#111" : style.ink), fontWeight: 700, textAlign: "center" }}>{c.say!.text}</div>
              </Panel>
            </div>
          );
        })}
      {!st.insert && chars
        .filter((c) => c.label && c !== observer)
        .map((c) => (
          <div key={`l-${c.id}`} style={{ position: "absolute", left: pos(c).x - 200, width: 400, top: Math.min(pos(c).y + 24, height - f.safe.bottom - 40), textAlign: "center", ...monoCss(30, style.text) }}>
            {c.label}
          </div>
        ))}
    </AbsoluteFill>
  );
};

/* ---------- VERSUS: A vs B ---------- */
const Versus: React.FC<SceneProps> = ({ scene, style, flat, frames }) => {
  const p = P(scene);
  const f = useFormat();
  const vertical = f.name !== "landscape";
  const sides = [p.left ?? {}, p.right ?? {}];
  const colors = [style.cold, style.warm];
  const surf = React.useContext(SurfaceContext);
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      {/* El VS va en el flujo, entre las dos tarjetas: nunca las tapa */}
      <AbsoluteFill style={{ flexDirection: vertical ? "column" : "row", padding: stagePad(f), gap: 24, alignItems: "stretch" }}>
        <Side side={sides[0]} accent={colors[0]} delay={0} style={style} winner={p.winner === "left"} />
        {p.vs !== false && <div style={{ alignSelf: "center", ...displayCss(64, onBadge(surf, style)), background: style.palette[0], padding: "6px 22px", borderRadius: 999, flex: "none" }}>VS</div>}
        <Side side={sides[1]} accent={colors[1]} delay={Math.min(20, frames / 4)} style={style} winner={p.winner === "right"} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Side: React.FC<{ side: any; accent: string; delay: number; style: VisualStyle; winner: boolean }> = ({ side, accent, delay, style, winner }) => {
  const k = useP(delay, 18);
  return (
    <div style={{ flex: 1, opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}>
      <Panel bg={`${accent}22`} border={winner ? style.palette[0] : accent} style={{ height: "100%", padding: 36, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <Icon name={side.icon} size={150} color={accent} />
        <div style={{ ...displayCss(72, style.text), textAlign: "center" }}>{side.title}</div>
        {(side.items ?? []).map((it: string, j: number) => (
          <div key={j} style={{ ...bodyCss(40, style.text), textAlign: "center", opacity: 0.9 }}>{it}</div>
        ))}
      </Panel>
    </div>
  );
};

/* ---------- LIST: elementos numerados que aparecen a ritmo ---------- */
const List: React.FC<SceneProps> = ({ scene, style, flat, frames }) => {
  const p = P(scene);
  const f = useFormat();
  const items: { text: string; icon?: string; at?: number }[] = (p.items ?? []).map((x: any) => (typeof x === "string" ? { text: x } : x));
  const { fps } = useVideoConfig();
  const step = (frames * 0.8) / Math.max(1, items.length);
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ padding: stagePad(f), justifyContent: "center", gap: 30 }}>
        {p.title && <div style={{ ...displayCss(86, style.text), marginBottom: 20 }}><Emph text={p.title} accent={style.palette[0]} /></div>}
        {items.map((it, i) => (
          <ListItem key={i} i={i} it={it} delay={it.at !== undefined ? it.at * fps : 8 + i * step} style={style} numbered={p.numbered !== false} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const ListItem: React.FC<{ i: number; it: { text: string; icon?: string }; delay: number; style: VisualStyle; numbered: boolean }> = ({ i, it, delay, style, numbered }) => {
  const k = useP(delay, 16);
  const fg = onBadge(React.useContext(SurfaceContext), style);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * -80}px)` }}>
      <div style={{ ...displayCss(64, fg), background: style.palette[i % style.palette.length], minWidth: 96, height: 96, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18 }}>
        {it.icon ? <Icon name={it.icon} size={56} color={fg} /> : numbered ? i + 1 : "•"}
      </div>
      <div style={{ ...bodyCss(50, style.text), fontWeight: 700 }}>
        <Emph text={it.text} accent={style.palette[0]} />
      </div>
    </div>
  );
};

/* ---------- STAT: número grande ---------- */
const Stat: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  const surf = React.useContext(SurfaceContext);
  const f = useFormat();
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 30, padding: stagePad(f) }}>
        {p.icon && <Icon name={p.icon} size={160} color={surf?.light ? style.text : style.palette[0]} />}
        <div style={{ color: surf?.light ? style.text : style.palette[0], ...(surf?.light ? { background: `linear-gradient(transparent 62%, ${surf.accent} 62%, ${surf.accent} 92%, transparent 92%)`, padding: "0 0.2em" } : {}) }}>
          <Counter to={p.value ?? 0} from={p.from ?? 0} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals ?? 0} color={surf ? style.text : undefined} size={p.size ?? (f.name === "landscape" ? 220 : 200)} duration={p.duration ?? 30} />
        </div>
        <div style={{ ...displayCss(64, style.text), textAlign: "center" }}><Emph text={p.label ?? ""} accent={style.palette[0]} /></div>
        {p.source && <div style={{ ...monoCss(26, style.text), opacity: 0.7 }}>Fuente: {p.source}</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- ICON: concepto con ícono grande ---------- */
const IconScene: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  const frame = useCurrentFrame();
  const f = useFormat();
  const k = useP(0, 16);
  const pulse = 1 + Math.sin(frame / 8) * 0.02;
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 40, padding: stagePad(f) }}>
        <div style={{ transform: `scale(${k * pulse}) rotate(${(1 - k) * -12}deg)`, filter: `drop-shadow(0 0 40px ${style.glow}66)` }}>
          <Icon name={p.icon} size={f.width * (f.name === "landscape" ? 0.18 : 0.42)} color={p.color ?? style.palette[0]} stroke={1.6} />
        </div>
        {p.label && <div style={{ ...displayCss(84, style.text), textAlign: "center" }}><Emph text={p.label} accent={style.palette[0]} /></div>}
        {p.sub && <div style={{ ...bodyCss(44, style.text), textAlign: "center", opacity: 0.85 }}>{p.sub}</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- DIAGRAM: nodos + flechas + flujo de datos ("cómo funciona"); dibujo en scenes/diagram.tsx ---------- */
const Diagram: React.FC<SceneProps> = ({ scene, style, flat, frames }) => (
  <AbsoluteFill>
    <DiagramPro p={P(scene)} style={style} frames={frames} backdrop={<Backdrop style={style} flat={flat} />} />
  </AbsoluteFill>
);

/* ---------- CODE / TERMINAL ---------- */
const Code: React.FC<SceneProps> = ({ scene }) => {
  const p = P(scene);
  const f = useFormat();
  return (
    <AbsoluteFill style={{ background: brandColor.paper, justifyContent: "center", padding: stagePad(f) }}>
      {p.terminal ? <Terminal lines={p.terminal} title={p.title} /> : <CodeBlock lines={p.lines ?? []} highlight={p.highlight} />}
    </AbsoluteFill>
  );
};

/* ---------- QUOTE ---------- */
const Quote: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  const f = useFormat();
  const k = useP(0, 20);
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", padding: stagePad(f), opacity: k }}>
        <div style={{ ...displayCss(160, style.palette[0]), lineHeight: 0.6 }}>“</div>
        <div style={{ ...bodyCss(64, style.text), fontWeight: 600, fontStyle: "italic" }}>{p.text}</div>
        {p.author && <div style={{ ...monoCss(30, style.text), marginTop: 30, opacity: 0.8 }}>— {p.author}</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- CHART: barras animadas ---------- */
const Chart: React.FC<SceneProps> = ({ scene, style, flat, frames }) => {
  const p = P(scene);
  const f = useFormat();
  const frame = useCurrentFrame();
  const bars: { label: string; value: number }[] = p.bars ?? [];
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ padding: stagePad(f), justifyContent: "center", gap: 26 }}>
        {p.title && <div style={{ ...displayCss(70, style.text), marginBottom: 20 }}><Emph text={p.title} accent={style.palette[0]} /></div>}
        {bars.map((b, i) => {
          const k = interpolate(frame - 6 - i * (frames * 0.1), [0, 24], [0, 1], clamp);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ ...bodyCss(36, style.text), fontWeight: 700 }}>{b.label}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ height: 54, width: `${(b.value / max) * 78 * k}%`, background: style.palette[i % style.palette.length], borderRadius: 12, border: `3px solid ${style.text}55` }} />
                <div style={{ ...monoCss(34, style.text) }}>{Math.round(b.value * k)}{p.suffix ?? ""}</div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- CTA (marca) ---------- */
const Cta: React.FC<SceneProps> = ({ scene, style }) => {
  const p = P(scene);
  const f = useFormat();
  if (f.name === "landscape" && p.endscreen) {
    return (
      <AbsoluteFill style={{ background: brandColor.paper }}>
        <EndScreenYouTube title={p.text} url={p.url ?? SITE.url} />
      </AbsoluteFill>
    );
  }
  // objeto principal del cierre con detalle: hilo de comentarios (classic: true vuelve al texto simple)
  if (p.keyword && !p.classic) return <CommentCta keyword={p.keyword} label={p.label ?? "Comenta"} sub={p.sub} typeAt={p.typeAt} count={p.count} style={style} />;
  return (
    <AbsoluteFill style={{ background: brandColor.paper, justifyContent: "center", padding: stagePad(f) }}>
      {/* cierre = ancla de marca: halo del acento + luz fría de contexto para que no quede plano */}
      <Glow style={{ ...style, glow: brandColor.signal, glowStrength: 0.26 }} x={0.85} y={0.15} r={0.65} />
      <Glow style={{ ...style, glow: style.cold, glowStrength: 0.34 }} x={0.1} y={0.95} r={0.7} />
      {/* una sola acción (directiva 2026-12-06): palabra clave para comentar o pregunta; sin "sígueme" ni botón de seguir */}
      {p.keyword ? (
        <CommentPrompt keyword={p.keyword} label={p.label ?? "Comenta"} sub={p.sub} />
      ) : (
        <ActionCTA text={p.text ?? "¿Y tú qué *harías*?"} handle={p.handle ?? SITE.handle} />
      )}
    </AbsoluteFill>
  );
};

/* ---------- TITLE CARD (capítulos de videos largos, marca) ---------- */
const TitleCard: React.FC<SceneProps> = ({ scene, style }) => {
  const p = P(scene);
  const f = useFormat();
  const k = useP(0, 22);
  const surf = React.useContext(SurfaceContext);
  const ink = surf ? style.text : brandColor.ink;
  return (
    <AbsoluteFill style={{ background: surf ? "transparent" : brandColor.paper, justifyContent: "center", padding: stagePad(f) }}>
      {p.index && <div style={{ ...monoCss(f.mono * 1.4, surf?.light ? ink : brandColor.signal), opacity: k }}>{p.index}</div>}
      <div style={{ ...displayCss(f.display, ink), opacity: k, transform: `translateY(${(1 - k) * 50}px)`, marginTop: 20 }}>
        <Emph text={p.title ?? ""} accent={brandColor.signal} />
      </div>
      <div style={{ height: 2, background: surf ? ink + "66" : brandColor.lineFocus, width: `${k * 100}%`, marginTop: 40 }} />
    </AbsoluteFill>
  );
};

/* ---------- IMAGE: imagen/captura con Ken Burns ---------- */
const ImageScene: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  return (
    <AbsoluteFill>
      <Backdrop style={style} flat={flat} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Img src={staticFile(p.src)} style={{ width: p.fit === "cover" ? "100%" : "86%", height: p.fit === "cover" ? "100%" : undefined, objectFit: p.fit ?? "contain" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- PHONE: pantalla de celular (búsqueda, resultados, mapa, chat) ----------
 * props: mode "search" | "map" | "chat" | "face" | "scan" | "shop" (shop {name, url, products [{name, price, kind, color, sizes, out}], pick {product, size, at}, button}; resultsAt = entrada de tarjetas) (scanAt, savedAt, contact {name, sub, icon, button, done}); shakes [s] (vibra); query; typeAt (s); results [{title, sub, icon, highlight, missing}];
 *        chat: header (o contact {name}), clock, maxVisible; messages [{text, me, at, audio "0:38", pending, badge, lit {at}, buttons [..], pick {index, at}}];
 *        resultsAt (s); pins [{x, y, label, highlight}]; messages [{text, me, at}]; caption; tilt */
const PhoneScene: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = P(scene);
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame / fps;
  const k = useP(0, 14);
  let pw = (f.name === "landscape" ? height * 0.42 : width * 0.64) * (p.phoneScale ?? 1);
  let ph = pw * 1.86;
  let top = p.phoneTop !== undefined ? height * p.phoneTop : f.name === "landscape" ? (height - ph) / 2 : height * 0.29;
  // los subtítulos nunca tapan el celular (ni su boca): sube y, si no cabe, encoge hasta quedar sobre la franja
  const capBand = React.useContext(CaptionBandContext);
  if (capBand) {
    const limit = capBand[0] * height - height * 0.015;
    const minTop = height * 0.07;
    if (top + ph > limit) top = Math.max(minTop, limit - ph);
    if (top + ph > limit) {
      ph = limit - top;
      pw = ph / 1.86;
    }
  }
  // locación detrás (celular sobre el mostrador): misma Stage que character, atenuada para dar foco
  const st = useStage(scene, {});
  const staged = !!resolveSet(scene.set ?? { kind: "ground" });
  // modo "face" (objeto narrador): cara en pantalla, boca abajo/arriba, contador y notificaciones
  const isFace = p.mode === "face";
  const lastAt = <T extends { at?: number }>(arr: T[] | undefined, def: T): [T, number] => {
    let cur = def; let at = -99;
    for (const x of arr ?? []) if (t >= (x.at ?? 0) && (x.at ?? 0) >= at) { cur = x; at = x.at ?? 0; }
    return [cur, at];
  };
  const [faceK] = lastAt<{ at?: number; face?: ObjFace }>(p.faces, { face: "neutral" });
  const [downK, downAt] = lastAt<{ at?: number; down?: boolean }>(p.down, { down: false });
  const prevDown = ((p.down ?? []) as { at: number; down: boolean }[]).filter((d) => d.at < downAt).sort((a, b) => a.at - b.at).pop()?.down ?? false;
  const flipK = downAt < -1 ? 1 : interpolate(t - downAt, [0, 0.35], [0, 1], clamp);
  const isDown = flipK < 0.5 ? prevDown : !!downK.down;
  const flipScale = downAt < -1 || prevDown === !!downK.down ? 1 : Math.max(0.04, Math.abs(Math.cos(flipK * Math.PI)));
  const [countK, countAt] = lastAt<{ at?: number; n?: number }>(p.counts, { n: 0 });
  const countPop = interpolate(t - countAt, [0, 0.12, 0.28], [1.5, 0.9, 1], clamp);
  const glowK = ((p.glow ?? []) as number[]).reduce((m, g) => Math.max(m, interpolate(t - g, [0, 0.15, 0.9], [0, 1, 0], clamp)), 0);
  const accent = style.palette[0];
  const ui = uiColors(style, accent);
  const notifs = isFace ? useNotifs(p.messages ?? [], t) : [];
  const faceShift = notifs.reduce((m, x) => Math.max(m, x.k * Math.min(1, 0.55 + 0.25 * ((x.n.slot ?? 0) + 1))), 0);
  const screenBg = style.bgTop;
  const query: string = p.query ?? "";
  const typeAt = p.typeAt ?? 0.3;
  const typed = query.slice(0, Math.max(0, Math.floor((t - typeAt) * 16)));
  const caret = Math.floor(frame / 15) % 2 === 0;
  const resultsAt = p.resultsAt ?? typeAt + query.length / 16 + 0.3;
  // shakes: [s] → el celular vibra en esos instantes (mismo ritmo que el sonido "vibracion")
  const shake = ((p.shakes ?? []) as number[]).map((s) => buzz(t - s, frame, 1.4)).find((v) => v[0] !== 0) ?? [0, 0];
  const tilt = (p.tilt ?? -3) * (1 - k) + Math.sin(frame / 40) * 0.6 + shake[1];
  const row = (r: any, i: number) => {
    const ki = interpolate(t - resultsAt - i * 0.18, [0, 0.25], [0, 1], clamp);
    const hl = r.highlight && t > resultsAt + 0.5;
    return (
      <div key={i} style={{ opacity: ki * (r.missing ? 0.7 : 1), transform: `translateY(${(1 - ki) * 30}px) scale(${hl ? 1.04 : 1})`, display: "flex", gap: 18, alignItems: "center", padding: "20px 22px", borderRadius: 22, background: hl ? accent + "26" : style.bgBottom, border: `3px solid ${hl ? accent : style.ink + "22"}`, borderStyle: r.missing ? "dashed" : "solid" }}>
        <Icon name={r.icon ?? (p.mode === "map" ? "map-pin" : "store")} size={60} color={hl ? accent : style.text} stroke={2} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
          <div style={{ ...bodyCss(44, style.text), fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.title}</div>
          {r.sub && <div style={{ ...monoCss(30, style.text), opacity: 0.7 }}>{r.sub}</div>}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      {staged ? (
        <>
          <Stage scene={scene} style={style} flat={flat} st={st} mid={[]} />
          <AbsoluteFill style={{ background: "#000", opacity: p.bgDim ?? 0.35 }} />
        </>
      ) : (
        <Backdrop style={style} flat={flat} />
      )}
      {glowK > 0 && !isDown && <div style={{ position: "absolute", left: width / 2 - pw, top: top - pw * 0.3, width: pw * 2, height: ph + pw * 0.6, borderRadius: "50%", background: `radial-gradient(closest-side, ${accent}66, transparent)`, opacity: glowK }} />}
      {/* sombra de contacto: el celular flota sobre algo, no sobre la nada */}
      <div style={{ position: "absolute", left: width / 2 - pw * 0.55, top: top + ph + pw * 0.06, width: pw * 1.1, height: pw * 0.16, borderRadius: "50%", background: "radial-gradient(closest-side, #000a, transparent)", opacity: k * 0.8 }} />
      <div style={{ position: "absolute", left: (width - pw) / 2, top, width: pw, height: ph, transform: `translate(${shake[0]}px, ${(1 - k) * 120}px) rotate(${tilt}deg) scaleX(${flipScale})`, borderRadius: pw * 0.12, padding: pw * 0.028,
        // canto de metal (borde con degradado) y bisel negro por dentro: el objeto principal con material, no un bloque
        border: `${pw * 0.013}px solid transparent`, background: `linear-gradient(#0b0b0f, #0b0b0f) padding-box, linear-gradient(135deg, #d4d8df, #7e848f 38%, #c3c8d0 55%, #666c77) border-box`,
        boxShadow: `0 30px 80px #0008, 0 0 0 ${pw * 0.004}px #000` }}>
        {/* botones laterales (metal): volumen y acción a la izquierda, encendido a la derecha */}
        {([[-1, 0.2, 0.05], [-1, 0.28, 0.075], [-1, 0.37, 0.075], [1, 0.25, 0.11]] as const).map(([side, y, hh], i) => (
          <div key={i} style={{ position: "absolute", top: ph * y, [side < 0 ? "left" : "right"]: -pw * 0.03, width: pw * 0.022, height: ph * hh, borderRadius: pw * 0.01, background: "linear-gradient(90deg, #6b717b, #c9ced6, #7d838e)", boxShadow: "0 0 0 2px #0006" }} />
        ))}
        {isFace && countK.n ? (
          <div style={{ position: "absolute", right: -pw * 0.08, top: -pw * 0.08, zIndex: 3, minWidth: pw * 0.2, height: pw * 0.2, borderRadius: pw * 0.1, background: accent, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${countPop})`, ...displayCss(pw * 0.11, "#111"), padding: "0 12px" }}>{countK.n}</div>
        ) : null}
        {isFace && isDown ? (
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: pw * 0.09, overflow: "hidden", background: style.bgBottom, border: `3px solid ${style.ink}22` }}>
            <div style={{ position: "absolute", left: pw * 0.08, top: pw * 0.08, width: pw * 0.3, height: pw * 0.3, borderRadius: pw * 0.07, background: "#0006", display: "flex", flexWrap: "wrap", gap: pw * 0.02, padding: pw * 0.03 }}>
              {[0, 1, 2].map((c) => <div key={c} style={{ width: pw * 0.1, height: pw * 0.1, borderRadius: "50%", background: "#111", border: `3px solid ${style.ink}44` }} />)}
            </div>
            {p.backSticker && <div style={{ position: "absolute", left: "50%", top: "62%", transform: "translate(-50%,-50%) rotate(-6deg)", background: accent, padding: "10px 18px", ...monoCss(pw * 0.06, "#111"), whiteSpace: "nowrap" }}>{p.backSticker}</div>}
          </div>
        ) : (
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: pw * 0.09, overflow: "hidden", background: screenBg, display: "flex", flexDirection: "column", gap: 20, padding: isFace || p.mode === "chat" || p.mode === "scan" || p.mode === "shop" ? 0 : "70px 26px 26px", filter: glowK > 0 ? `brightness(${1 + glowK * 0.6})` : undefined }}>
          {isFace && (
            <div style={{ position: "absolute", inset: 0 }}>
              <StatusBar c={ui} clock={p.clock} w={pw * 0.93} />
              <div style={{ position: "absolute", inset: 0, transform: `translateY(${faceShift * ph * 0.2}px) scale(${1 - faceShift * 0.22})`, transformOrigin: "50% 70%" }}>
                <PhoneFace w={pw * 0.93} h={ph * 0.93} t={t} frame={frame} face={faceK.face ?? "neutral"} talk={p.talk !== false} style={style} ink={style.text} accent={accent} />
              </div>
              <NotifStack items={notifs} c={ui} w={pw * 0.93} top={pw * 0.1} />
            </div>
          )}
          {p.mode === "chat" && <ChatScreen c={ui} t={t} w={pw * 0.93} messages={p.messages ?? []} contact={p.contact ?? (p.header ? { name: p.header } : undefined)} clock={p.clock} maxVisible={p.maxVisible ?? 4} />}
          {p.mode === "scan" && <ScanScreen c={ui} t={t} w={pw * 0.93} h={ph * 0.93} clock={p.clock} scanAt={p.scanAt ?? 0.3} savedAt={p.savedAt ?? (p.scanAt ?? 0.3) + 1.2} contact={p.contact} />}
          {p.mode === "shop" && <ShopScreen c={ui} t={t} w={pw * 0.93} h={ph * 0.93} shop={p.shop ?? { products: [] }} at={p.resultsAt ?? 0.2} clock={p.clock} lw={style.lineWidth * 0.4} />}
          {p.mode !== "chat" && p.mode !== "scan" && p.mode !== "shop" && !isFace && (
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 22px", borderRadius: 40, background: style.bgBottom, border: `3px solid ${accent}` }}>
              <Icon name="search" size={50} color={accent} stroke={2.4} />
              <div style={{ ...bodyCss(42, style.text) }}>{typed}{t < resultsAt && caret ? "|" : ""}</div>
            </div>
          )}
          {p.mode === "map" && (
            <div style={{ position: "relative", height: ph * 0.36, borderRadius: 24, overflow: "hidden", background: style.bgBottom, border: `3px solid ${style.ink}22` }}>
              <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
                {[0.2, 0.45, 0.7].map((y) => <line key={y} x1="0" x2="100%" y1={`${y * 100}%`} y2={`${(y + 0.08) * 100}%`} stroke={style.ink + "30"} strokeWidth={14} />)}
                {[0.3, 0.65].map((x) => <line key={x} y1="0" y2="100%" x1={`${x * 100}%`} x2={`${(x - 0.05) * 100}%`} stroke={style.ink + "30"} strokeWidth={14} />)}
              </svg>
              {(p.pins ?? []).map((pin: any, i: number) => {
                const kp = interpolate(t - resultsAt - i * 0.2, [0, 0.2, 0.32], [0, 1.25, 1], clamp);
                return (
                  <div key={i} style={{ position: "absolute", left: `${pin.x * 100}%`, top: `${pin.y * 100}%`, transform: `translate(-50%,-100%) scale(${kp})`, transformOrigin: "50% 100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    {pin.label && <div style={{ ...monoCss(26, "#fff"), background: pin.highlight ? accent : "#0009", padding: "4px 10px", borderRadius: 10, marginBottom: 4, whiteSpace: "nowrap" }}>{pin.label}</div>}
                    {pin.highlight && [0, 1].map((r) => { const q = ((frame / fps + r * 0.5) % 1); return <div key={r} style={{ position: "absolute", bottom: -10, width: 30 + q * 120, height: (30 + q * 120) * 0.45, borderRadius: "50%", border: `3px solid ${accent}`, opacity: 1 - q }} />; })}
                    <Icon name="map-pin" size={pin.highlight ? 64 : 46} color={pin.highlight ? accent : style.text} stroke={2.2} />
                  </div>
                );
              })}
            </div>
          )}
          {p.mode !== "chat" && p.mode !== "scan" && p.mode !== "shop" && !isFace && (p.results ?? []).map(row)}
          {/* isla de la cámara frontal y reflejo del vidrio (se desliza con la inclinación) */}
          <div style={{ position: "absolute", left: "50%", top: pw * 0.022, width: pw * 0.26, height: pw * 0.07, transform: "translateX(-50%)", borderRadius: pw * 0.035, background: "#000", zIndex: 5, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: pw * 0.03 }}>
            <div style={{ width: pw * 0.03, height: pw * 0.03, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #4a5a80, #0d1220 70%)" }} />
          </div>
          <div style={{ position: "absolute", inset: 0, zIndex: 6, background: `linear-gradient(115deg, transparent ${30 + tilt * 3}%, #ffffff14 ${40 + tilt * 3}%, #ffffff22 ${44 + tilt * 3}%, transparent ${54 + tilt * 3}%)` }} />
        </div>
        )}
      </div>
      {p.caption && <div style={{ position: "absolute", left: 0, right: 0, top: top - 120, textAlign: "center", ...displayCss(64, style.text) }}><Emph text={p.caption} accent={accent} /></div>}
    </AbsoluteFill>
  );
};

export const TEMPLATES: Record<Scene["template"], React.FC<SceneProps>> = {
  hook: Hook,
  kinetic: Kinetic,
  character: CharacterScene,
  versus: Versus,
  list: List,
  stat: Stat,
  icon: IconScene,
  diagram: Diagram,
  code: Code,
  quote: Quote,
  chart: Chart,
  cta: Cta,
  "title-card": TitleCard,
  image: ImageScene,
  phone: PhoneScene,
  objects: ObjectsScene,
  three: ThreeScene,
  route: RouteScene,
};
