import { loadFont } from "@remotion/fonts";
import { brand, brandAsset } from "./tokens";
import type { FontSpec } from "../brand-types";

/**
 * Carga las fuentes del brand pack activo. loadFont bloquea el render hasta que cargan.
 * Fuentes repetidas (misma familia/archivo) se cargan una sola vez.
 */
const seen = new Set<string>();
const load = (f?: FontSpec | null) => {
  if (!f) return Promise.resolve();
  const key = `${f.family}|${f.file}|${f.italic ? "i" : "n"}`;
  if (seen.has(key)) return Promise.resolve();
  seen.add(key);
  return loadFont({
    family: f.family,
    url: brandAsset(f.file),
    weight: f.weightRange ?? String(f.weight),
    style: f.italic ? "italic" : "normal",
  });
};

export const fontsReady = Promise.all([load(brand.font.display), load(brand.font.body), load(brand.font.serif), load(brand.font.mono)]);
