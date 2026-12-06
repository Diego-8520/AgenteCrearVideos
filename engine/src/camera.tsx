import React from "react";
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from "remotion";
import { useCurrentFrame } from "./kit/primitives";
import type { CameraSpec } from "./storyboard";

/**
 * Cámara virtual. Regla medida en referencias: la cámara casi nunca está quieta
 * (lento push-in por defecto) y los movimientos son largos (> 2 s) con entrada y
 * salida suaves. Los "punches" son golpes de zoom cortos para énfasis.
 */
export const Camera: React.FC<{ spec?: CameraSpec; durationInFrames: number; children: React.ReactNode }> = ({ spec, durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = spec ?? { move: "push" as const, amount: 0.06 };
  const p = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });
  const a = s.rate !== undefined ? Math.min(0.35, s.rate * (durationInFrames / fps)) : s.amount ?? 0.06;
  let scale = 1;
  let x = 0;
  let y = 0;
  let rot = 0;
  switch (s.move) {
    case "push": scale = 1 + a * p; break;
    case "pull": scale = 1 + a * (1 - p); break;
    case "pan-left": scale = 1 + a; x = interpolate(p, [0, 1], [a, -a]) * width * 0.5; break;
    case "pan-right": scale = 1 + a; x = interpolate(p, [0, 1], [-a, a]) * width * 0.5; break;
    case "pan-up": scale = 1 + a; y = interpolate(p, [0, 1], [-a, a]) * height * 0.5; break;
    case "pan-down": scale = 1 + a; y = interpolate(p, [0, 1], [a, -a]) * height * 0.5; break;
    case "shake": {
      const t = frame / fps;
      scale = 1.04;
      x = Math.sin(t * 37) * 8 * a * 10;
      y = Math.cos(t * 29) * 6 * a * 10;
      break;
    }
    case "keys": {
      const f0 = s.from ?? { x: 0, y: 0, scale: 1, rotate: 0 };
      const f1 = s.to ?? f0;
      scale = interpolate(p, [0, 1], [f0.scale, f1.scale]);
      x = interpolate(p, [0, 1], [f0.x, f1.x]) * width;
      y = interpolate(p, [0, 1], [f0.y, f1.y]) * height;
      rot = interpolate(p, [0, 1], [f0.rotate, f1.rotate]);
      break;
    }
    default: break;
  }
  for (const at of s.punches ?? []) {
    const d = frame - at * fps;
    if (d >= 0 && d < 14) scale *= 1 + interpolate(d, [0, 3, 14], [0, 0.08, 0], { easing: Easing.out(Easing.cubic) });
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rot}deg)`, transformOrigin: "50% 45%" }}>
      {children}
    </AbsoluteFill>
  );
};
