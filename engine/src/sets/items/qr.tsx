import React from "react";

/**
 * Código QR de utilería (no codifica nada real): cuadrícula 21×21 determinista con los tres
 * patrones de posición. Lo usan la pieza `codigo-qr` (pegada al espejo) y el modo `scan` del celular.
 */
export const QR_N = 21;

const finder = (r: number, c: number): boolean | undefined => {
  for (const [r0, c0] of [[0, 0], [0, QR_N - 7], [QR_N - 7, 0]]) {
    const y = r - r0, x = c - c0;
    if (y >= -1 && y <= 7 && x >= -1 && x <= 7) {
      if (y < 0 || y > 6 || x < 0 || x > 6) return false; // margen blanco del patrón
      const ring = Math.max(Math.abs(y - 3), Math.abs(x - 3));
      return ring !== 2;
    }
  }
  return undefined;
};

export const qrCells = (seed = 7): boolean[][] =>
  Array.from({ length: QR_N }, (_, r) =>
    Array.from({ length: QR_N }, (_, c) => {
      const f = finder(r, c);
      if (f !== undefined) return f;
      if (r === 6 || c === 6) return (r + c) % 2 === 0; // patrón de tiempo
      const h = Math.sin((r + 1) * 12.9898 * seed + (c + 1) * 78.233) * 43758.5453;
      return h - Math.floor(h) > 0.52;
    }),
  );

/** Dibuja el QR en (x, y) con lado `size` (SVG). */
export const QrGlyph: React.FC<{ x: number; y: number; size: number; fg: string; bg: string; seed?: number; quiet?: number }> = ({ x, y, size, fg, bg, seed = 7, quiet = 1.5 }) => {
  const cells = qrCells(seed);
  const m = size / (QR_N + quiet * 2);
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} fill={bg} rx={m} />
      {cells.flatMap((row, r) => row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={x + (c + quiet) * m} y={y + (r + quiet) * m} width={m + 0.4} height={m + 0.4} fill={fg} /> : null)))}
    </g>
  );
};
