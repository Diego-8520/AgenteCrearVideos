import gsap from "gsap";

// sin imports locales: se prueba con node --test (test/track.test.ts)
const gEase = (name: string) => gsap.parseEase(name) as (t: number) => number;

/** Valor de una pista de llaves en t (s): cada llave mezcla desde el estado acumulado. Usada por la plantilla three (poses y cámara). */
export function trackAt<T extends Record<string, number>>(base: T, keys: (Partial<T> & { at: number; dur?: number; ease?: string })[], t: number): T {
  const out = { ...base };
  const sorted = [...keys].sort((a, b) => a.at - b.at);
  for (const k of sorted) {
    if (t < k.at) break;
    const dur = k.dur ?? 0.6;
    const p = dur <= 0 ? 1 : Math.min(1, (t - k.at) / dur);
    const e = gEase(k.ease ?? "power2.inOut")(p);
    for (const name of Object.keys(base) as (keyof T)[]) {
      const v = k[name];
      if (typeof v === "number") (out[name] as number) = (out[name] as number) + (v - (out[name] as number)) * e;
    }
  }
  return out;
}
