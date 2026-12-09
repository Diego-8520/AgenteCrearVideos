import gsap from "gsap";
import { useMemo } from "react";
import { useVideoConfig } from "remotion";
import { useCurrentFrame } from "../kit/primitives";

/**
 * GSAP en Remotion, determinista: la línea de tiempo se construye una vez, PAUSADA, sobre objetos
 * planos (no sobre el DOM) y en cada render se mueve con seek(frame / fps). No usa el reloj de GSAP
 * ni animaciones CSS: el cuadro manda (respeta FrameOverride del kit y el render en paralelo).
 *
 *   const v = useGsap(() => ({ hoja: { y: -400, rot: -8 } }), (tl, v) => {
 *     tl.to(v.hoja, { y: 0, rot: -1.4, duration: 0.6, ease: "back.out(1.6)" });
 *   });
 *   <div style={{ transform: `translateY(${v.hoja.y}px) rotate(${v.hoja.rot}deg)` }} />
 */
type Vals = Record<string, Record<string, number>>;

export function useGsap<T extends Vals>(init: () => T, build: (tl: gsap.core.Timeline, v: T) => void, deps: readonly unknown[] = []): T {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ref = useMemo(() => {
    const v = init();
    const tl = gsap.timeline({ paused: true });
    build(tl, v);
    return { v, tl };
  }, deps);
  ref.tl.seek(Math.max(0, frame / fps), true);
  const out = {} as T;
  for (const k of Object.keys(ref.v)) (out as Vals)[k] = { ...ref.v[k] };
  return out;
}

/** Curva de GSAP como función t∈[0,1] → valor, para usarla en interpolate({ easing }). */
export const gEase = (name: string): ((t: number) => number) => gsap.parseEase(name) as (t: number) => number;
