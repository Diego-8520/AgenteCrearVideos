import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame } from "../kit/primitives";
import type { CharacterSpec } from "../storyboard";
import type { VisualStyle } from "../styles";

/**
 * Personaje stickman articulado (100 % SVG/código, consistente entre escenas).
 * Unidades internas: alto total ≈ 300 (cabeza r=34). Ángulos en grados, 0 = hacia abajo.
 * Las poses se interpolan suavemente (8 cuadros) y siempre hay micro-movimiento
 * (respiración, parpadeo, balanceo) para que nunca quede "congelado".
 */

type Joints = {
  lean: number; // inclinación del torso
  head: number; // giro de la cabeza
  lArmU: number; lArmL: number; rArmU: number; rArmL: number;
  lLegU: number; lLegL: number; rLegU: number; rLegL: number;
  crouch: number; // baja la cadera (0..1)
};

const POSES: Record<string, Joints> = {
  idle: { lean: 0, head: 0, lArmU: 12, lArmL: 4, rArmU: -12, rArmL: -4, lLegU: 8, lLegL: 0, rLegU: -8, rLegL: 0, crouch: 0 },
  talk: { lean: 2, head: 4, lArmU: 30, lArmL: 70, rArmU: -14, rArmL: -6, lLegU: 8, lLegL: 0, rLegU: -8, rLegL: 0, crouch: 0 },
  point: { lean: 3, head: 6, lArmU: 10, lArmL: 4, rArmU: -95, rArmL: -95, lLegU: 8, lLegL: 0, rLegU: -10, rLegL: 0, crouch: 0 },
  wave: { lean: 0, head: 4, lArmU: 12, lArmL: 4, rArmU: -150, rArmL: -175, lLegU: 8, lLegL: 0, rLegU: -8, rLegL: 0, crouch: 0 },
  think: { lean: 0, head: -8, lArmU: 20, lArmL: 25, rArmU: -40, rArmL: -150, lLegU: 6, lLegL: 0, rLegU: -6, rLegL: 0, crouch: 0 },
  shrug: { lean: 0, head: 8, lArmU: 60, lArmL: 140, rArmU: -60, rArmL: -140, lLegU: 8, lLegL: 0, rLegU: -8, rLegL: 0, crouch: 0 },
  celebrate: { lean: 0, head: 0, lArmU: 160, lArmL: 170, rArmU: -160, rArmL: -170, lLegU: 18, lLegL: -10, rLegU: -18, rLegL: 10, crouch: 0.1 },
  walk: { lean: 4, head: 0, lArmU: 20, lArmL: 10, rArmU: -20, rArmL: -10, lLegU: 20, lLegL: 0, rLegU: -20, rLegL: 0, crouch: 0 },
  run: { lean: 14, head: 0, lArmU: 50, lArmL: 90, rArmU: -50, rArmL: -90, lLegU: 40, lLegL: -40, rLegU: -40, rLegL: 20, crouch: 0.1 },
  sit: { lean: -4, head: 0, lArmU: 30, lArmL: 70, rArmU: -30, rArmL: -70, lLegU: 85, lLegL: -85, rLegU: 80, rLegL: -80, crouch: 0.45 },
  fall: { lean: 75, head: 20, lArmU: 140, lArmL: 160, rArmU: -120, rArmL: -100, lLegU: 40, lLegL: 30, rLegU: -10, rLegL: 20, crouch: 0.3 },
  surprised: { lean: -6, head: -4, lArmU: 120, lArmL: 150, rArmU: -120, rArmL: -150, lLegU: 12, lLegL: 0, rLegU: -12, rLegL: 0, crouch: 0 },
  type: { lean: 6, head: 6, lArmU: -60, lArmL: -100, rArmU: -70, rArmL: -100, lLegU: 85, lLegL: -85, rLegU: 80, rLegL: -80, crouch: 0.45 },
  facepalm: { lean: 8, head: 14, lArmU: 10, lArmL: 4, rArmU: -120, rArmL: -175, lLegU: 8, lLegL: 0, rLegU: -8, rLegL: 0, crouch: 0 },
  "arms-crossed": { lean: -2, head: 0, lArmU: -30, lArmL: -120, rArmU: 30, rArmL: 120, lLegU: 10, lLegL: 0, rLegU: -10, rLegL: 0, crouch: 0 },
};

const BLEND = 8;
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Joints, b: Joints, t: number): Joints =>
  Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k as keyof Joints], b[k as keyof Joints], t)])) as Joints;

/** Punto final de un segmento que cuelga con ángulo `deg` (0 = abajo). */
const seg = (x: number, y: number, deg: number, len: number) => [x + Math.sin(rad(deg)) * len, y + Math.cos(rad(deg)) * len] as const;

export const Stick: React.FC<{ spec: CharacterSpec; style: VisualStyle; sceneFrames: number; size: number; amplitude?: number }> = ({
  spec,
  style,
  size,
  amplitude = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  // pose activa y anterior
  const poses = [...spec.poses].sort((a, b) => a.at - b.at);
  let idx = 0;
  poses.forEach((p, i) => {
    if (t >= p.at) idx = i;
  });
  const cur = poses[idx];
  const prev = poses[Math.max(0, idx - 1)];
  const since = frame - cur.at * fps;
  const k = idx === 0 ? 1 : interpolate(since, [0, BLEND], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let J = mix(POSES[prev.pose] ?? POSES.idle, POSES[cur.pose] ?? POSES.idle, k);

  // ciclos de walk/run
  const moving = cur.pose === "walk" || cur.pose === "run";
  if (moving) {
    const sp = cur.pose === "run" ? 2.4 : 1.4;
    const ph = Math.sin(t * Math.PI * 2 * sp);
    const amp = cur.pose === "run" ? 45 : 28;
    J = { ...J, lLegU: ph * amp, rLegU: -ph * amp, lLegL: Math.min(0, -ph * amp * 0.6), rLegL: Math.min(0, ph * amp * 0.6), lArmU: -ph * amp * 0.8, rArmU: ph * amp * 0.8 };
  }
  // respiración y gesto al hablar
  const breath = Math.sin(t * Math.PI * 2 * 0.35) * 2;
  const talking = cur.pose === "talk" || amplitude > 0.05;
  if (cur.pose === "talk") J = { ...J, lArmL: J.lArmL + Math.sin(t * 9) * 12, head: J.head + Math.sin(t * 5) * 3 };

  // posición x (con desplazamiento hacia toX)
  let x = spec.x;
  if (cur.toX !== undefined) {
    const next = poses[idx + 1];
    const endT = next ? next.at : cur.at + 2;
    x = interpolate(t, [cur.at, endT], [prevX(poses, idx, spec.x), cur.toX], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else {
    x = prevX(poses, idx + 1, spec.x);
  }
  const facing = cur.facing === "left" ? -1 : 1;
  const bob = moving ? Math.abs(Math.sin(t * Math.PI * 2 * (cur.pose === "run" ? 2.4 : 1.4))) * -8 : 0;

  // geometría
  const U = 300;
  const hipY = 190 + J.crouch * 60 + breath * 0.3 + bob;
  const neck = seg(0, hipY, 180 + J.lean, 100);
  const headC = seg(neck[0], neck[1], 180 + J.lean + J.head * 0.5, 40);
  const shoulder = seg(0, hipY, 180 + J.lean, 88);
  const limb = (o: readonly [number, number], u: number, l: number, len = 58) => {
    const e = seg(o[0], o[1], u, len);
    const h = seg(e[0], e[1], u + l, len);
    return `M${o[0]},${o[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`;
  };
  const hip = [0, hipY] as const;
  const lw = style.lineWidth;
  const c = spec.color ?? style.ink;

  const px = x * width;
  const py = spec.y * height;
  const scale = (size / U) * spec.scale;

  return (
    <g transform={`translate(${px} ${py}) scale(${scale * facing} ${scale}) translate(0 ${-U - 10})`}>
      {/* sombra de contacto: el personaje "pisa" el mundo */}
      <ellipse cx={0} cy={U + 8} rx={70 - J.crouch * 20} ry={10} fill="#1B2440" opacity={0.22} />
      <g stroke={c} strokeWidth={lw} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={limb(hip, J.lLegU, J.lLegL, 62)} />
        <path d={limb(hip, J.rLegU, J.rLegL, 62)} />
        <path d={`M${hip[0]},${hip[1]} L${neck[0]},${neck[1]}`} />
        <path d={limb(shoulder, J.lArmU, J.lArmL, 52)} />
        <path d={limb(shoulder, J.rArmU, J.rArmL, 52)} />
        {spec.accessory === "tie" && <path d={`M${shoulder[0]},${shoulder[1] + 6} l-8,22 l8,22 l8,-22 z`} fill={style.palette[1] ?? c} strokeWidth={lw * 0.4} />}
      </g>
      <Head cx={headC[0]} cy={headC[1]} r={34} c={c} skin={style.skin} lw={lw} face={cur.face} talking={talking} t={t} frame={frame} accessory={spec.accessory} accent={style.palette[0]} />
    </g>
  );
};

function prevX(poses: CharacterSpec["poses"], upto: number, x0: number) {
  let x = x0;
  for (let i = 0; i < upto && i < poses.length; i++) if (poses[i].toX !== undefined) x = poses[i].toX!;
  return x;
}

const Head: React.FC<{
  cx: number; cy: number; r: number; c: string; skin: string; lw: number; face: string; talking: boolean; t: number; frame: number; accessory: string; accent: string;
}> = ({ cx, cy, r, c, skin, lw, face, talking, t, frame, accessory, accent }) => {
  const blink = frame % 96 > 91 || face === "sleep";
  const eyeY = cy - 4;
  const ex = 12;
  const mouthOpen = talking ? Math.abs(Math.sin(t * 14)) * 8 + 2 : 0;
  const mouth = (() => {
    switch (face) {
      case "happy": return `M${cx - 12},${cy + 12} Q${cx},${cy + 24} ${cx + 12},${cy + 12}`;
      case "sad": return `M${cx - 12},${cy + 20} Q${cx},${cy + 10} ${cx + 12},${cy + 20}`;
      case "angry": return `M${cx - 12},${cy + 18} L${cx + 12},${cy + 16}`;
      case "worried": return `M${cx - 12},${cy + 18} Q${cx - 4},${cy + 12} ${cx},${cy + 18} T${cx + 12},${cy + 18}`;
      case "smirk": return `M${cx - 10},${cy + 16} Q${cx + 6},${cy + 20} ${cx + 14},${cy + 10}`;
      case "dead": return `M${cx - 10},${cy + 16} L${cx + 10},${cy + 16}`;
      default: return `M${cx - 10},${cy + 15} L${cx + 10},${cy + 15}`;
    }
  })();
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={skin} stroke={c} strokeWidth={lw} />
      {accessory === "hair-long" && <path d={`M${cx - r},${cy} Q${cx - r - 6},${cy - r - 10} ${cx},${cy - r - 6} Q${cx + r + 6},${cy - r - 10} ${cx + r},${cy} L${cx + r + 4},${cy + 40} M${cx - r},${cy} L${cx - r - 4},${cy + 40}`} stroke={c} strokeWidth={lw} fill="none" strokeLinecap="round" />}
      {accessory === "hair-bun" && <circle cx={cx} cy={cy - r - 12} r={14} fill={c} />}
      <g fill={c} stroke={c} strokeLinecap="round">
        {face === "dead" ? (
          <>
            <path d={`M${cx - ex - 5},${eyeY - 5} l10,10 m0,-10 l-10,10`} strokeWidth={3.5} fill="none" />
            <path d={`M${cx + ex - 5},${eyeY - 5} l10,10 m0,-10 l-10,10`} strokeWidth={3.5} fill="none" />
          </>
        ) : blink ? (
          <>
            <path d={`M${cx - ex - 5},${eyeY} h10`} strokeWidth={3.5} />
            <path d={`M${cx + ex - 5},${eyeY} h10`} strokeWidth={3.5} />
          </>
        ) : (
          <>
            <ellipse cx={cx - ex} cy={eyeY} rx={face === "surprised" ? 6 : 4.5} ry={face === "surprised" ? 8 : 6} stroke="none" />
            <ellipse cx={cx + ex} cy={eyeY} rx={face === "surprised" ? 6 : 4.5} ry={face === "surprised" ? 8 : 6} stroke="none" />
          </>
        )}
        {face === "angry" && <path d={`M${cx - ex - 8},${eyeY - 14} l14,6 M${cx + ex + 8},${eyeY - 14} l-14,6`} strokeWidth={3.5} fill="none" />}
        {face === "worried" && <path d={`M${cx - ex - 8},${eyeY - 10} l14,-5 M${cx + ex + 8},${eyeY - 10} l-14,-5`} strokeWidth={3.5} fill="none" />}
        {talking && face !== "dead" ? (
          <ellipse cx={cx} cy={cy + 16} rx={7} ry={mouthOpen / 2 + 1} stroke="none" />
        ) : face === "surprised" ? (
          <ellipse cx={cx} cy={cy + 17} rx={6} ry={8} stroke="none" />
        ) : (
          <path d={mouth} strokeWidth={3.5} fill="none" />
        )}
      </g>
      {accessory === "glasses" && (
        <g stroke={c} strokeWidth={3} fill="none">
          <circle cx={cx - ex} cy={eyeY} r={10} />
          <circle cx={cx + ex} cy={eyeY} r={10} />
          <path d={`M${cx - 2},${eyeY} h4`} />
        </g>
      )}
      {accessory === "cap" && <path d={`M${cx - r},${cy - 10} Q${cx},${cy - r - 22} ${cx + r},${cy - 10} Z M${cx + r - 6},${cy - 12} h26`} fill={accent} stroke={c} strokeWidth={lw * 0.6} />}
      {accessory === "helmet" && <path d={`M${cx - r - 4},${cy - 4} A${r + 4},${r + 4} 0 0 1 ${cx + r + 4},${cy - 4} Z`} fill={accent} stroke={c} strokeWidth={lw * 0.6} />}
      {accessory === "bow" && <path d={`M${cx + 10},${cy - r - 2} l-14,-10 v20 z m0,0 l14,-10 v20 z`} fill={accent} stroke={c} strokeWidth={2} />}
      {accessory === "beard" && <path d={`M${cx - r + 6},${cy + 6} Q${cx},${cy + r + 22} ${cx + r - 6},${cy + 6}`} fill={c} />}
    </g>
  );
};
