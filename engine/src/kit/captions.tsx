import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useFormat } from "./primitives";
import { color, font } from "./tokens";

/**
 * Subtítulos de marca: Archivo 800 ancho en MAYÚSCULAS, palabra activa en lima
 * (único acento en pantalla mientras hay subtítulos). Sin cajas redondeadas.
 */
const Page: React.FC<{ tokens: { text: string; fromMs: number; toMs: number }[]; startMs: number }> = ({ tokens, startMs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFormat();
  const nowMs = startMs + (frame / fps) * 1000;
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: f.name === "vertical" ? f.safe.bottom + 120 : f.safe.bottom + 40,
        paddingLeft: f.safe.left,
        paddingRight: f.safe.right,
      }}
    >
      <div
        style={{
          fontFamily: font.display,
          fontWeight: 800,
          fontVariationSettings: '"wdth" 112',
          fontSize: f.name === "landscape" ? 64 : 72,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          textTransform: "uppercase",
          textAlign: "center",
          whiteSpace: "pre-wrap",
          // Contorno de tinta para leerse sobre cualquier vídeo, sin sombras difusas.
          WebkitTextStroke: `10px ${color.paper}`,
          paintOrder: "stroke fill",
        }}
      >
        {tokens.map((t, i) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return (
            <span key={i} style={{ color: active ? color.signal : color.ink }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const BrandCaptions: React.FC<{ captions: Caption[]; combineMs?: number }> = ({ captions, combineMs = 1200 }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(() => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: combineMs }), [captions, combineMs]);
  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const endMs = next ? next.startMs : page.startMs + page.durationMs;
        const dur = Math.max(1, Math.round(((endMs - page.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page tokens={page.tokens} startMs={page.startMs} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
