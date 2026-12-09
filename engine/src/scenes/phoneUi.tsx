import React from "react";
import { interpolate } from "remotion";
import type { VisualStyle } from "../styles";
import { bodyCss, clamp, darker, displayCss, Icon, monoCss } from "./common";
import { QrGlyph } from "../sets/items/qr";

/**
 * Interfaz de mensajería dentro del celular (plantilla `phone`): barra de estado, cabecera de chat,
 * burbujas con hora y checks, "escribiendo…", tarjeta de menú con precios y botón, barra de escritura,
 * y notificaciones tipo banner. Todo sale de `t` (segundos de escena); sin animaciones CSS.
 */

export type ChatMsg = {
  text?: string;
  me?: boolean;
  at?: number;
  /** Hora visible en la burbuja ("11:47 p.m."). */
  time?: string;
  /** Segundos de "escribiendo…" antes de que aparezca. */
  typing?: number;
  /** "menu": tarjeta con platos y precios + botón. */
  kind?: "text" | "menu";
  title?: string;
  items?: { name: string; price?: string; note?: string }[];
  button?: string;
  /** Leído (dos checks de acento) en mensajes propios. */
  read?: boolean;
};

export type UiColors = { screen: string; panel: string; text: string; sub: string; line: string; accent: string; onAccent: string };

export const uiColors = (style: VisualStyle, accent: string): UiColors => {
  const screen = style.bgTop;
  const text = style.text;
  return { screen, panel: style.bgBottom, text, sub: text + "99", line: text + "1f", accent, onAccent: darker(style.bgTop, style.ink) };
};

export const StatusBar: React.FC<{ c: UiColors; clock?: string; w: number }> = ({ c, clock = "9:41", w }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `0 ${w * 0.06}px`, height: w * 0.085 }}>
    <div style={{ ...bodyCss(w * 0.042, c.text), fontWeight: 700 }}>{clock}</div>
    <div style={{ display: "flex", gap: w * 0.015, alignItems: "center" }}>
      <Icon name="signal" size={w * 0.045} color={c.text} stroke={2.4} />
      <Icon name="wifi" size={w * 0.045} color={c.text} stroke={2.4} />
      <Icon name="battery-medium" size={w * 0.055} color={c.text} stroke={2.2} />
    </div>
  </div>
);

const Typing: React.FC<{ c: UiColors; t: number; w: number }> = ({ c, t, w }) => (
  <div style={{ alignSelf: "flex-start", display: "flex", gap: w * 0.018, padding: `${w * 0.035}px ${w * 0.045}px`, borderRadius: w * 0.05, borderBottomLeftRadius: w * 0.012, background: c.panel, border: `2px solid ${c.line}` }}>
    {[0, 1, 2].map((i) => {
      const b = Math.max(0, Math.sin((t * 7 - i * 0.9) % (Math.PI * 2)));
      return <div key={i} style={{ width: w * 0.024, height: w * 0.024, borderRadius: "50%", background: c.sub, transform: `translateY(${-b * w * 0.012}px)`, opacity: 0.5 + b * 0.5 }} />;
    })}
  </div>
);

const MenuCard: React.FC<{ m: ChatMsg; c: UiColors; since: number; w: number }> = ({ m, c, since, w }) => {
  const fs = w * 0.04;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: w * 0.016, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: w * 0.02, paddingBottom: w * 0.015, borderBottom: `2px solid ${c.onAccent}33` }}>
        <Icon name="utensils" size={fs * 1.1} color={c.onAccent} stroke={2.4} />
        <div style={{ ...displayCss(fs * 0.95, c.onAccent), lineHeight: 1 }}>{m.title ?? "Menú"}</div>
      </div>
      {(m.items ?? []).map((it, i) => {
        const k = interpolate(since - 0.15 - i * 0.12, [0, 0.2], [0, 1], clamp);
        return (
          <div key={i} style={{ display: "flex", alignItems: "baseline", gap: w * 0.012, opacity: k, transform: `translateX(${(1 - k) * 20}px)` }}>
            <div style={{ ...bodyCss(fs * 0.9, c.onAccent), fontWeight: 700, whiteSpace: "nowrap" }}>{it.name}</div>
            <div style={{ flex: 1, borderBottom: `2px dotted ${c.onAccent}55`, transform: `translateY(-${fs * 0.2}px)` }} />
            {it.price && <div style={{ ...monoCss(fs * 0.75, c.onAccent), whiteSpace: "nowrap" }}>{it.price}</div>}
          </div>
        );
      })}
      {m.button && (
        <div style={{ marginTop: w * 0.012, background: c.onAccent, borderRadius: w * 0.03, padding: `${w * 0.022}px 0`, textAlign: "center", ...displayCss(fs * 0.8, c.accent), opacity: interpolate(since - 0.2 - (m.items?.length ?? 0) * 0.12, [0, 0.2], [0, 1], clamp) }}>
          {m.button}
        </div>
      )}
    </div>
  );
};

export const ChatScreen: React.FC<{
  c: UiColors; t: number; w: number; messages: ChatMsg[]; contact?: { name?: string; status?: string; initial?: string }; clock?: string; maxVisible?: number;
}> = ({ c, t, w, messages, contact, clock, maxVisible = 4 }) => {
  const shown = messages.map((m, i) => ({ m, at: m.at ?? i * 0.8 })).filter(({ at }) => t >= at);
  const typingMsg = messages.find((m, i) => m.typing && t >= (m.at ?? i * 0.8) - m.typing && t < (m.at ?? i * 0.8));
  const visible = shown.slice(-maxVisible);
  const fs = w * 0.05;
  const status = typingMsg && !typingMsg.me ? "escribiendo…" : typingMsg && typingMsg.me ? "en línea" : contact?.status ?? "en línea";
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: c.screen }}>
      <StatusBar c={c} clock={clock} w={w} />
      {/* cabecera del chat */}
      <div style={{ display: "flex", alignItems: "center", gap: w * 0.03, padding: `${w * 0.025}px ${w * 0.04}px`, borderBottom: `2px solid ${c.line}`, background: c.panel }}>
        <Icon name="chevron-left" size={fs * 1.3} color={c.text} stroke={2.6} />
        <div style={{ width: w * 0.11, height: w * 0.11, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center", ...displayCss(w * 0.05, c.onAccent) }}>{contact?.initial ?? (contact?.name ?? "C")[0]}</div>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flex: 1 }}>
          <div style={{ ...bodyCss(fs, c.text), fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{contact?.name ?? "Cliente"}</div>
          <div style={{ ...bodyCss(fs * 0.7, status === "escribiendo…" ? c.text : c.sub), fontWeight: status === "escribiendo…" ? 700 : 500 }}>{status}</div>
        </div>
        <Icon name="phone" size={fs * 1.05} color={c.text} stroke={2.2} />
      </div>
      {/* conversación: se apila desde abajo, los viejos suben y se desvanecen */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: w * 0.025, padding: `${w * 0.035}px ${w * 0.04}px`, overflow: "hidden" }}>
        {visible.map(({ m, at }, i) => {
          const since = t - at;
          const k = interpolate(since, [0, 0.22], [0, 1], clamp);
          const old = visible.length === maxVisible && i === 0 ? interpolate(t - (visible[1]?.at ?? at), [0, 0.3], [1, 0.35], clamp) : 1;
          const menu = m.kind === "menu";
          return (
            <div key={`${at}-${i}`} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: menu ? "92%" : "80%", width: menu ? "92%" : undefined, opacity: k * old, transform: `translateY(${(1 - k) * 24}px) scale(${0.92 + k * 0.08})`, transformOrigin: m.me ? "100% 100%" : "0 100%", padding: `${w * 0.026}px ${w * 0.04}px ${w * 0.018}px`, borderRadius: w * 0.05, borderBottomRightRadius: m.me ? w * 0.012 : w * 0.05, borderBottomLeftRadius: m.me ? w * 0.05 : w * 0.012, background: m.me ? c.accent : c.panel, border: m.me ? "none" : `2px solid ${c.line}`, display: "flex", flexDirection: "column", gap: w * 0.008 }}>
              {menu ? <MenuCard m={m} c={c} since={since} w={w} /> : <div style={{ ...bodyCss(fs, m.me ? c.onAccent : c.text), fontWeight: 600, lineHeight: 1.2 }}>{m.text}</div>}
              <div style={{ alignSelf: "flex-end", display: "flex", alignItems: "center", gap: w * 0.008 }}>
                {m.time && <div style={{ ...bodyCss(fs * 0.58, m.me ? c.onAccent + "aa" : c.sub) }}>{m.time}</div>}
                {m.me && <Icon name="check-check" size={fs * 0.75} color={m.read === false ? c.onAccent + "88" : c.onAccent} stroke={2.6} />}
              </div>
            </div>
          );
        })}
        {typingMsg && !typingMsg.me && <Typing c={c} t={t} w={w} />}
      </div>
      {/* barra de escritura */}
      <div style={{ display: "flex", alignItems: "center", gap: w * 0.025, padding: `${w * 0.025}px ${w * 0.04}px ${w * 0.05}px` }}>
        <div style={{ flex: 1, borderRadius: 999, border: `2px solid ${c.line}`, background: c.panel, padding: `${w * 0.022}px ${w * 0.04}px`, ...bodyCss(fs * 0.85, c.sub) }}>Mensaje</div>
        <div style={{ width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name={typingMsg?.me ? "send-horizontal" : "mic"} size={w * 0.05} color={c.onAccent} stroke={2.4} />
        </div>
      </div>
    </div>
  );
};

export type Notif = { text: string; from?: string; app?: string; time?: string; at?: number; until?: number; slot?: number };

/** Notificaciones tipo banner, apiladas desde arriba; devuelve también cuánto ocupan (0..1) para apartar la cara. */
export const useNotifs = (list: Notif[], t: number) =>
  list.map((n, i) => {
    const a0 = n.at ?? i * 0.8;
    const a1 = n.until ?? a0 + 2.6;
    return { n, k: interpolate(t, [a0, a0 + 0.25, a1 - 0.2, a1], [0, 1, 1, 0], clamp) };
  });

export const NotifStack: React.FC<{ items: { n: Notif; k: number }[]; c: UiColors; w: number; top: number }> = ({ items, c, w, top }) => {
  const fs = w * 0.05;
  const plate = c.onAccent; // tono oscuro de la marca: el banner se lee igual sobre pantalla clara u oscura
  const plateText = plate === c.screen ? c.text : c.screen;
  return (
    <>
      {items.map(({ n, k }, i) => {
        if (k <= 0) return null;
        const slot = n.slot ?? i;
        return (
          <div key={i} style={{ position: "absolute", left: w * 0.035, right: w * 0.035, top: top + slot * w * 0.27, zIndex: 3, opacity: k, transform: `translateY(${(1 - k) * -w * 0.12}px) scale(${0.96 + k * 0.04})`, padding: `${w * 0.028}px ${w * 0.035}px`, borderRadius: w * 0.055, background: plate, boxShadow: "0 12px 30px #0006", display: "flex", gap: w * 0.03, alignItems: "flex-start" }}>
            <div style={{ flex: "none", width: w * 0.1, height: w * 0.1, borderRadius: w * 0.025, background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="message-circle" size={w * 0.06} color={plate} stroke={2.6} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: w * 0.004, minWidth: 0, flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: w * 0.02 }}>
                <div style={{ ...monoCss(fs * 0.55, plateText + "aa") }}>{n.app ?? "Mensajes"}</div>
                {n.time && <div style={{ ...monoCss(fs * 0.55, plateText + "aa"), whiteSpace: "nowrap" }}>{n.time}</div>}
              </div>
              {n.from && <div style={{ ...bodyCss(fs * 0.85, plateText), fontWeight: 800 }}>{n.from}</div>}
              <div style={{ ...bodyCss(fs * 0.85, plateText), fontWeight: 500, lineHeight: 1.2 }}>{n.text}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

/**
 * Cámara escaneando un QR (modo `scan` de la plantilla `phone`): visor oscuro, QR al centro, línea que barre
 * desde `scanAt`, esquinas que se vuelven acento al detectar (scanAt + 0,8 s) y hoja inferior con el contacto
 * desde `savedAt` bajo el código, fuera de la banda de subtítulos ("Guardar contacto" → "Guardado" 0,7 s después).
 */
export const ScanScreen: React.FC<{
  c: UiColors; t: number; w: number; h: number; scanAt: number; savedAt: number; clock?: string;
  contact?: { name?: string; sub?: string; icon?: string; button?: string; done?: string };
}> = ({ c, t, w, h, scanAt, savedAt, contact, clock }) => {
  const side = w * 0.62;
  const x0 = (w - side) / 2;
  const y0 = h * 0.2;
  const found = t >= scanAt + 0.8;
  const sweep = interpolate(t - scanAt, [0, 0.8], [0, 1], clamp);
  const lineY = y0 + side * (0.08 + 0.84 * (found ? 0.5 : (Math.sin(sweep * Math.PI * 2 - Math.PI / 2) + 1) / 2));
  const pop = interpolate(t - scanAt - 0.8, [0, 0.12, 0.3], [1, 1.08, 1], clamp);
  const sheet = interpolate(t - savedAt, [0, 0.3], [0, 1], clamp);
  const saved = t >= savedAt + 0.7;
  const corner = found ? c.accent : "#FFFFFF";
  const L = side * 0.2;
  const pad = side * 0.06;
  const corners = [[0, 0, 1, 1], [1, 0, -1, 1], [0, 1, 1, -1], [1, 1, -1, -1]] as const;
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #2a2a2e, #141416 60%, #1d1c1a)" }}>
      <StatusBar c={{ ...c, text: "#FFFFFF" }} w={w} clock={clock} />
      <div style={{ position: "absolute", top: h * 0.1, left: 0, right: 0, textAlign: "center", ...bodyCss(w * 0.045, "#FFFFFF"), opacity: 0.85 }}>{found ? "Código detectado" : "Apunta al código"}</div>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${w / 2} ${y0 + side / 2}) scale(${pop}) translate(${-w / 2} ${-(y0 + side / 2)})`}>
          <QrGlyph x={x0} y={y0} size={side} fg="#151515" bg="#FAFAF7" />
          {corners.map(([cx, cy, dx, dy], i) => {
            const px = x0 - pad + cx * (side + pad * 2);
            const py = y0 - pad + cy * (side + pad * 2);
            return <path key={i} d={`M${px},${py + dy * L} V${py} H${px + dx * L}`} fill="none" stroke={corner} strokeWidth={w * 0.018} strokeLinecap="round" />;
          })}
          {t >= scanAt && !found && <rect x={x0} y={lineY} width={side} height={w * 0.01} fill={c.accent} opacity={0.9} />}
        </g>
      </svg>
      {sheet > 0 && (
        <div style={{ position: "absolute", left: w * 0.04, right: w * 0.04, top: y0 + side + w * 0.12, transform: `translateY(${(1 - sheet) * h * 0.4}px)`, background: c.screen, borderRadius: w * 0.06, padding: w * 0.05, display: "flex", flexDirection: "column", gap: w * 0.035, boxShadow: "0 -10px 40px #0008" }}>
          <div style={{ display: "flex", alignItems: "center", gap: w * 0.04 }}>
            <div style={{ width: w * 0.16, height: w * 0.16, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={contact?.icon ?? "scissors"} size={w * 0.09} color={c.onAccent} stroke={2.4} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
              <div style={{ ...bodyCss(w * 0.055, c.text), fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{contact?.name ?? "Tu barbería"}</div>
              {contact?.sub && <div style={{ ...monoCss(w * 0.034, c.sub) }}>{contact.sub}</div>}
            </div>
          </div>
          <div style={{ borderRadius: w * 0.04, padding: `${w * 0.03}px 0`, textAlign: "center", background: saved ? c.accent : "transparent", border: `3px solid ${c.accent}`, display: "flex", alignItems: "center", justifyContent: "center", gap: w * 0.02 }}>
            <Icon name={saved ? "check" : "user-plus"} size={w * 0.05} color={saved ? c.onAccent : c.accent} stroke={2.6} />
            <div style={{ ...displayCss(w * 0.042, saved ? c.onAccent : c.accent) }}>{saved ? (contact?.done ?? "Guardado") : (contact?.button ?? "Guardar contacto")}</div>
          </div>
        </div>
      )}
    </div>
  );
};
