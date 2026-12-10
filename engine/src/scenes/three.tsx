import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CaptionBandContext } from "../captions/Captions";
import { useCurrentFrame, useFormat } from "../kit/primitives";
import { SITE } from "../kit/tokens";
import { trackAt } from "../anim/track";
import type { VisualStyle } from "../styles";
import { resolveSet, Sky, Glow, Vignette } from "../sets";
import { Stage, useStage } from "../Stage";
import { useMouth, type ObjFace } from "./phoneFace";
import { clamp, buzz, displayCss, Emph } from "./common";
import type { SceneProps } from "./index";

/* ---------- THREE: objeto 3D (por ahora "phone": celular narrador con cara) ----------
 * Todo el movimiento sale del cuadro: aquí se calcula la pose con useCurrentFrame y se pasa al
 * canvas como props. Prohibido useFrame() de r3f y cualquier reloj propio (parpadea en render).
 * Look 2D de la marca: MeshToonMaterial de 3 tonos + contorno (casco invertido), sin tone mapping.
 *
 * props:
 *   model "phone" (por defecto)
 *   keys  [{at, dur=0.6, ease="power2.inOut", rx, ry, rz (grados), x, y, z (alturas de celular), s}]
 *         poses del objeto; cada una se alcanza desde la anterior en `dur`. Sin keys: entrada girando desde abajo.
 *   cam   [{at, dur, dist, az, el, fov}]  cámara: distancia (1 = celular a ~62 % del alto), azimut y elevación en grados.
 *   faces [{at, face}] · talk (true) · screen "face" | "off" · glow [s] · shakes [s] · idle (true)
 *   clock "9:41" · caption · fill (0.62; 0.5 con gancho arriba) · aim (alturas que baja el celular) · bgDim (con set)
 */

type Pose = { rx: number; ry: number; rz: number; x: number; y: number; z: number; s: number };
type Key = Partial<Pose> & { at: number; dur?: number; ease?: string };
type Cam = { dist: number; az: number; el: number; fov: number };
type CamKey = Partial<Cam> & { at: number; dur?: number; ease?: string };

const BASE: Pose = { rx: 0, ry: 0, rz: 0, x: 0, y: 0, z: 0, s: 1 };
const ENTRADA: Key[] = [
  { at: 0, dur: 0, ry: -170, rx: 18, y: -1.4, s: 0.7 },
  { at: 0, dur: 0.8, ry: -14, rx: 4, y: 0, s: 1, ease: "back.out(1.3)" },
];

const lastAt = <T extends { at?: number }>(arr: T[] | undefined, t: number, def: T): T => {
  let cur = def;
  let at = -99;
  for (const x of arr ?? []) if (t >= (x.at ?? 0) && (x.at ?? 0) >= at) { cur = x; at = x.at ?? 0; }
  return cur;
};

/* ---------- pantalla: cara dibujada en canvas 2D (mismo diseño que PhoneFace SVG) ---------- */
const TEX_W = 512;
const TEX_H = Math.round(TEX_W * 1.86);

function drawScreen(ctx: CanvasRenderingContext2D, o: { t: number; face: ObjFace; mouth: [number, number]; talk: boolean; on: boolean; glow: number; bg: string; ink: string; accent: string; clock: string; gloss?: number }) {
  const w = TEX_W;
  const h = TEX_H;
  const r = w * 0.09;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, r);
  ctx.clip();
  ctx.fillStyle = o.on ? o.bg : "#0c0c0f";
  ctx.fillRect(0, 0, w, h);
  if (!o.on) { ctx.restore(); return; }
  if (o.glow > 0) {
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, h * 0.6);
    g.addColorStop(0, o.accent + "aa");
    g.addColorStop(1, o.accent + "00");
    ctx.globalAlpha = o.glow;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }
  // barra de estado
  ctx.fillStyle = o.ink;
  ctx.font = `700 ${w * 0.055}px sans-serif`;
  ctx.textBaseline = "middle";
  ctx.fillText(o.clock, w * 0.09, w * 0.08);
  // señal: 4 barras crecientes
  for (let i = 0; i < 4; i++) {
    const bh = w * (0.014 + i * 0.008);
    ctx.globalAlpha = i < 3 ? 1 : 0.4;
    ctx.fillRect(w * (0.665 + i * 0.02), w * 0.098 - bh, w * 0.012, bh);
  }
  ctx.globalAlpha = 1;
  // batería: contorno redondeado, carga y polo
  ctx.strokeStyle = o.ink;
  ctx.lineWidth = w * 0.006;
  ctx.beginPath();
  ctx.roundRect(w * 0.78, w * 0.058, w * 0.095, w * 0.046, w * 0.012);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(w * 0.787, w * 0.065, w * 0.06, w * 0.032, w * 0.007);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(w * 0.879, w * 0.072, w * 0.009, w * 0.018, w * 0.004);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(w * 0.36, w * 0.045, w * 0.28, w * 0.07, w * 0.035);
  ctx.fillStyle = "#000";
  ctx.fill();

  const { t, face, talk } = o;
  const [mw, mo] = o.mouth;
  const cx = w / 2;
  const eyeY = h * 0.36;
  const eyeDx = w * 0.2;
  const er = w * 0.085;
  const blinkPhase = (t + 0.7) % 3.1;
  const blink = blinkPhase < 0.15 ? Math.sin((blinkPhase / 0.15) * Math.PI) : 0;
  const lid = face === "sleepy" ? 0.55 : face === "sad" ? 0.3 : face === "surprised" ? -0.15 : 0;
  const openK = Math.max(0.06, 1 - Math.max(0, lid) - blink * (1 - Math.max(0, lid)));
  const eyeR = er * (face === "surprised" ? 1.2 : 1);
  const look = Math.sin(t * 0.9) * er * 0.25;
  ctx.strokeStyle = o.ink;
  ctx.fillStyle = o.ink;
  ctx.lineCap = "round";
  for (const side of [-1, 1] as const) {
    // ceja
    const bx = cx + side * eyeDx;
    const by = eyeY - eyeR * 1.7;
    const a = (face === "worried" || face === "sad" ? 0.4 : face === "proud" ? -0.12 : 0) * er;
    const lift = face === "surprised" ? -er * 0.5 : face === "worried" ? -er * 0.2 : 0;
    const dx = er * 1.1;
    const inner = by + lift - a;
    const outer = by + lift + a * 0.5;
    const [y1, y2] = side === -1 ? [outer, inner] : [inner, outer];
    ctx.lineWidth = er * 0.32;
    ctx.beginPath();
    ctx.moveTo(bx - dx, y1);
    ctx.lineTo(bx + dx, y2);
    ctx.stroke();
    // ojo
    if (face === "happy" && !talk && blink === 0) {
      ctx.lineWidth = er * 0.4;
      ctx.beginPath();
      ctx.moveTo(bx - eyeR, eyeY + eyeR * 0.3);
      ctx.quadraticCurveTo(bx, eyeY - eyeR * 1.1, bx + eyeR, eyeY + eyeR * 0.3);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(bx, eyeY, eyeR, eyeR * openK, 0, 0, Math.PI * 2);
      ctx.fill();
      if (openK > 0.4) {
        ctx.fillStyle = o.accent;
        ctx.beginPath();
        ctx.arc(bx + look + eyeR * 0.3, eyeY - eyeR * 0.35 * openK, eyeR * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = o.ink;
      }
    }
  }
  // boca
  const my = h * 0.6;
  const mr = w * 0.13;
  ctx.lineWidth = er * 0.4;
  ctx.beginPath();
  if (mo > 0.08) {
    ctx.ellipse(cx, my, mr * mw * 0.8, mr * 0.85 * mo + 2, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === "surprised") {
    ctx.ellipse(cx, my, mr * 0.35, mr * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const curve = face === "happy" || face === "proud" ? mr * 0.6 : face === "sad" || face === "worried" ? -mr * 0.45 : mr * 0.12;
    ctx.moveTo(cx - mr, my);
    ctx.quadraticCurveTo(cx, my + curve, cx + mr, my);
    ctx.stroke();
  }
  // reflejo del vidrio: franja diagonal suave que se desliza con el giro (o.gloss)
  {
    const gx = w * (0.5 + (o.gloss ?? 0) * 0.6);
    const band = ctx.createLinearGradient(gx - w * 0.5, 0, gx + w * 0.5, h * 0.55);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.45, "rgba(255,255,255,0.07)");
    band.addColorStop(0.5, "rgba(255,255,255,0.13)");
    band.addColorStop(0.56, "rgba(255,255,255,0.06)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, w, h);
  }
  if (face === "sleepy") {
    ctx.font = `800 ${er * 1.4}px sans-serif`;
    for (let i = 0; i < 3; i++) {
      const q = (t * 0.6 + i / 3) % 1;
      ctx.globalAlpha = interpolate(q, [0, 0.2, 0.8, 1], [0, 0.8, 0.8, 0]);
      ctx.fillText("z", cx + w * 0.22 + q * w * 0.12, eyeY - er * 2.5 - q * h * 0.12);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

/* ---------- material toon de 3 tonos (look plano de la marca) ---------- */
const useToonRamp = () =>
  useMemo(() => {
    const data = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }, []);

/** Malla con contorno de dibujo (casco invertido, BackSide): el borde de la marca en 3D. */
const Outlined: React.FC<{ geo: THREE.BufferGeometry; color: string; line: string; ramp: THREE.Texture; width?: number; position?: [number, number, number]; rotation?: [number, number, number] }> = ({ geo, color, line, ramp, width = 0.025, position, rotation }) => (
  <group position={position} rotation={rotation}>
    <mesh geometry={geo}>
      <meshToonMaterial color={color} gradientMap={ramp} />
    </mesh>
    <mesh geometry={geo} scale={1 + width}>
      <meshBasicMaterial color={line} side={THREE.BackSide} />
    </mesh>
  </group>
);

const W = 1;
const H = 1.86;
const D = 0.11;

const Phone3D: React.FC<{ pose: Pose; style: VisualStyle; screen: { t: number; face: ObjFace; mouth: [number, number]; talk: boolean; on: boolean; glow: number; clock: string } }> = ({ pose, style, screen }) => {
  const ramp = useToonRamp();
  // vidrio trasero un punto más claro que la pantalla: sobre fondos oscuros la silueta debe leerse
  const body = style.ink === style.text ? "#34343f" : style.ink;
  // bisel de metal: neutro (material, no marca); separa frente, canto y espalda de un vistazo
  const metal = "#9aa0ab";
  const metalDark = "#5d626c";
  const accent = style.palette[0];
  const line = style.charLine ?? "#000";
  const geos = useMemo(() => ({
    rim: new RoundedBoxGeometry(W, H, D, 8, 0.1),
    back: new RoundedBoxGeometry(W * 0.955, H * 0.976, D * 0.16, 6, 0.085),
    front: new RoundedBoxGeometry(W * 0.972, H * 0.986, D * 0.08, 6, 0.09),
    screen: new THREE.PlaneGeometry(W * 0.93, H * 0.95),
    bump: new RoundedBoxGeometry(W * 0.4, W * 0.4, D * 0.32, 5, 0.07),
    ring: new THREE.CylinderGeometry(W * 0.075, W * 0.075, D * 0.34, 40),
    glass: new THREE.CylinderGeometry(W * 0.058, W * 0.058, D * 0.36, 40),
    iris: new THREE.CircleGeometry(W * 0.03, 32),
    glint: new THREE.CircleGeometry(W * 0.011, 16),
    flash: new THREE.CircleGeometry(W * 0.026, 24),
    mic: new THREE.CircleGeometry(W * 0.008, 12),
    power: new RoundedBoxGeometry(D * 0.3, H * 0.13, D * 0.42, 2, 0.012),
    volume: new RoundedBoxGeometry(D * 0.3, H * 0.075, D * 0.42, 2, 0.012),
    action: new RoundedBoxGeometry(D * 0.3, H * 0.035, D * 0.42, 2, 0.01),
    port: new RoundedBoxGeometry(W * 0.13, D * 0.06, D * 0.34, 3, 0.012),
    hole: new THREE.CylinderGeometry(D * 0.07, D * 0.07, D * 0.06, 12),
    shadow: new THREE.CircleGeometry(0.5, 48),
  }), []);
  const { canvas, tex } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = TEX_W;
    c.height = TEX_H;
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 8;
    return { canvas: c, tex: tx };
  }, []);
  const d2r = Math.PI / 180;
  // reflejo del vidrio: la franja se desliza con el giro del celular (sale de la pose, no de un reloj)
  const gloss = Math.sin(pose.ry * d2r) * 0.9 + pose.rx * 0.012 + pose.rz * 0.01;
  // se dibuja en el render (síncrono, determinista): el canvas sale ya pintado en este cuadro
  const ctx = canvas.getContext("2d");
  if (ctx) {
    drawScreen(ctx, { ...screen, bg: style.bgTop, ink: style.text, accent, gloss });
    tex.needsUpdate = true;
  }
  // espalda: brillo del vidrio (se desliza con el giro) + logo con el handle del brand pack, dibujados en cada cuadro
  const back = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = Math.round(384 * (H * 0.95) / (W * 0.93));
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    return { c, tx };
  }, []);
  const bctx = back.c.getContext("2d");
  if (bctx) {
    const bw = back.c.width;
    const bh = back.c.height;
    bctx.clearRect(0, 0, bw, bh);
    const gx = bw * (0.5 - gloss * 0.6);
    const band = bctx.createLinearGradient(gx - bw * 0.6, 0, gx + bw * 0.6, bh * 0.5);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.44, "rgba(255,255,255,0.06)");
    band.addColorStop(0.5, "rgba(255,255,255,0.16)");
    band.addColorStop(0.57, "rgba(255,255,255,0.05)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    bctx.fillStyle = band;
    bctx.fillRect(0, 0, bw, bh);
    if (SITE.handle) {
      bctx.fillStyle = accent;
      bctx.beginPath();
      bctx.arc(bw / 2, bh * 0.5, bw * 0.06, 0, Math.PI * 2);
      bctx.fill();
      bctx.fillStyle = "rgba(255,255,255,0.8)";
      bctx.font = `700 ${bw * 0.07}px sans-serif`;
      bctx.textAlign = "center";
      bctx.textBaseline = "middle";
      bctx.fillText(SITE.handle, bw / 2, bh * 0.5 + bw * 0.13, bw * 0.9);
    }
    back.tx.needsUpdate = true;
  }
  const shadowTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    rg.addColorStop(0, "rgba(0,0,0,0.55)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  const shadowK = Math.max(0.25, 1 - Math.max(0, pose.y) * 0.5); // la sombra se achica al subir
  const zb = -D / 2; // cara trasera
  const cam = { x: W * 0.2, y: H * 0.34 }; // vista desde atrás queda arriba a la izquierda, como un celular real
  const lenses: [number, number][] = [[-0.085, 0.085], [-0.085, -0.085], [0.085, 0]];
  return (
    <>
      <mesh geometry={geos.shadow} position={[pose.x, -H * 0.62, -0.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5 * shadowK * pose.s, 0.9 * shadowK * pose.s, 1]}>
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
      <group position={[pose.x, pose.y, pose.z]} rotation={[pose.rx * d2r, pose.ry * d2r, pose.rz * d2r]} scale={pose.s}>
        {/* canto de metal (silueta con contorno) */}
        <Outlined geo={geos.rim} color={metal} line={line} ramp={ramp} width={0.022} />
        {/* frente: vidrio negro con borde fino y pantalla encima */}
        <mesh geometry={geos.front} position={[0, 0, D / 2 - D * 0.03]}>
          <meshToonMaterial color="#0b0b0f" gradientMap={ramp} />
        </mesh>
        <mesh geometry={geos.screen} position={[0, 0, D / 2 + 0.012]}>
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
        {/* espalda: vidrio del color del cuerpo, inserto dentro del canto */}
        <mesh geometry={geos.back} position={[0, 0, zb + D * 0.05]}>
          <meshToonMaterial color={body} gradientMap={ramp} />
        </mesh>
        <mesh geometry={geos.screen} position={[0, 0, zb - 0.006]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial map={back.tx} transparent depthWrite={false} toneMapped={false} />
        </mesh>
        {/* módulo de cámara: placa de acento con 3 lentes (anillo de metal, vidrio, iris y brillo), flash y micrófono */}
        <Outlined geo={geos.bump} color={accent} line={line} ramp={ramp} width={0.045} position={[cam.x, cam.y, zb - D * 0.12]} />
        {lenses.map(([dx, dy], i) => {
          const lx = cam.x + dx * W;
          const ly = cam.y + dy * W;
          return (
            <group key={i}>
              <mesh geometry={geos.ring} position={[lx, ly, zb - D * 0.3]} rotation={[Math.PI / 2, 0, 0]}>
                <meshToonMaterial color={metalDark} gradientMap={ramp} />
              </mesh>
              <mesh geometry={geos.glass} position={[lx, ly, zb - D * 0.33]} rotation={[Math.PI / 2, 0, 0]}>
                <meshToonMaterial color="#0e0f16" gradientMap={ramp} />
              </mesh>
              <mesh geometry={geos.iris} position={[lx, ly, zb - D * 0.52]} rotation={[0, Math.PI, 0]}>
                <meshBasicMaterial color="#26355a" toneMapped={false} />
              </mesh>
              <mesh geometry={geos.glint} position={[lx + W * 0.02, ly + W * 0.022, zb - D * 0.53]} rotation={[0, Math.PI, 0]}>
                <meshBasicMaterial color="#ffffff" transparent opacity={0.85} toneMapped={false} />
              </mesh>
            </group>
          );
        })}
        <mesh geometry={geos.flash} position={[cam.x + 0.085 * W, cam.y + 0.105 * W, zb - D * 0.29]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial color="#fff2c4" toneMapped={false} />
        </mesh>
        <mesh geometry={geos.mic} position={[cam.x + 0.085 * W, cam.y - 0.105 * W, zb - D * 0.29]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial color="#111" toneMapped={false} />
        </mesh>
        {/* botones: encendido a la derecha; volumen y acción a la izquierda (vista de frente) */}
        <Outlined geo={geos.power} color={metal} line={line} ramp={ramp} width={0.06} position={[W / 2 + D * 0.04, H * 0.16, 0]} />
        <Outlined geo={geos.action} color={metal} line={line} ramp={ramp} width={0.08} position={[-W / 2 - D * 0.04, H * 0.3, 0]} />
        <Outlined geo={geos.volume} color={metal} line={line} ramp={ramp} width={0.06} position={[-W / 2 - D * 0.04, H * 0.2, 0]} />
        <Outlined geo={geos.volume} color={metal} line={line} ramp={ramp} width={0.06} position={[-W / 2 - D * 0.04, H * 0.11, 0]} />
        {/* canto inferior: puerto de carga y rejillas de parlante/micrófono */}
        <mesh geometry={geos.port} position={[0, -H / 2 + D * 0.015, 0]}>
          <meshToonMaterial color="#08080b" gradientMap={ramp} />
        </mesh>
        {[-1, 1].flatMap((side) => [0, 1, 2, 3, 4].map((k) => (
          <mesh key={`${side}-${k}`} geometry={geos.hole} position={[side * (W * 0.13 + k * D * 0.22), -H / 2 + D * 0.012, 0]}>
            <meshBasicMaterial color="#0a0a0d" toneMapped={false} />
          </mesh>
        )))}
      </group>
    </>
  );
};

/** Cámara guiada por el cuadro (sin controles ni reloj). */
const CamRig: React.FC<{ cam: Cam; base: number; aim: number }> = ({ cam, base, aim }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    const d2r = Math.PI / 180;
    const dist = base * cam.dist;
    camera.position.set(dist * Math.sin(cam.az * d2r) * Math.cos(cam.el * d2r), aim + dist * Math.sin(cam.el * d2r), dist * Math.cos(cam.az * d2r) * Math.cos(cam.el * d2r));
    camera.fov = cam.fov;
    camera.near = 0.1;
    camera.far = 100;
    camera.lookAt(0, aim, 0);
    camera.updateProjectionMatrix();
  });
  return null;
};

export const ThreeScene: React.FC<SceneProps> = ({ scene, style, flat }) => {
  const p = scene.props as Record<string, any>;
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = useFormat();
  const t = frame / fps;
  // el objeto vive sobre la franja de subtítulos: el canvas termina donde empiezan
  const capBand = React.useContext(CaptionBandContext);
  const canvasH = capBand ? Math.round(capBand[0] * height - height * 0.015) : height;
  const st = useStage(scene, {});
  const staged = !!resolveSet(scene.set ?? { kind: "ground" });

  const keys: Key[] = p.keys ?? ENTRADA;
  const pose = trackAt(BASE, keys, t);
  if (p.idle !== false) {
    pose.ry += Math.sin(t * 0.8) * 3;
    pose.y += Math.sin(t * 1.1) * 0.025;
  }
  const sh = ((p.shakes ?? []) as number[]).map((s) => buzz(t - s, frame, 1)).find((v) => v[0] !== 0) ?? [0, 0];
  pose.x += sh[0] * 0.004;
  pose.rz += sh[1];

  const fov = 30;
  // distancia base: el celular ocupa `fill` del alto del canvas (más chico en horizontal)
  // con gancho arriba (overlay/caption) el celular baja y se achica: el texto nunca tapa la cara
  // también los popups del tercio superior (sellos, datos): el celular les deja el espacio
  const topText = scene.overlay?.position === "top" || !!p.caption || (scene.popups ?? []).some((q) => (q.y ?? 0.5) < 0.3);
  const fill = p.fill ?? (f.name === "landscape" ? 0.7 : topText ? 0.5 : 0.62);
  const aim = p.aim ?? (topText ? H * 0.3 : 0);
  const base = (H / fill / 2) / Math.tan((fov / 2) * (Math.PI / 180));
  const cam = trackAt<Cam>({ dist: 1, az: 0, el: 6, fov }, (p.cam ?? []) as CamKey[], t);

  const face = lastAt<{ at?: number; face?: ObjFace }>(p.faces, t, { face: "neutral" }).face ?? "neutral";
  const talk = p.talk !== false;
  const mouth = useMouth(t, talk);
  const glow = ((p.glow ?? []) as number[]).reduce((m, g) => Math.max(m, interpolate(t - g, [0, 0.15, 0.9], [0, 1, 0], clamp)), 0);
  const accent = style.palette[0];

  return (
    <AbsoluteFill>
      {staged ? (
        <>
          <Stage scene={scene} style={style} flat={flat} st={st} mid={[]} />
          <AbsoluteFill style={{ background: "#000", opacity: p.bgDim ?? 0.35 }} />
        </>
      ) : (
        <>
          {/* mismo fondo que las plantillas sin escenario: luz de contexto fría/cálida, no baño de acento */}
          <Sky style={style} flat={flat} />
          <Glow style={style} y={0.4} r={0.7} />
          <Glow style={{ ...style, glow: style.cold, glowStrength: 0.42 }} x={0.1} y={0.05} r={0.75} />
          <Glow style={{ ...style, glow: style.warm, glowStrength: 0.34 }} x={0.95} y={1} r={0.7} />
          <Vignette strength={style.vignette} />
        </>
      )}
      <div style={{ position: "absolute", left: 0, top: 0, width, height: canvasH }}>
        <ThreeCanvas width={width} height={canvasH} flat linear={false} camera={{ fov, position: [0, 0, base] }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
          <CamRig cam={cam} base={base} aim={aim} />
          <ambientLight intensity={1.1} />
          <directionalLight position={[-3, 4, 5]} intensity={2.2} />
          {/* luz de borde con el acento: la marca firma el volumen */}
          <directionalLight position={[4, 1, -4]} intensity={2.4} color={accent} />
          <directionalLight position={[-4, -1, -3]} intensity={1.2} color={style.cold} />
          <Phone3D pose={pose} style={style} screen={{ t, face, mouth, talk, on: p.screen !== "off", glow, clock: p.clock ?? "9:41" }} />
        </ThreeCanvas>
      </div>
      {p.caption && <div style={{ position: "absolute", left: 0, right: 0, top: height * 0.08, textAlign: "center", ...displayCss(64, style.text) }}><Emph text={p.caption} accent={accent} /></div>}
    </AbsoluteFill>
  );
};
