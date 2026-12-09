import React, { useContext } from "react";
import { interpolate } from "remotion";
import { VoiceContext, wordAt } from "../voice-context";
import type { VisualStyle } from "../styles";

/**
 * Cara de un objeto con pantalla (celular narrador, F13): ojos que parpadean y boca que sigue la voz.
 * Todo sale de `t` (segundos de escena, de useCurrentFrame); sin animaciones CSS.
 */
export type ObjFace = "neutral" | "happy" | "sad" | "worried" | "sleepy" | "surprised" | "proud";

const VOWELS = /[aeiouáéíóú]+/gi;
const SHAPE: Record<string, [number, number]> = { a: [1, 1], e: [1.15, 0.6], i: [1.05, 0.4], o: [0.7, 0.9], u: [0.5, 0.6] };

/** Apertura de boca [ancho relativo, alto relativo 0..1] para el instante global `ms`. */
export const useMouth = (sceneT: number, talk: boolean): [number, number] => {
  const voice = useContext(VoiceContext);
  if (!talk) return [1, 0];
  const ms = (voice.sceneStart + sceneT) * 1000;
  const w = voice.words.length ? wordAt(voice.words, ms) : null;
  if (!w) return voice.words.length ? [1, 0] : [1, Math.abs(Math.sin(sceneT * 13))];
  const txt = w.text.replace(/[^\p{L}]/gu, "");
  const groups = txt.match(VOWELS) ?? ["a"];
  const p = (ms - w.startMs) / Math.max(1, w.endMs - w.startMs);
  const n = groups.length;
  const i = Math.min(n - 1, Math.floor(p * n));
  const open = Math.pow(Math.sin(Math.PI * ((p * n) % 1)), 0.6);
  const v = groups[i].toLowerCase().normalize("NFD")[0];
  const [sx, sy] = SHAPE[v] ?? [0.9, 0.7];
  return [sx, open * sy];
};

export const PhoneFace: React.FC<{ w: number; h: number; t: number; frame: number; face: ObjFace; talk: boolean; style: VisualStyle; ink: string; accent: string }> = ({ w, h, t, frame, face, talk, ink, accent }) => {
  const [mw, mo] = useMouth(t, talk);
  const cx = w / 2;
  const eyeY = h * 0.36;
  const eyeDx = w * 0.2;
  const er = w * 0.085;
  // parpadeo cada ~3,1 s (0,15 s cerrado); dormido = ojos a media asta
  const blinkPhase = (t + 0.7) % 3.1;
  const blink = blinkPhase < 0.15 ? Math.sin((blinkPhase / 0.15) * Math.PI) : 0;
  const lid = face === "sleepy" ? 0.55 : face === "sad" ? 0.3 : face === "surprised" ? -0.15 : 0;
  const openK = Math.max(0.06, 1 - Math.max(0, lid) - blink * (1 - Math.max(0, lid)));
  const eyeR = er * (face === "surprised" ? 1.2 : 1);
  // mirada: deriva lenta
  const look = Math.sin(t * 0.9) * er * 0.25;
  const brow = (side: -1 | 1) => {
    const bx = cx + side * eyeDx;
    const by = eyeY - eyeR * 1.7;
    // a > 0 levanta la punta interior (tristeza/preocupación); a < 0 la baja (orgullo pícaro)
    const a = (face === "worried" || face === "sad" ? 0.4 : face === "proud" ? -0.12 : 0) * er;
    const lift = face === "surprised" ? -er * 0.5 : face === "worried" ? -er * 0.2 : 0;
    const dx = er * 1.1;
    const inner = by + lift - a;
    const outer = by + lift + a * 0.5;
    const [y1, y2] = side === -1 ? [outer, inner] : [inner, outer];
    return <line x1={bx - dx} y1={y1} x2={bx + dx} y2={y2} stroke={ink} strokeWidth={er * 0.32} strokeLinecap="round" />;
  };
  const eye = (side: -1 | 1) => {
    const ex = cx + side * eyeDx;
    if (face === "happy" && !talk && blink === 0) {
      // ojos en arco (sonrisa con los ojos)
      return <path d={`M ${ex - eyeR} ${eyeY + eyeR * 0.3} Q ${ex} ${eyeY - eyeR * 1.1} ${ex + eyeR} ${eyeY + eyeR * 0.3}`} stroke={ink} strokeWidth={er * 0.4} fill="none" strokeLinecap="round" />;
    }
    return (
      <g>
        <ellipse cx={ex} cy={eyeY} rx={eyeR} ry={eyeR * openK} fill={ink} />
        {openK > 0.4 && <circle cx={ex + look + eyeR * 0.3} cy={eyeY - eyeR * 0.35 * openK} r={eyeR * 0.28} fill={accent} opacity={0.9} />}
      </g>
    );
  };
  const my = h * 0.6;
  const mr = w * 0.13;
  let mouth: React.ReactNode;
  if (mo > 0.08) {
    mouth = <ellipse cx={cx} cy={my} rx={mr * mw * 0.8} ry={mr * 0.85 * mo + 2} fill={ink} />;
  } else {
    const curve = face === "happy" || face === "proud" ? mr * 0.6 : face === "sad" || face === "worried" ? -mr * 0.45 : face === "surprised" ? 0 : mr * 0.12;
    mouth = face === "surprised"
      ? <ellipse cx={cx} cy={my} rx={mr * 0.35} ry={mr * 0.45} fill={ink} />
      : <path d={`M ${cx - mr} ${my} Q ${cx} ${my + curve} ${cx + mr} ${my}`} stroke={ink} strokeWidth={er * 0.4} fill="none" strokeLinecap="round" />;
  }
  // zZz al dormir
  const z = face === "sleepy" ? [0, 1, 2].map((i) => {
    const q = ((t * 0.6 + i / 3) % 1);
    return <text key={i} x={cx + w * 0.22 + q * w * 0.12} y={eyeY - er * 2.5 - q * h * 0.12} fontSize={er * (1.2 + i * 0.3)} fill={ink} opacity={interpolate(q, [0, 0.2, 0.8, 1], [0, 0.8, 0.8, 0])} fontFamily="sans-serif" fontWeight={800}>z</text>;
  }) : null;
  void frame;
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      {brow(-1)}{brow(1)}
      {eye(-1)}{eye(1)}
      {mouth}
      {z}
    </svg>
  );
};
