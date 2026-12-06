import React from "react";

/**
 * Palabras de la voz (de captions.json) y el inicio de la escena actual, para que
 * los personajes sincronicen la boca con lo que se dice (tiempo global del video).
 */
export type VoiceWord = { text: string; startMs: number; endMs: number };

export const VoiceContext = React.createContext<{ words: VoiceWord[]; sceneStart: number }>({ words: [], sceneStart: 0 });

/** Busca la palabra activa en el instante global `ms` (búsqueda binaria). */
export const wordAt = (words: VoiceWord[], ms: number): VoiceWord | null => {
  let lo = 0;
  let hi = words.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const w = words[mid];
    if (ms < w.startMs) hi = mid - 1;
    else if (ms >= w.endMs) lo = mid + 1;
    else return w;
  }
  return null;
};
