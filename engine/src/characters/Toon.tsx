import React, { useContext } from "react";
import { interpolate, random, spring, useVideoConfig } from "remotion";
import { useCurrentFrame } from "../kit/primitives";
import type { CharacterSpec } from "../storyboard";
import { resolveColor, shade, type VisualStyle } from "../styles";
import { VoiceContext, wordAt } from "../voice-context";

/**
 * Personaje "Toon" (cabezón con volumen). Reglas en knowledge/animacion-personajes.md.
 * Origen en los pies; unidades: alto ≈ 300; ángulos en grados (0 = abajo, + = hacia delante).
 * Principios aplicados: anticipación (3 cuadros), pose a pose con resorte y overshoot,
 * squash & stretch al llegar, solapamiento (cabeza y brazos llegan después que el torso),
 * respiración, balanceo, parpadeo aleatorio con semilla, mirada y sincronía labial.
 */

type J = {
  lean: number; head: number; crouch: number;
  fU: number; fL: number; bU: number; bL: number; // brazo delantero / trasero (superior, inferior)
  flU: number; flL: number; blU: number; blL: number; // piernas
};

const P = (o: Partial<J>): J => ({ lean: 0, head: 0, crouch: 0, fU: 10, fL: 5, bU: -10, bL: -5, flU: 5, flL: 0, blU: -5, blL: 0, ...o });

export const TOON_POSES: Record<string, J> = {
  idle: P({}),
  talk: P({ fU: 32, fL: 95, head: 3 }),
  point: P({ lean: 4, fU: 92, fL: 92, bU: -12, bL: -4 }),
  wave: P({ fU: 110, fL: 162, head: 4 }),
  think: P({ head: -7, fU: 28, fL: 165, bU: 22, bL: 85 }),
  shrug: P({ fU: 55, fL: 105, bU: -55, bL: -105, head: 6, crouch: 0.02 }),
  celebrate: P({ fU: 160, fL: 178, bU: -160, bL: -178, crouch: 0.04, flU: 12, blU: -12 }),
  walk: P({ lean: 4 }),
  run: P({ lean: 14, fU: 50, fL: 120, bU: -50, bL: 10 }),
  sit: P({ crouch: 0.48, flU: 88, flL: 4, blU: 84, blL: 0, fU: 40, fL: 85, bU: 30, bL: 80 }),
  fall: P({ lean: 70, head: 20, fU: 140, fL: 160, bU: -120, bL: -100, flU: 40, flL: 70, blU: -10, blL: 20, crouch: 0.3 }),
  surprised: P({ lean: -8, head: -6, fU: 140, fL: 168, bU: -140, bL: -168 }),
  /** Sentado mirando el celular frente a la cara (leer, escribir de noche). */
  "sit-phone": P({ crouch: 0.48, flU: 88, flL: 4, blU: 84, blL: 0, head: 12, lean: 4, fU: 52, fL: 128, bU: 30, bL: 110 }),
  /** Sentado dormido: cabeza caída, manos en el regazo. */
  "sit-sleep": P({ crouch: 0.48, flU: 88, flL: 4, blU: 84, blL: 0, head: 16, lean: 5, fU: 22, fL: 70, bU: 18, bL: 70 }),
  type: P({ crouch: 0.48, flU: 88, flL: 4, blU: 84, blL: 0, lean: 8, head: 8, fU: 70, fL: 100, bU: 62, bL: 96 }),
  facepalm: P({ lean: 6, head: 14, fU: 38, fL: 172 }),
  "arms-crossed": P({ lean: -3, fU: 22, fL: -78, bU: -22, bL: 78 }),
  sad: P({ lean: 9, head: 20, fU: 3, fL: 0, bU: -3, bL: 0, crouch: 0.04 }),
  proud: P({ lean: -6, head: -9, fU: 42, fL: -28, bU: -42, bL: 28 }),
  decide: P({ lean: 6, head: 2, fU: 62, fL: 150, bU: -14, bL: -4, flU: 14, blU: -10, crouch: 0.03 }),
  phone: P({ head: 8, fU: 48, fL: 138, bU: -10, bL: -4 }), // celular frente al pecho: no tapa la cara
  worried: P({ head: 4, fU: 16, fL: 72, bU: 24, bL: 76, crouch: 0.02 }),
  /** De pie cortando pelo: brazo delantero a la altura de la cabeza del cliente sentado, el otro sujeta (peine). */
  cut: P({ lean: 10, head: 8, fU: 145, fL: 160, bU: 120, bL: 150 }),
};

const rad = (d: number) => (d * Math.PI) / 180;
const seg = (x: number, y: number, deg: number, len: number) => [x + Math.sin(rad(deg)) * len, y + Math.cos(rad(deg)) * len] as const;
const lerpJ = (a: J, b: J, t: number): J => Object.fromEntries(Object.keys(a).map((k) => [k, a[k as keyof J] + (b[k as keyof J] - a[k as keyof J]) * t])) as J;
const hashId = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Progreso con anticipación (retrocede un poco) y resorte con overshoot. */
const poseK = (since: number, fps: number, delay = 0) => {
  const s = since - delay;
  if (s < 0) return 0;
  if (s < 3) return -0.1 * Math.sin((Math.PI * s) / 3);
  return spring({ frame: s - 3, fps, config: { damping: 11, stiffness: 150, mass: 0.7 } });
};

export const Toon: React.FC<{ spec: CharacterSpec; style: VisualStyle; sceneFrames: number; size: number }> = ({ spec, style, size }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const voice = useContext(VoiceContext);
  const t = frame / fps;
  const seed = hashId(spec.id);

  // ---- pose actual / anterior ----
  const poses = [...spec.poses].sort((a, b) => a.at - b.at);
  let idx = 0;
  poses.forEach((p, i) => { if (t >= p.at) idx = i; });
  const cur = poses[idx];
  const prev = poses[Math.max(0, idx - 1)];
  const since = idx === 0 ? 999 : frame - cur.at * fps;
  const A = TOON_POSES[prev.pose] ?? TOON_POSES.idle;
  const B = TOON_POSES[cur.pose] ?? TOON_POSES.idle;
  const kBody = idx === 0 ? 1 : poseK(since, fps);
  const kArms = idx === 0 ? 1 : poseK(since, fps, 2); // solapamiento
  const kHead = idx === 0 ? 1 : poseK(since, fps, 3);
  const body = lerpJ(A, B, kBody);
  const arms = lerpJ(A, B, kArms);
  const headJ = lerpJ(A, B, kHead);
  let j: J = { ...body, fU: arms.fU, fL: arms.fL, bU: arms.bU, bL: arms.bL, head: headJ.head };

  // ---- ciclos y acción secundaria ----
  const moving = cur.pose === "walk" || cur.pose === "run";
  const cyc = cur.pose === "run" ? 2.6 : 1.7;
  const ph = t * Math.PI * 2 * cyc + seed;
  let bob = 0;
  if (moving) {
    const a = cur.pose === "run" ? 42 : 26;
    const s = Math.sin(ph);
    j = {
      ...j,
      flU: s * a, flL: s * a - Math.max(0, Math.cos(ph)) * a * 0.9,
      blU: -s * a, blL: -s * a - Math.max(0, -Math.cos(ph)) * a * 0.9,
      fU: -s * a * 0.8, fL: -s * a * 0.8 + (cur.pose === "run" ? 80 : 18),
      bU: s * a * 0.8, bL: s * a * 0.8 + (cur.pose === "run" ? 80 : 18),
    };
    bob = -Math.abs(Math.cos(ph)) * (cur.pose === "run" ? 12 : 7);
  }
  const breath = Math.sin(t * Math.PI * 2 * 0.3 + seed) ;
  j.lean += Math.sin(t * 0.9 + seed) * 1.4;
  j.head += Math.sin(t * 1.3 + seed * 0.5) * 2;
  if (cur.pose === "cut") {
    j.fL += Math.sin(t * 9 + seed) * 7; // tijereteo
    j.fU += Math.sin(t * 2.1 + seed) * 4;
  }
  if (cur.pose === "talk") {
    j.fL += Math.sin(t * 7.5 + seed) * 14;
    j.fU += Math.sin(t * 3.7 + seed) * 6;
  }

  // squash & stretch al llegar a la pose
  const sq = idx === 0 || since > 16 ? 0 : 0.07 * Math.sin((Math.PI * Math.max(0, since - 3)) / 13) * (1 - since / 16);
  const sy = 1 - sq + breath * 0.012;
  const sx = 1 + sq * 0.9;

  // ---- posición ----
  let x = spec.x;
  if (cur.toX !== undefined) {
    const next = poses[idx + 1];
    const endT = next ? next.at : cur.at + 2;
    x = interpolate(t, [cur.at, endT], [prevX(poses, idx, spec.x), cur.toX], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else x = prevX(poses, idx + 1, spec.x);
  const facing = cur.facing === "left" ? -1 : 1;
  const front = cur.facing === "front";

  // ---- geometría ----
  const il = style.illus;
  const pick = (o: Record<string, string>, k: number) => Object.values(o)[k % Object.values(o).length];
  // trazo fino (Diego, 2026-12-09: "las líneas negras de cada personaje son muy gruesas"): 3,5–5,5 px a escala 1
  const lw = Math.max(3.5, Math.min(5.5, style.lineWidth * 0.45));
  const line = style.charLine;
  // ilustrado: piel, ropa y pantalón con color propio (nombres de brand.illustration); si no, los del estilo
  const skin = il ? (spec.skin && il.skin[spec.skin]) || pick(il.skin, seed) : style.skin;
  const cloth = il ? (spec.color && (il.cloth[spec.color] ?? resolveColor(spec.color))) || pick(il.cloth, seed >> 3) : resolveColor(spec.color) ?? style.palette[0];
  // luz del mundo desde la izquierda: en coordenadas locales (el grupo se espeja con facing) la sombra cae hacia `sdir`
  const sdir = cur.facing === "left" ? -1 : 1;
  const uid = `${spec.id}-${seed}`;
  const hipY = -98 + j.crouch * 46 + bob;
  const torsoH = 80;
  const top = hipY - torsoH;
  const headR = 62;
  const neck = [0, top + 4] as const;
  // hombros bajo la barbilla (Diego, 2026-12-09: "los hombros están por delante de la cabeza")
  const shF = [front ? 27 : 12, top + 20] as const;
  const shB = [front ? -27 : -12, top + 20] as const;
  const hipF = [front ? 15 : 7, hipY] as const;
  const hipB = [front ? -15 : -7, hipY] as const;

  const limb = (o: readonly [number, number], u: number, l: number, lu: number, ll: number) => {
    const e = seg(o[0], o[1], u, lu);
    const h = seg(e[0], e[1], l, ll);
    // curva que pasa por el codo/rodilla: brazos "manguera" sin articulaciones rígidas
    const c = [2 * e[0] - (o[0] + h[0]) / 2, 2 * e[1] - (o[1] + h[1]) / 2];
    return { d: `M${o[0]},${o[1]} Q${c[0]},${c[1]} ${h[0]},${h[1]}`, end: h, angle: l };
  };
  const armB = limb(shB, j.bU, j.bL, 44, 42);
  const armF = limb(shF, j.fU, j.fL, 44, 42);
  const legB = limb(hipB, j.blU, j.blL, 50, 48);
  const legF = limb(hipF, j.flU, j.flL, 50, 48);

  const Limb: React.FC<{ d: string; w: number; color: string }> = ({ d, w, color }) => (
    <>
      <path d={d} stroke={line} strokeWidth={w + lw * 2} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
    </>
  );
  const Hand: React.FC<{ p: readonly [number, number]; dark?: boolean }> = ({ p, dark }) => <circle cx={p[0]} cy={p[1]} r={12} fill={dark ? back(skin) : skin} stroke={line} strokeWidth={lw} />;
  const Shoe: React.FC<{ p: readonly [number, number] }> = ({ p }) => (
    <ellipse cx={p[0] + (front ? 0 : 9)} cy={p[1] + 2} rx={front ? 15 : 20} ry={10} fill={il ? il.cloth.carbon : style.palette[3] ?? line} stroke={line} strokeWidth={lw} />
  );
  const pants = il ? (spec.pants && il.cloth[spec.pants]) || (seed % 2 ? il.cloth.carbon : il.cloth.indigo) : style.palette[2] ?? line;
  const back = (c: string) => (il ? shade(c, -0.28) : c); // miembros traseros más oscuros: profundidad
  const torso = `M${-38},${hipY + 6} C${-50},${hipY - 34} ${-36},${top + 8} ${-24},${top} Q0,${top - 10} 24,${top} C${36},${top + 8} ${50},${hipY - 34} ${38},${hipY + 6} Q0,${hipY + 20} ${-38},${hipY + 6} Z`;

  const px = x * width;
  const py = spec.y * height;
  const scale = (size / 300) * spec.scale;

  // silla: si el personaje se sienta en algún momento de la escena (sit/type), la silla está
  // ahí toda la escena, en la x y orientación de la primera pose sentada (no aparece por arte de magia)
  const seatIdx = spec.chair === false ? -1 : poses.findIndex((p) => SEATED.has(p.pose));
  const chair = seatIdx >= 0 && (
    <g transform={`translate(${prevX(poses, seatIdx + 1, spec.x) * width} ${py}) scale(${scale * (poses[seatIdx].facing === "left" ? -1 : 1)} ${scale})`}>
      {spec.chair === "barberia" ? (
        <BarberChair line={line} lw={lw} leather={style.palette[3] ?? line} chrome={style.palette[1] ?? style.ground} front={poses[seatIdx].facing === "front"} />
      ) : (
        <Chair line={line} lw={lw} fill={style.ground} accent={style.palette[1] ?? style.ground} front={poses[seatIdx].facing === "front"} />
      )}
    </g>
  );

  if (spec.empty) return <g>{chair}</g>; // solo el mueble (p. ej. "la silla de Mateo seguía vacía")

  return (
    <g>
    {chair}
    <g transform={`translate(${px} ${py}) scale(${scale * facing} ${scale})`}>
      {/* sombra de contacto (Diego: "parece que estuvieran en el aire"): penumbra ancha y difusa + núcleo oscuro bajo los pies */}
      {seatIdx < 0 && (
        <g>
          <defs><filter id={`toon-sh-${seed}`} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation={7} /></filter></defs>
          <ellipse cx={10} cy={5} rx={92 - j.crouch * 10} ry={17} fill={il ? il.shadow : "#000"} opacity={il ? 0.35 : 0.2} filter={`url(#toon-sh-${seed})`} />
          <ellipse cx={0} cy={3} rx={50 - j.crouch * 8} ry={8} fill={il ? il.shadow : "#000"} opacity={il ? 0.6 : 0.42} />
        </g>
      )}
      {/* brazo y pierna traseros */}
      <Limb d={legB.d} w={20} color={back(pants)} />
      <Shoe p={legB.end} />
      <Limb d={legF.d} w={20} color={pants} />
      <Shoe p={legF.end} />
      <g transform={`rotate(${j.lean} 0 ${hipY}) translate(0 ${hipY}) scale(${sx} ${sy}) translate(0 ${-hipY})`}>
        <Limb d={armB.d} w={17} color={back(cloth)} />
        <Hand p={armB.end} dark />
        <path d={torso} fill={cloth} stroke={line} strokeWidth={lw} strokeLinejoin="round" />
        {il && <Shading id={`t-${uid}`} d={torso} sdir={sdir} cx={0} cy={(top + hipY) / 2} rx={44} ry={80} shadow={il.shadow} rim={il.rim} night={il.mode === "noche"} lw={lw} />}
        {spec.accessory === "apron" && (
          <path d={`M-22,${top + 26} h44 v${torsoH - 10} q-22,12 -44,0 Z M-22,${top + 26} L-14,${top + 6} M22,${top + 26} L14,${top + 6}`} fill={skin} stroke={line} strokeWidth={lw * 0.7} />
        )}
        <Outfit kind={spec.outfit ?? "none"} top={top} hipY={hipY} torsoH={torsoH} skin={skin} line={line} lw={lw} cloth={cloth} dark={style.palette[3] ?? line} />
        {spec.accessory === "tie" && <path d={`M0,${top + 4} l-8,10 l8,40 l8,-40 z`} fill={style.palette[3] ?? line} stroke={line} strokeWidth={lw * 0.6} />}
        {spec.cape && (
          // capa de barbería: del cuello hasta las rodillas, cubre brazos y regazo (como en una barbería real)
          <path d={front
            ? `M-26,${top + 6} Q0,${top + 16} 26,${top + 6} L86,${hipY + 40} Q0,${hipY + 58} -86,${hipY + 40} Z`
            : `M-22,${top + 6} Q4,${top + 14} 26,${top + 4} C70,${top + 40} 110,${hipY - 6} 118,${hipY + 44} L-62,${hipY + 40} C-56,${hipY - 20} -44,${top + 30} -22,${top + 6} Z`}
            fill={style.text} opacity={0.94} stroke={line} strokeWidth={lw} strokeLinejoin="round" />
        )}
        {/* cuello visible: la cabeza se apoya sobre él y no se hunde en los hombros */}
        <path d={`M-13,${top - 14} L-13,${top + 6} Q0,${top + 11} 13,${top + 6} L13,${top - 14} Z`} fill={skin} stroke={line} strokeWidth={lw * 0.8} strokeLinejoin="round" />
        <path d={`M-13,${top + 1} Q0,${top + 6} 13,${top + 1}`} stroke="#000" strokeOpacity={0.14} strokeWidth={5} fill="none" />
        <g transform={`rotate(${j.head} ${neck[0]} ${neck[1]})`}>
          <Head cx={0} cy={top - headR + 2} r={headR} spec={spec} pose={cur} style={style} lw={lw} frame={frame} t={t} seed={seed} front={front} voiceMs={(voice.sceneStart + t) * 1000} words={voice.words} skin={skin} sdir={sdir} uid={uid} />
        </g>
        {!spec.cape && <Limb d={armF.d} w={17} color={cloth} />}
        <HeldProp kind={cur.hold ?? spec.hold ?? "none"} p={armF.end} angle={armF.angle} line={line} lw={lw} accent={style.palette[0]} light={skin} dark={style.palette[3] ?? line} />
        {!spec.cape && <Hand p={armF.end} />}
      </g>
    </g>
    </g>
  );
};

const SEATED = new Set(["sit", "sit-phone", "sit-sleep", "type"]);

/** Vestuario sobre el torso: delantal, bata, chaleco, buzo con capucha, uniforme con bolsillo. */
const Outfit: React.FC<{ kind: string; top: number; hipY: number; torsoH: number; skin: string; line: string; lw: number; cloth: string; dark: string }> = ({ kind, top, hipY, torsoH, skin, line, lw, cloth, dark }) => {
  const st = { stroke: line, strokeWidth: lw * 0.7, strokeLinejoin: "round" as const };
  switch (kind) {
    case "apron":
      return <path d={`M-22,${top + 26} h44 v${torsoH - 10} q-22,12 -44,0 Z M-22,${top + 26} L-14,${top + 6} M22,${top + 26} L14,${top + 6}`} fill={dark} {...st} />;
    case "coat":
      return (
        <g>
          <path d={`M-40,${hipY + 18} C-48,${hipY - 30} -36,${top + 8} -22,${top} L0,${top + 40} L22,${top} C36,${top + 8} 48,${hipY - 30} 40,${hipY + 18} Z`} fill={skin} {...st} />
          <path d={`M0,${top + 40} V${hipY + 14}`} {...st} fill="none" />
          <rect x={14} y={top + 52} width={14} height={10} rx={2} fill={cloth} {...st} />
        </g>
      );
    case "vest":
      return <path d={`M-34,${hipY + 4} C-44,${hipY - 30} -34,${top + 10} -22,${top + 2} L-6,${top + 44} L-6,${hipY + 10} Z M34,${hipY + 4} C44,${hipY - 30} 34,${top + 10} 22,${top + 2} L6,${top + 44} L6,${hipY + 10} Z`} fill={dark} {...st} />;
    case "hoodie":
      return (
        <g>
          <path d={`M-26,${top + 2} Q0,${top - 18} 26,${top + 2} Q0,${top + 16} -26,${top + 2} Z`} fill={cloth} {...st} />
          <path d={`M-20,${hipY - 30} h40 v18 h-40 Z`} fill={cloth} {...st} />
          <path d={`M-6,${top + 8} v18 M6,${top + 8} v18`} {...st} fill="none" />
        </g>
      );
    case "uniform":
      return (
        <g>
          <path d={`M-24,${top + 2} L0,${top + 22} L24,${top + 2}`} {...st} fill="none" />
          <rect x={10} y={top + 30} width={16} height={14} rx={3} fill={dark} {...st} />
          <circle cx={0} cy={top + 34} r={3} fill={line} />
          <circle cx={0} cy={top + 50} r={3} fill={line} />
        </g>
      );
    default:
      return null;
  }
};

/** Utilería en la mano delantera, girada con el antebrazo (`angle` en grados del segmento inferior). */
const HeldProp: React.FC<{ kind: string; p: readonly [number, number]; angle: number; line: string; lw: number; accent: string; light: string; dark: string }> = ({ kind, p, angle, line, lw, accent, light, dark }) => {
  if (kind === "none") return null;
  const st = { stroke: line, strokeWidth: lw * 0.7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const shapes: Record<string, React.ReactNode> = {
    phone: (<g><rect x={-12} y={-6} width={24} height={42} rx={5} fill={dark} {...st} /><rect x={-7} y={0} width={14} height={28} rx={2} fill={accent} opacity={0.85} /></g>),
    scissors: (<g><circle cx={-7} cy={-4} r={7} fill="none" {...st} /><circle cx={7} cy={-4} r={7} fill="none" {...st} /><path d="M-3,2 L10,40 M3,2 L-10,40" {...st} fill="none" /></g>),
    clipper: (<g><rect x={-11} y={-4} width={22} height={44} rx={9} fill={dark} {...st} /><rect x={-12} y={36} width={24} height={8} rx={2} fill={light} {...st} /><circle cx={0} cy={12} r={3} fill={accent} /></g>),
    cup: (<g><path d="M-14,4 h28 l-4,30 h-20 Z" fill={light} {...st} /><path d="M14,10 q10,2 0,14" fill="none" {...st} /><rect x={-14} y={12} width={28} height={7} fill={accent} /></g>),
    document: (<g><rect x={-16} y={-4} width={32} height={42} rx={3} fill={light} {...st} /><path d="M-9,8 h18 M-9,16 h18 M-9,24 h12" {...st} fill="none" /></g>),
    tablet: (<g><rect x={-22} y={-6} width={44} height={56} rx={6} fill={dark} {...st} /><rect x={-16} y={0} width={32} height={42} rx={2} fill={accent} opacity={0.8} /></g>),
    bag: (<g><path d="M-8,6 q8,-16 16,0" fill="none" {...st} /><rect x={-18} y={6} width={36} height={32} rx={5} fill={accent} {...st} /></g>),
    wrench: (<path d="M-4,0 h8 v34 a10,10 0 1 1 -8,0 Z" fill={light} {...st} />),
    coin: (<g><circle cx={0} cy={14} r={15} fill={accent} {...st} /><path d="M0,6 v16" {...st} fill="none" /></g>),
    pen: (<g><rect x={-4} y={-6} width={8} height={40} rx={3} fill={accent} {...st} /><path d="M-4,34 l4,10 l4,-10" fill={light} {...st} /></g>),
    megaphone: (<g><path d="M-6,0 l26,-14 v40 l-26,-14 Z" fill={accent} {...st} /><rect x={-14} y={0} width={10} height={12} rx={2} fill={dark} {...st} /></g>),
  };
  return <g transform={`translate(${p[0]} ${p[1]}) rotate(${-angle}) scale(1.5)`}>{shapes[kind]}</g>;
};

/** Silla de barbería: pedestal cromado, base redonda, cojín y respaldo acolchados, cabecero, apoyabrazos y reposapiés. */
const BarberChair: React.FC<{ line: string; lw: number; leather: string; chrome: string; front: boolean }> = ({ line, lw, leather, chrome, front }) => {
  const seatY = -70;
  const st = { stroke: line, strokeWidth: lw, strokeLinejoin: "round" as const };
  const base = (
    <g>
      <ellipse cx={0} cy={2} rx={66} ry={12} fill="#1B2440" opacity={0.25} />
      <ellipse cx={0} cy={-4} rx={46} ry={10} fill={chrome} {...st} />
      <rect x={-9} y={seatY + 14} width={18} height={-seatY - 18} fill={chrome} {...st} />
    </g>
  );
  return front ? (
    <g>
      {base}
      <rect x={-50} y={seatY - 128} width={100} height={124} rx={20} fill={leather} {...st} />
      <rect x={-30} y={seatY - 168} width={60} height={36} rx={14} fill={leather} {...st} />
      <rect x={-60} y={seatY - 6} width={120} height={26} rx={12} fill={leather} {...st} />
      <rect x={-74} y={seatY - 40} width={20} height={52} rx={8} fill={chrome} {...st} />
      <rect x={54} y={seatY - 40} width={20} height={52} rx={8} fill={chrome} {...st} />
      <rect x={-34} y={-30} width={68} height={10} rx={4} fill={chrome} {...st} />
    </g>
  ) : (
    <g>
      {base}
      {/* respaldo bajo (hasta los hombros) y sin cabecero de perfil: deja ver al barbero que trabaja detrás */}
      <rect x={-78} y={seatY - 96} width={30} height={106} rx={12} fill={leather} {...st} transform={`rotate(-8 -63 ${seatY})`} />
      <rect x={-70} y={seatY - 6} width={128} height={26} rx={12} fill={leather} {...st} />
      <rect x={-50} y={seatY - 42} width={86} height={14} rx={7} fill={chrome} {...st} />
      <path d={`M48,${seatY + 18} L64,-28 h22`} fill="none" {...st} strokeWidth={lw * 1.6} strokeLinecap="round" />
    </g>
  );
};

/** Silla simple (asiento a la altura de la cadera de las poses sentadas: crouch 0,48 → cadera en y ≈ −76). */
const Chair: React.FC<{ line: string; lw: number; fill: string; accent: string; front: boolean }> = ({ line, lw, fill, accent, front }) => {
  const seatY = -66;
  const st = { stroke: line, strokeWidth: lw, strokeLinejoin: "round" as const };
  return front ? (
    <g>
      <ellipse cx={0} cy={4} rx={70} ry={12} fill="#1B2440" opacity={0.25} />
      <rect x={-46} y={seatY - 120} width={92} height={110} rx={18} fill={accent} {...st} />
      <path d={`M-40,${seatY + 10} L-44,0 M40,${seatY + 10} L44,0`} {...st} strokeWidth={lw * 1.6} strokeLinecap="round" />
      <rect x={-56} y={seatY} width={112} height={20} rx={9} fill={accent} {...st} />
    </g>
  ) : (
    <g>
      <ellipse cx={4} cy={4} rx={70} ry={12} fill="#1B2440" opacity={0.25} />
      <path d={`M-52,${seatY + 14} L-58,0 M38,${seatY + 14} L44,0`} {...st} strokeWidth={lw * 1.8} strokeLinecap="round" />
      <path d={`M-52,${seatY + 14} L-58,0 M38,${seatY + 14} L44,0`} stroke={accent} strokeWidth={lw * 0.7} strokeLinecap="round" />
      <rect x={-76} y={seatY - 128} width={24} height={142} rx={10} fill={accent} {...st} />
      <rect x={-76} y={seatY} width={130} height={20} rx={9} fill={accent} {...st} />
    </g>
  );
};

/** x (0..ancho de locación) del personaje en el segundo `t`, con su caminata (toX): la usa el encuadre de planos. */
export function charXAt(spec: Pick<CharacterSpec, "x" | "poses">, t: number): number {
  const poses = [...spec.poses].sort((a, b) => a.at - b.at);
  let idx = 0;
  poses.forEach((p, i) => { if (t >= p.at) idx = i; });
  const cur = poses[idx];
  if (!cur) return spec.x;
  if (cur.toX === undefined) return prevX(poses, idx + 1, spec.x);
  const next = poses[idx + 1];
  const endT = next ? next.at : cur.at + 2;
  return interpolate(t, [cur.at, endT], [prevX(poses, idx, spec.x), cur.toX], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
}

function prevX(poses: CharacterSpec["poses"], upto: number, x0: number) {
  let x = x0;
  for (let i = 0; i < upto && i < poses.length; i++) if (poses[i].toX !== undefined) x = poses[i].toX!;
  return x;
}

const VOWELS = /[aeiouáéíóú]+/gi;

/** Sombreado en dos tonos + borde de luz (rim) dentro de una forma: sombra hacia `sdir`, luz por el lado contrario. */
const Shading: React.FC<{ id: string; d: string; sdir: number; cx: number; cy: number; rx: number; ry: number; shadow: string; rim: string; night: boolean; lw: number }> = ({ id, d, sdir, cx, cy, rx, ry, shadow, rim, night, lw }) => (
  <g>
    <defs><clipPath id={id}><path d={d} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      {/* sombra propia: media luna en el lado opuesto a la luz, más un oscurecido suave en la base */}
      <ellipse cx={cx + sdir * rx * 1.55} cy={cy + ry * 0.15} rx={rx * 0.95} ry={ry * 1.4} fill={shadow} opacity={night ? 0.34 : 0.2} />
      <ellipse cx={cx} cy={cy + ry * 1.25} rx={rx * 1.6} ry={ry * 0.55} fill={shadow} opacity={night ? 0.18 : 0.1} />
      <path d={d} transform={`translate(${sdir * 6} 4)`} fill="none" stroke={rim} strokeWidth={lw} opacity={night ? 0.85 : 0.55} />
    </g>
  </g>
);

const circleD = (cx: number, cy: number, r: number) => `M${cx - r},${cy} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 ${-r * 2},0 Z`;

/** Peinados del modo ilustrado. `layer` "atras" dibuja lo que va detrás de la cabeza (melena, moño). */
const Hair: React.FC<{ kind: string; layer: "atras" | "frente"; cx: number; cy: number; r: number; color: string; line: string; lw: number; front: boolean }> = ({ kind, layer, cx, cy, r, color, line, lw, front }) => {
  const st = { fill: color, stroke: line, strokeWidth: lw * 0.8, strokeLinejoin: "round" as const };
  const hi = shade(color, 0.25);
  const cap = `M${cx - r + 1},${cy - 2} Q${cx - r - 4},${cy - r - 8} ${cx + 4},${cy - r - 10} Q${cx + r + 6},${cy - r - 6} ${cx + r - 1},${cy - 4} Q${cx + r * 0.55},${cy - r * 0.62} ${cx + 8},${cy - r * 0.6} Q${cx - r * 0.35},${cy - r * 0.42} ${cx - r + 1},${cy - 2} Z`;
  if (layer === "atras") {
    if (kind === "largo") return <path d={`M${cx - r - 2},${cy - 10} Q${cx - r - 14},${cy + r * 1.1} ${cx - r * 0.5},${cy + r * 1.25} H${cx + r * 0.5} Q${cx + r + 14},${cy + r * 1.1} ${cx + r + 2},${cy - 10} Z`} {...st} />;
    if (kind === "mono") return <circle cx={cx - (front ? 0 : 14)} cy={cy - r - 12} r={r * 0.36} {...st} />;
    return null;
  }
  switch (kind) {
    case "none":
      return null;
    case "rapado":
      return <path d={cap} fill={color} opacity={0.55} />;
    case "rizado":
      return (
        <g>
          {Array.from({ length: 9 }).map((_, i) => {
            const a = Math.PI * (1.05 + (i / 8) * 0.9);
            return <circle key={i} cx={cx + Math.cos(a) * r * 0.92} cy={cy + Math.sin(a) * r * 0.92} r={r * 0.26} {...st} />;
          })}
          <circle cx={cx} cy={cy - r * 0.75} r={r * 0.32} {...st} />
        </g>
      );
    case "flequillo":
      return <path d={`${cap} M${cx - r * 0.6},${cy - r * 0.45} Q${cx - r * 0.1},${cy - r * 0.05} ${cx + r * 0.55},${cy - r * 0.42}`} {...st} />;
    default: // corto, largo y moño comparten el casco con raya
      return (
        <g>
          <path d={cap} {...st} />
          <path d={`M${cx - r * 0.35},${cy - r * 0.86} Q${cx + r * 0.1},${cy - r * 1.02} ${cx + r * 0.55},${cy - r * 0.78}`} stroke={hi} strokeWidth={lw * 0.9} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      );
  }
};

const Head: React.FC<{
  cx: number; cy: number; r: number; spec: CharacterSpec; pose: CharacterSpec["poses"][number]; style: VisualStyle; lw: number;
  frame: number; t: number; seed: number; front: boolean; voiceMs: number; words: { text: string; startMs: number; endMs: number }[];
  skin: string; sdir: number; uid: string;
}> = ({ cx, cy, r, spec, pose, style, lw, frame, t, seed, front, voiceMs, words, skin, sdir, uid }) => {
  const line = style.charLine;
  const face = pose.face;
  const fx = cx + (front ? 0 : 12);
  const eyeY = cy - 4;
  const ex = 21;

  // parpadeo: intervalos de 2,4–4 s con semilla por personaje
  const period = Math.round(72 + random(`blink-${seed}`) * 50);
  const ph = (frame + Math.round(random(`off-${seed}`) * period)) % period;
  const blink = face === "sleep" ? 0.08 : ph < 2 ? 0.15 : ph < 4 ? 0.45 : 1;
  const eyeR = face === "surprised" ? 1.25 : face === "happy" ? 0.95 : 1;
  const look = front ? 0 : 4;
  const pupil = face === "sad" ? 4 : face === "worried" ? -2 : 0;

  // boca: sincronía con la voz si está hablando
  const speaking = pose.pose === "talk";
  let mouthEl: React.ReactNode = null;
  const my = cy + 28;
  if (speaking && face !== "dead") {
    let open = 0;
    let rx = 12;
    const w = words.length ? wordAt(words, voiceMs) : null;
    if (w) {
      const txt = w.text.replace(/[^\p{L}]/gu, "");
      const groups = txt.match(VOWELS) ?? ["a"];
      const p = (voiceMs - w.startMs) / Math.max(1, w.endMs - w.startMs);
      const n = groups.length;
      const i = Math.min(n - 1, Math.floor(p * n));
      open = Math.pow(Math.sin(Math.PI * ((p * n) % 1)), 0.6);
      const v = groups[i].toLowerCase()[0];
      const shape: Record<string, [number, number]> = { a: [14, 15], á: [14, 15], e: [16, 9], é: [16, 9], i: [15, 6], í: [15, 6], o: [10, 13], ó: [10, 13], u: [7, 9], ú: [7, 9] };
      const [sx, sy] = shape[v] ?? [12, 10];
      rx = sx;
      open *= sy;
    } else if (!words.length) {
      open = Math.abs(Math.sin(t * 13)) * 12;
    }
    mouthEl =
      open > 1.5 ? (
        <g>
          <ellipse cx={fx} cy={my} rx={rx} ry={open} fill={line} />
          <ellipse cx={fx} cy={my + open * 0.45} rx={rx * 0.55} ry={open * 0.4} fill={style.illus ? style.illus.cloth.vino : style.palette[0]} opacity={0.8} />
        </g>
      ) : (
        <path d={`M${fx - 11},${my} Q${fx},${my + 4} ${fx + 11},${my}`} stroke={line} strokeWidth={lw * 0.8} fill="none" strokeLinecap="round" />
      );
  } else {
    const d: Record<string, string> = {
      happy: `M${fx - 12},${my - 2} Q${fx},${my + 11} ${fx + 12},${my - 2} Z`,
      sad: `M${fx - 13},${my + 8} Q${fx},${my - 6} ${fx + 13},${my + 8}`,
      angry: `M${fx - 13},${my + 4} L${fx + 13},${my + 1}`,
      worried: `M${fx - 13},${my + 4} Q${fx - 5},${my - 3} ${fx},${my + 4} T${fx + 13},${my + 4}`,
      smirk: `M${fx - 11},${my + 3} Q${fx + 6},${my + 8} ${fx + 15},${my - 5}`,
      dead: `M${fx - 11},${my + 2} L${fx + 11},${my + 2}`,
      sleep: `M${fx - 8},${my + 2} Q${fx},${my + 6} ${fx + 8},${my + 2}`,
      neutral: `M${fx - 11},${my + 2} Q${fx},${my + 6} ${fx + 11},${my + 2}`,
    };
    mouthEl =
      face === "surprised" ? (
        <ellipse cx={fx} cy={my + 4} rx={9} ry={12} fill={line} />
      ) : face === "happy" ? (
        <g>
          <path d={d.happy} fill={line} stroke={line} strokeWidth={lw * 0.5} strokeLinejoin="round" />
          <ellipse cx={fx} cy={my + 5} rx={6} ry={3} fill="#e8707a" />
        </g>
      ) : (
        <path d={d[face] ?? d.neutral} stroke={line} strokeWidth={lw * 0.8} fill="none" strokeLinecap="round" />
      );
  }

  const brow = (side: -1 | 1) => {
    const bx = fx + side * ex;
    const by = eyeY - 24 - (face === "surprised" ? 8 : 0);
    // a > 0 levanta la punta interior (tristeza, preocupación); a < 0 la baja (enojo)
    const a = ({ angry: -7, worried: 7, sad: 6, smirk: side === 1 ? 5 : 0, happy: 1.5 } as Record<string, number>)[face as string] ?? 0;
    const innerY = by - a;
    const outerY = by + a * 0.45;
    // ojo izquierdo (side -1): la punta interior es la derecha; ojo derecho: la izquierda
    const [yL, yR] = side === -1 ? [outerY, innerY] : [innerY, outerY];
    return <path d={`M${bx - 11},${yL} L${bx + 11},${yR}`} stroke={line} strokeWidth={lw * 0.9} strokeLinecap="round" />;
  };

  const acc = spec.accessory;
  const accent = style.palette[0];
  const il = style.illus;
  if (il) {
    const HAIRS = ["corto", "rizado", "corto", "flequillo", "largo"];
    const kind = spec.hair && spec.hair !== "auto" ? spec.hair : acc === "hair-long" ? "largo" : acc === "hair-bun" ? "mono" : HAIRS[seed % HAIRS.length];
    const hc = (spec.hairColor && il.hair[spec.hairColor]) || Object.values(il.hair)[(seed >> 2) % 4];
    const iris = shade(il.hair.castano, 0.15);
    const blushC = shade(skin, -0.18);
    return (
      <g>
        <Hair kind={kind} layer="atras" cx={cx} cy={cy} r={r} color={hc} line={line} lw={lw} front={front} />
        {/* orejas */}
        {front ? [-1, 1].map((s2) => <ellipse key={s2} cx={cx + s2 * (r - 2)} cy={cy + 6} rx={9} ry={13} fill={skin} stroke={line} strokeWidth={lw * 0.8} />)
          : <ellipse cx={cx - r * 0.35} cy={cy + 6} rx={9} ry={13} fill={skin} stroke={line} strokeWidth={lw * 0.8} />}
        <circle cx={cx} cy={cy} r={r} fill={skin} stroke={line} strokeWidth={lw} />
        <Shading id={`h-${uid}`} d={circleD(cx, cy, r)} sdir={sdir} cx={cx} cy={cy} rx={r * 0.8} ry={r} shadow={il.shadow} rim={il.rim} night={il.mode === "noche"} lw={lw} />
        <Hair kind={kind} layer="frente" cx={cx} cy={cy} r={r} color={hc} line={line} lw={lw} front={front} />
        <ellipse cx={fx - ex - 8} cy={cy + 17} rx={10} ry={5.5} fill={blushC} opacity={face === "happy" ? 0.55 : 0.32} />
        <ellipse cx={fx + ex + 8} cy={cy + 17} rx={10} ry={5.5} fill={blushC} opacity={face === "happy" ? 0.55 : 0.32} />
        {face === "dead" ? (
          <g stroke={line} strokeWidth={lw * 0.8} strokeLinecap="round">
            <path d={`M${fx - ex - 7},${eyeY - 7} l14,14 m0,-14 l-14,14`} />
            <path d={`M${fx + ex - 7},${eyeY - 7} l14,14 m0,-14 l-14,14`} />
          </g>
        ) : face === "sleep" ? (
          [-1, 1].map((s2) => <path key={s2} d={`M${fx + s2 * ex - 10},${eyeY + 2} Q${fx + s2 * ex},${eyeY + 9} ${fx + s2 * ex + 10},${eyeY + 2}`} stroke={line} strokeWidth={lw * 0.9} fill="none" strokeLinecap="round" />)
        ) : (
          [-1, 1].map((s2) => (
            <g key={s2} transform={`translate(${fx + s2 * ex} ${eyeY}) scale(1 ${blink * eyeR}) translate(${-(fx + s2 * ex)} ${-eyeY})`}>
              <ellipse cx={fx + s2 * ex} cy={eyeY} rx={11 * eyeR} ry={14 * eyeR} fill="#FBF8F1" stroke={line} strokeWidth={lw * 0.6} />
              <circle cx={fx + s2 * ex + look} cy={eyeY + 2 + pupil} r={7.5} fill={iris} />
              <circle cx={fx + s2 * ex + look} cy={eyeY + 2 + pupil} r={4} fill={line} />
              <circle cx={fx + s2 * ex + look + 2.5} cy={eyeY - 1 + pupil} r={2.2} fill="#fff" />
              <circle cx={fx + s2 * ex + look - 2} cy={eyeY + 5 + pupil} r={1.1} fill="#fff" opacity={0.8} />
              {/* párpado superior: línea de pestañas */}
              <path d={`M${fx + s2 * ex - 11 * eyeR},${eyeY - 4} Q${fx + s2 * ex},${eyeY - 16 * eyeR} ${fx + s2 * ex + 11 * eyeR},${eyeY - 4}`} stroke={line} strokeWidth={lw * 0.9} fill="none" strokeLinecap="round" />
            </g>
          ))
        )}
        {face !== "dead" && face !== "sleep" && [brow(-1), brow(1)].map((b, i) => <React.Fragment key={i}>{b}</React.Fragment>)}
        {/* nariz */}
        <path d={`M${fx + (front ? 0 : 6)},${cy + 4} q${front ? 5 : 9},8 ${front ? 0 : -2},12`} stroke={shade(skin, -0.35)} strokeWidth={lw * 0.7} fill="none" strokeLinecap="round" />
        {acc === "beard" && <path d={`M${cx - r + 2},${cy + 12} Q${cx - r + 6},${cy + r + 14} ${cx},${cy + r + 16} Q${cx + r - 6},${cy + r + 14} ${cx + r - 2},${cy + 12} Q${cx + 24},${cy + 26} ${cx},${cy + 22} Q${cx - 24},${cy + 26} ${cx - r + 2},${cy + 12} Z`} fill={hc} stroke={line} strokeWidth={lw * 0.6} strokeLinejoin="round" />}
        {mouthEl}
        {acc === "mustache" && <path d={`M${fx - 18},${my - 8} Q${fx - 8},${my - 16} ${fx},${my - 9} Q${fx + 8},${my - 16} ${fx + 18},${my - 8} Q${fx},${my - 2} ${fx - 18},${my - 8} Z`} fill={hc} />}
        {acc === "glasses" && (
          <g stroke={line} strokeWidth={lw * 0.6} fill="none">
            <circle cx={fx - ex} cy={eyeY} r={18} />
            <circle cx={fx + ex} cy={eyeY} r={18} />
            <path d={`M${fx - 3},${eyeY} h6`} />
          </g>
        )}
        {acc === "cap" && <path d={`M${cx - r},${cy - 14} Q${cx},${cy - r - 34} ${cx + r},${cy - 14} Z M${cx + r - 10},${cy - 16} h40`} fill={il.cloth.terracota} stroke={line} strokeWidth={lw} strokeLinejoin="round" />}
      </g>
    );
  }
  return (
    <g>
      {acc === "hair-long" && <path d={`M${cx - r - 4},${cy + 40} Q${cx - r - 10},${cy - r} ${cx},${cy - r - 8} Q${cx + r + 10},${cy - r} ${cx + r + 4},${cy + 40} Z`} fill={style.palette[1]} stroke={line} strokeWidth={5} />}
      <circle cx={cx} cy={cy} r={r} fill={style.skin} stroke={line} strokeWidth={lw} />
      {(acc === "hair-long" || acc === "hair-bun") && (
        <path d={`M${cx - r + 2},${cy - 6} Q${cx - r + 4},${cy - r - 4} ${cx},${cy - r - 4} Q${cx + r - 4},${cy - r - 4} ${cx + r - 2},${cy - 6} Q${cx + 18},${cy - 44} ${cx - 10},${cy - 40} Q${cx - 36},${cy - 36} ${cx - r + 2},${cy - 6} Z`} fill={style.palette[1]} stroke={line} strokeWidth={lw * 0.8} strokeLinejoin="round" />
      )}
      {/* rubor */}
      <ellipse cx={fx - ex - 6} cy={cy + 16} rx={9} ry={5} fill={accent} opacity={face === "happy" ? 0.35 : 0.15} />
      <ellipse cx={fx + ex + 6} cy={cy + 16} rx={9} ry={5} fill={accent} opacity={face === "happy" ? 0.35 : 0.15} />
      {face === "dead" ? (
        <g stroke={line} strokeWidth={lw * 0.8} strokeLinecap="round">
          <path d={`M${fx - ex - 7},${eyeY - 7} l14,14 m0,-14 l-14,14`} />
          <path d={`M${fx + ex - 7},${eyeY - 7} l14,14 m0,-14 l-14,14`} />
        </g>
      ) : (
        [-1, 1].map((s) => (
          <g key={s} transform={`translate(${fx + s * ex} ${eyeY}) scale(1 ${blink * eyeR}) translate(${-(fx + s * ex)} ${-eyeY})`}>
            <ellipse cx={fx + s * ex} cy={eyeY} rx={12 * eyeR} ry={15 * eyeR} fill="#fff" stroke={line} strokeWidth={lw * 0.7} />
            <circle cx={fx + s * ex + look} cy={eyeY + 2 + pupil} r={6.5} fill={line} />
            <circle cx={fx + s * ex + look + 2} cy={eyeY - 1 + pupil} r={2} fill="#fff" />
            {/* párpado superior HORIZONTAL (Diego, 2026-12-09: los párpados iban en diagonal "de arriba a abajo"; deben ir
                horizontales): corta el ojo con un borde recto; la emoción la lleva la ceja */}
            {(() => {
              const drop = ({ sad: 9, worried: 6, angry: 8, sleep: 0, smirk: s === 1 ? 7 : 0 } as Record<string, number>)[face as string];
              if (!drop) return null;
              const cxE = fx + s * ex;
              const top = eyeY - 15 * eyeR - 2;
              const yl = top + 2 + drop;
              return (
                <g clipPath={`url(#ojo-${seed}-${s})`}>
                  <rect x={cxE - 14 * eyeR} y={top} width={28 * eyeR} height={yl - top} fill={style.skin} />
                  <path d={`M${cxE - 14 * eyeR},${yl} H${cxE + 14 * eyeR}`} stroke={line} strokeWidth={lw * 0.7} />
                </g>
              );
            })()}
            <clipPath id={`ojo-${seed}-${s}`}><ellipse cx={fx + s * ex} cy={eyeY} rx={12 * eyeR} ry={15 * eyeR} /></clipPath>
            {({ sad: 1, worried: 1, angry: 1, smirk: s === 1 ? 1 : 0 } as Record<string, number>)[face as string] ? (
              <ellipse cx={fx + s * ex} cy={eyeY} rx={12 * eyeR} ry={15 * eyeR} fill="none" stroke={line} strokeWidth={lw * 0.7} />
            ) : null}
          </g>
        ))
      )}
      {face !== "dead" && face !== "sleep" && [brow(-1), brow(1)].map((b, i) => <React.Fragment key={i}>{b}</React.Fragment>)}
      {/* barba café (no del color de línea: se fundía con la boca y parecía una boca gigante) */}
      {acc === "beard" && <path d={`M${cx - r + 2},${cy + 12} Q${cx - r + 6},${cy + r + 14} ${cx},${cy + r + 16} Q${cx + r - 6},${cy + r + 14} ${cx + r - 2},${cy + 12} Q${cx + 24},${cy + 26} ${cx},${cy + 22} Q${cx - 24},${cy + 26} ${cx - r + 2},${cy + 12} Z`} fill="#6b4a33" stroke={line} strokeWidth={lw * 0.6} strokeLinejoin="round" />}
      {mouthEl}
      {/* bigote café y delgado sobre la boca (negro y grueso se leía como labios) */}
      {acc === "mustache" && <path d={`M${fx - 20},${my - 6} Q${fx - 10},${my - 14} ${fx},${my - 10} Q${fx + 10},${my - 14} ${fx + 20},${my - 6} Q${fx + 9},${my - 9} ${fx},${my - 7} Q${fx - 9},${my - 9} ${fx - 20},${my - 6} Z`} fill="#5a3b28" stroke={line} strokeWidth={lw * 0.35} strokeLinejoin="round" />}
      {acc === "glasses" && (
        <g stroke={line} strokeWidth={lw * 0.6} fill="none">
          <circle cx={fx - ex} cy={eyeY} r={18} />
          <circle cx={fx + ex} cy={eyeY} r={18} />
          <path d={`M${fx - 3},${eyeY} h6`} />
        </g>
      )}
      {acc === "cap" && <path d={`M${cx - r},${cy - 14} Q${cx},${cy - r - 34} ${cx + r},${cy - 14} Z M${cx + r - 10},${cy - 16} h40`} fill={accent} stroke={line} strokeWidth={lw} strokeLinejoin="round" />}
      {acc === "chef" && (
        <path d={`M${cx - 40},${cy - r + 14} v-26 q-26,-10 -14,-36 q10,-22 34,-12 q12,-24 40,-10 q26,-10 32,16 q20,14 -2,42 v26 Z`} fill="#fff" stroke={line} strokeWidth={lw} strokeLinejoin="round" />
      )}
      {acc === "helmet" && <path d={`M${cx - r - 6},${cy - 6} A${r + 6},${r + 6} 0 0 1 ${cx + r + 6},${cy - 6} Z`} fill={accent} stroke={line} strokeWidth={lw} />}
      {acc === "hair-bun" && <circle cx={cx} cy={cy - r - 14} r={20} fill={line} />}
      {acc === "bow" && <path d={`M${cx + 18},${cy - r + 2} l-22,-14 v28 z m0,0 l22,-14 v28 z`} fill={accent} stroke={line} strokeWidth={lw * 0.6} />}
    </g>
  );
};
