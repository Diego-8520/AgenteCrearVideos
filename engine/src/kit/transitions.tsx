import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { linearTiming, type TransitionPresentation, type TransitionPresentationComponentProps } from "@remotion/transitions";
import { color, ease, timing } from "./tokens";

type Empty = Record<string, never>;

/**
 * Cortina: la transición entre páginas del sitio (::view-transition).
 * La escena saliente sube 3 % y se oscurece; la entrante entra con clip-path de abajo arriba.
 */
const CurtainComp: React.FC<TransitionPresentationComponentProps<Empty>> = ({ children, presentationDirection, presentationProgress }) => {
  const p = ease.outExpo(presentationProgress);
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill
        style={{
          transform: `translateY(${-3 * p}%) scale(${1 - 0.015 * p})`,
          filter: `brightness(${1 - 0.6 * p})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ clipPath: `inset(${(1 - p) * 100}% 0 0 0)`, transform: `translateY(${(1 - p) * 6}%)` }}>{children}</AbsoluteFill>
  );
};

export const curtain = (): TransitionPresentation<Empty> => ({ component: CurtainComp, props: {} });

/**
 * Barrido lima: un panel lima cruza de izquierda a derecha (como el relleno del
 * CTA "¿Construimos algo?"). Úsalo como máximo una vez por video: es el acento.
 */
const LimeWipeComp: React.FC<TransitionPresentationComponentProps<Empty>> = ({ children, presentationDirection, presentationProgress }) => {
  const p = presentationProgress;
  // Panel: entra 0→0.5, sale 0.5→1.
  const left = interpolate(p, [0, 0.5, 1], [0, 0, 100], { easing: ease.inOutQuart });
  const right = interpolate(p, [0, 0.5, 1], [100, 0, 0], { easing: ease.inOutQuart });
  const showScene = presentationDirection === "exiting" ? p < 0.5 : p >= 0.5;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: showScene ? 1 : 0 }}>{children}</AbsoluteFill>
      {presentationDirection === "entering" ? (
        <AbsoluteFill style={{ backgroundColor: color.signal, clipPath: `inset(0 ${right}% 0 ${left}%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};

export const limeWipe = (): TransitionPresentation<Empty> => ({ component: LimeWipeComp, props: {} });

/**
 * Cortina de acento: la apertura del menú del sitio. Un panel lima sube desde
 * abajo, cubre la pantalla y se retira hacia arriba descubriendo la escena nueva.
 * Duración recomendada: 30–36 frames.
 */
const AccentCurtainComp: React.FC<TransitionPresentationComponentProps<Empty>> = ({ children, presentationDirection, presentationProgress }) => {
  const p = presentationProgress;
  const top = interpolate(p, [0, 0.5], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOutQuart });
  const bottom = interpolate(p, [0.5, 1], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOutQuart });
  const showScene = presentationDirection === "exiting" ? p < 0.5 : p >= 0.5;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: showScene ? 1 : 0 }}>{children}</AbsoluteFill>
      {presentationDirection === "entering" ? (
        <AbsoluteFill style={{ backgroundColor: color.signal, clipPath: `inset(${top}% 0 ${bottom}% 0)` }} />
      ) : null}
    </AbsoluteFill>
  );
};

export const accentCurtain = (): TransitionPresentation<Empty> => ({ component: AccentCurtainComp, props: {} });

export const brandTiming = (frames: number = timing.transition) => linearTiming({ durationInFrames: frames });
