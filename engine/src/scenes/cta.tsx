import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import { color as brandColor } from "../kit/tokens";
import { Glow } from "../sets";
import type { VisualStyle } from "../styles";
import { useGsap } from "../anim/gsap";
import { clamp, bodyCss, displayCss, monoCss, Icon } from "./common";

/* ---------- CIERRE con palabra clave: caja de comentarios con detalle ----------
 * El objeto principal del cierre no es texto suelto: es un hilo de comentarios con cabecera, comentarios previos
 * (avatares y líneas grises, sin texto inventado), barra de escritura donde la palabra clave se teclea letra a letra,
 * botón de enviar que late y el comentario publicado con su corazón. Todo el color sale del brand pack.
 * props (template cta): keyword, label ("Comenta"), sub, typeAt (0,5 s), count (número del contador; sin él, no se muestra).
 */
export const CommentCta: React.FC<{ keyword: string; label: string; sub?: string; typeAt?: number; count?: number; style: VisualStyle }> = ({ keyword, label, sub, typeAt = 0.5, count, style }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const f = useFormat();
  const t = frame / fps;
  const c = brandColor;
  const kw = keyword.toUpperCase();
  const cps = 9;
  const sendAt = typeAt + kw.length / cps + 0.25;
  const postAt = sendAt + 0.35;
  const typed = kw.slice(0, Math.max(0, Math.floor((t - typeAt) * cps)));
  const posted = t >= postAt;
  const caret = !posted && Math.floor(frame / 14) % 2 === 0;
  // GSAP: tarjeta entra con rebote; enviar late; el comentario publicado cae en su lugar
  const g = useGsap(() => ({ card: { y: 220, s: 0.92, o: 0 }, send: { s: 1 }, post: { y: -40, o: 0 }, heart: { s: 0 } }), (tl, v) => {
    tl.to(v.card, { y: 0, s: 1, o: 1, duration: 0.6, ease: "back.out(1.4)" }, 0);
    tl.to(v.send, { s: 1.3, duration: 0.12, ease: "power2.out" }, sendAt);
    tl.to(v.send, { s: 1, duration: 0.25, ease: "elastic.out(1, 0.5)" }, sendAt + 0.12);
    tl.to(v.post, { y: 0, o: 1, duration: 0.45, ease: "back.out(1.6)" }, postAt);
    tl.to(v.heart, { s: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" }, postAt + 0.45);
  }, [sendAt, postAt]);
  const head = interpolate(t, [0, 0.35], [0, 1], clamp);
  const subK = interpolate(t, [postAt + 0.3, postAt + 0.8], [0, 1], clamp);
  const cw = Math.min(width * 0.86, height * 0.5);
  const u = cw / 100; // unidad de la tarjeta
  const av = (bg: string, ini: string | null, size = 9) => (
    <div style={{ width: u * size, height: u * size, borderRadius: "50%", background: bg, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `${u * 0.4}px solid ${c.line}`, ...bodyCss(u * size * 0.42, c.paper), fontWeight: 800 }}>{ini}</div>
  );
  const bar = (w: number, o = 1) => <div style={{ height: u * 2.2, width: `${w}%`, borderRadius: u * 1.1, background: c.lineFocus, opacity: o }} />;
  const previo = (tone: string, w1: number, w2: number, likes: string) => (
    <div style={{ display: "flex", gap: u * 3, alignItems: "flex-start", opacity: posted ? 0.55 : 0.8 }}>
      {av(tone, null)}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: u * 1.8, paddingTop: u * 1 }}>
        {bar(w1 * 0.5, 0.9)}
        {bar(w1)}
        {bar(w2, 0.7)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: u * 0.6 }}>
        <Icon name="heart" size={u * 4.4} color={c.subtle} stroke={2} />
        <div style={{ ...monoCss(u * 2.6, c.subtle) }}>{likes}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: c.paper }}>
      {/* cierre = ancla de marca: halo del acento + luz fría de contexto para que no quede plano */}
      <Glow style={{ ...style, glow: c.signal, glowStrength: 0.26 }} x={0.85} y={0.15} r={0.65} />
      <Glow style={{ ...style, glow: style.cold, glowStrength: 0.34 }} x={0.1} y={0.95} r={0.7} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: height * (f.name === "landscape" ? 0.12 : 0.17) }}>
        <div style={{ opacity: head, transform: `translateY(${(1 - head) * 30}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: u * 2 }}>
          <div style={{ ...monoCss(u * 3.6, c.muted), letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</div>
          <div style={{ ...displayCss(u * 15, c.signalInk), background: c.signal, padding: `${u * 0.6}px ${u * 3.5}px`, borderRadius: u * 2, boxShadow: `0 ${u * 1.5}px 0 ${c.highlight}` }}>{kw}</div>
        </div>
        {/* tarjeta: hilo de comentarios */}
        <div style={{ marginTop: u * 7, width: cw, borderRadius: u * 5, background: c.surface, border: `${u * 0.5}px solid ${c.line}`, boxShadow: `0 ${u * 5}px ${u * 12}px #0007, inset 0 ${u * 0.5}px 0 ${c.highlight}`, padding: u * 5, display: "flex", flexDirection: "column", gap: u * 4.5, opacity: g.card.o, transform: `translateY(${g.card.y}px) scale(${g.card.s})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: u * 2, paddingBottom: u * 3, borderBottom: `${u * 0.4}px solid ${c.line}` }}>
            <Icon name="message-circle" size={u * 5.5} color={c.ink} stroke={2.2} />
            <div style={{ ...bodyCss(u * 4.4, c.ink), fontWeight: 800 }}>Comentarios</div>
            {count !== undefined && <div style={{ ...monoCss(u * 3.2, c.muted) }}>{count + (posted ? 1 : 0)}</div>}
            <div style={{ flex: 1 }} />
            <Icon name="sliders-horizontal" size={u * 4.6} color={c.subtle} stroke={2} />
          </div>
          {/* comentario publicado (arriba del todo, con acento) */}
          <div style={{ height: posted ? undefined : 0, overflow: "visible", opacity: g.post.o, transform: `translateY(${g.post.y}px)` }}>
            {posted && (
              <div style={{ display: "flex", gap: u * 3, alignItems: "center", padding: u * 2.5, borderRadius: u * 3, background: c.signal + "1f", border: `${u * 0.4}px solid ${c.signal}` }}>
                {av(c.signal, "Tú")}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: u * 0.8 }}>
                  <div style={{ ...monoCss(u * 2.8, c.muted) }}>Tú · ahora</div>
                  <div style={{ ...displayCss(u * 6, c.ink) }}>{kw}</div>
                </div>
                <div style={{ transform: `scale(${0.6 + g.heart.s * 0.4})`, display: "flex", flexDirection: "column", alignItems: "center", gap: u * 0.6 }}>
                  <Icon name="heart" size={u * 5.4} color={g.heart.s > 0.5 ? c.signal : c.subtle} stroke={2.4} />
                  <div style={{ ...monoCss(u * 2.6, g.heart.s > 0.5 ? c.signal : c.subtle) }}>{g.heart.s > 0.5 ? "1" : ""}</div>
                </div>
              </div>
            )}
          </div>
          {previo(c.elevated, 82, 56, "24")}
          {previo(c.highlight, 70, 40, "9")}
          {/* barra de escritura */}
          <div style={{ display: "flex", alignItems: "center", gap: u * 2.5, padding: `${u * 2}px ${u * 2.5}px`, borderRadius: u * 7, background: c.paper, border: `${u * 0.5}px solid ${typed && !posted ? c.signal : c.lineFocus}` }}>
            {av(c.muted, "Tú", 7.5)}
            <div style={{ flex: 1, ...bodyCss(u * 4.6, posted || !typed ? c.subtle : c.ink), fontWeight: typed && !posted ? 800 : 500, whiteSpace: "nowrap", overflow: "hidden" }}>
              {posted ? "Añade un comentario…" : typed || "Añade un comentario…"}
              {caret && typed ? <span style={{ color: c.signal }}>|</span> : null}
            </div>
            <div style={{ width: u * 10, height: u * 10, borderRadius: "50%", background: typed || posted ? c.signal : c.elevated, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${g.send.s})` }}>
              <Icon name="send-horizontal" size={u * 5} color={typed || posted ? c.signalInk : c.subtle} stroke={2.4} />
            </div>
          </div>
        </div>
        {sub ? <div style={{ marginTop: u * 7, width: cw, textAlign: "center", ...bodyCss(u * 5, c.ink), fontStyle: "italic", opacity: subK, transform: `translateY(${(1 - subK) * 16}px)` }}>{sub}</div> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
