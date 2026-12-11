/**
 * Recetas de locación (datos puros: sin imports en runtime, los leen pruebas y lint).
 * Coordenadas: x en anchos de cuadro (0..width), y = base de la pieza en fracción del alto.
 * Sin `y`, la pieza se apoya según su capa: fondo → contra la pared (horizonte), medio → piso, frente → borde inferior.
 */
import type { ItemFx, Layer } from "./items/types";
import type { FloorKind, WallKind } from "./walls";

export type PlacedItem = { id?: string; item: string; x: number; y?: number; scale?: number; flip?: boolean; layer?: Layer; at?: number; until?: number; fx?: ItemFx; color?: string; text?: string };
/** `hero`: pieza protagonista de la receta (detalle por defecto en catálogo y muestras). */
export type Preset = { wall: WallKind; floor: FloorKind; width: number; items: PlacedItem[]; outdoor?: boolean; horizon?: number; hero?: string };
export type SetSpec = {
  kind?: string; preset?: string; wall?: WallKind; floor?: FloorKind; width?: number;
  items?: PlacedItem[]; remove?: string[]; tint?: string; dim?: number; ambiente?: string;
};
/** `frameOffset`: storyboards legados (`kind: "shop"`) escriben x de personajes en 0..1 del cuadro; se suma para centrarlos en la locación. */
export type ResolvedSet = { ambiente?: string; preset: string; wall: WallKind; floor: FloorKind; width: number; items: PlacedItem[]; outdoor: boolean; horizon: number; conceptual: boolean; frameOffset: number };

const i = (item: string, x: number, extra: Omit<PlacedItem, "item" | "x"> = {}): PlacedItem => ({ item, x, ...extra });

const fachada = (extra: PlacedItem[], color = "signal"): Preset => ({
  wall: "ladrillo", floor: "liso", width: 2, outdoor: true, horizon: 0.8,
  hero: "letrero", items: [i("letrero", 1, { y: 0.32, color }), i("ventana", 0.6, { y: 0.72, scale: 1.7 }), i("puerta", 1.45, { y: 0.8 }), ...extra],
});

export const PRESETS: Record<string, Preset> = {
  "panaderia": { hero: "horno", wall: "ladrillo", floor: "tablas", width: 2, items: [i("estante", 0.35), i("horno", 1.45), i("vitrina", 0.95), i("caja-registradora", 1.25, { y: 0.63 }), i("letrero", 1, { y: 0.36, scale: 0.8 }), i("planta", 1.9, { layer: "frente" })] },
  "barberia": { hero: "poste-barbero", wall: "azulejo", floor: "damero", width: 2, items: [i("poste-barbero", 0.12, { y: 0.62 }), i("espejo", 0.6, { y: 0.52 }), i("espejo", 1.3, { y: 0.52 }), i("sillon-barbero", 0.6), i("sillon-barbero", 1.3), i("reloj", 0.95, { y: 0.3 }), i("cuadro", 1.75, { y: 0.4 }), i("lampara", 0.6, { y: 0.14 }), i("lampara", 1.3, { y: 0.14 }), i("letrero", 0.95, { y: 0.1, scale: 0.7 }), i("repisa-productos", 0.95, { y: 0.6 }), i("matera", 1.62), i("planta", 1.88, { layer: "frente" })] },
  "cafeteria": { hero: "maquina-espresso", wall: "madera", floor: "tablas", width: 2, items: [i("pizarra-menu", 0.5, { y: 0.42 }), i("estante-tazas", 1.3, { y: 0.44 }), i("mostrador", 1.05), i("maquina-espresso", 1.2, { y: 0.63 }), i("mesa-cafe", 1.78), i("lampara", 0.45, { y: 0.18 }), i("lampara", 1.6, { y: 0.18 }), i("planta", 0.08, { layer: "frente" })] },
  "consultorio": { hero: "camilla", wall: "liso", floor: "liso", width: 2, items: [i("archivador", 0.25), i("escritorio", 0.62), i("monitor", 0.5, { y: 0.66 }), i("camilla", 1.3), i("cuadro", 1.25, { y: 0.4 }), i("ventana", 1.8, { y: 0.46 }), i("reloj", 0.65, { y: 0.26 }), i("lampara", 1.3, { y: 0.16 }), i("planta", 1.92, { layer: "frente" })] },
  "taller": { hero: "llanta", wall: "ladrillo", floor: "liso", width: 2, items: [i("banco-herramientas", 0.5), i("estante", 1.85), i("llanta", 1.15), i("llanta", 1.3, { scale: 0.95 }), i("gato-hidraulico", 1.62), i("cable-rollo", 0.95), i("lampara", 1, { y: 0.18 }), i("llanta", 0.05, { layer: "frente", scale: 1.6 })] },
  "restaurante": { hero: "mesa-cafe", wall: "franja", floor: "damero", width: 2, items: [i("mesa-cafe", 0.4), i("mesa-cafe", 1), i("mesa-cafe", 1.6), i("cuadro", 0.7, { y: 0.38 }), i("cuadro", 1.3, { y: 0.38 }), i("lampara", 0.4, { y: 0.18 }), i("lampara", 1, { y: 0.18 }), i("lampara", 1.6, { y: 0.18 }), i("pizarra-menu", 1.9, { y: 0.44 }), i("planta", 0.04, { layer: "frente" })] },
  "salon-belleza": { hero: "secador", wall: "franja", floor: "tablas", width: 2, items: [i("espejo", 0.5, { y: 0.52 }), i("espejo", 1.2, { y: 0.52 }), i("secador", 0.5), i("secador", 1.2), i("estante", 1.8), i("lampara", 0.85, { y: 0.18 }), i("planta", 1.95, { layer: "frente" })] },
  "tienda-ropa": { hero: "maniqui", wall: "madera", floor: "tablas", width: 2, items: [i("espejo", 0.15, { y: 0.52 }), i("perchero", 0.5), i("maniqui", 1), i("maniqui", 1.28, { color: "warm" }), i("mostrador", 1.75), i("caja-registradora", 1.8, { y: 0.63 }), i("lampara", 1.1, { y: 0.16 }), i("planta", 1.96, { layer: "frente" })] },

  "fachada-panaderia": fachada([i("horno", 0.6, { y: 0.66, scale: 0.6 })], "warm"),
  // fachada con detalle (Diego, 2026-12-09: "la puerta está sobre la ventana, el poste muy abajo, la ventana se ve mal"):
  // escaparate con interior, toldo, letrero con texto, puerta de vidrio con cartel, poste de pared, farol, banca y materas.
  "fachada-barberia": { wall: "ladrillo", floor: "liso", width: 1, outdoor: true, horizon: 0.8, hero: "escaparate", items: [i("letrero-texto", 0.35, { y: 0.47, scale: 1.3, text: "Barbería" }), i("toldo", 0.34, { y: 0.6, scale: 1.25, color: "danger" }), i("escaparate", 0.34, { y: 0.79, text: "Cortes · Barba · Fade" }), i("farol-pared", 0.84, { y: 0.47 }), i("puerta-vidrio", 0.84, { y: 0.8 }), i("poste-barbero", 0.66, { y: 0.74, scale: 0.85 }), i("matera", 0.645, { y: 0.82, scale: 0.8 }), i("banca", 0.24), i("planta", 0.02, { layer: "frente" })], },
  "fachada-cafeteria": fachada([i("mesa-cafe", 1.8, { y: 0.84 }), i("maquina-espresso", 0.6, { y: 0.66, scale: 0.8 })], "warm"),
  "fachada-consultorio": fachada([i("planta", 1.8, { y: 0.84 })], "cold"),
  "fachada-taller": fachada([i("llanta", 1.8, { y: 0.84 }), i("llanta", 1.72, { y: 0.84, scale: 0.9 })]),
  "fachada-restaurante": fachada([i("mesa-cafe", 1.8, { y: 0.84 }), i("lampara", 0.6, { y: 0.5 })], "warm"),
  "fachada-salon-belleza": fachada([i("espejo", 0.6, { y: 0.68, scale: 0.7 }), i("planta", 1.8, { y: 0.84 })], "warm"),
  "fachada-hamburgueseria": { ...fachada([]), hero: "aviso-luminoso", wall: "franja", items: [i("aviso-luminoso", 1, { y: 0.4, scale: 1.6 }), i("ventana", 0.55, { y: 0.72, scale: 1.7 }), i("puerta", 1.45, { y: 0.8 }), i("pizarra-menu", 1.85, { y: 0.8, scale: 0.8 }), i("parrilla", 0.3, { y: 0.86, scale: 0.8 }), i("planta", 0.05, { layer: "frente" })] },
  "fachada-tienda-ropa": fachada([i("maniqui", 0.6, { y: 0.72, scale: 0.8 })]),

  "hamburgueseria": { hero: "parrilla", wall: "franja", floor: "tablas", width: 2, items: [i("letrero", 0.55, { y: 0.14, scale: 0.7, color: "warm" }), i("pizarra-menu", 1.45, { y: 0.4 }), i("mostrador", 0.55), i("parrilla", 1.05, { y: 0.66, scale: 0.9 }), i("caja-registradora", 0.35, { y: 0.63 }), i("mesa-sillas", 1.65), i("lampara", 1.0, { y: 0.16 }), i("planta", 1.95, { layer: "frente" })] },
  "empanaderia": { hero: "reloj", wall: "azulejo", floor: "liso", width: 2, items: [i("letrero", 0.5, { y: 0.14, scale: 0.7, color: "warm" }), i("reloj", 1.25, { y: 0.28, scale: 1.2 }), i("pizarra-menu", 1.75, { y: 0.42 }), i("horno", 0.25), i("vitrina", 0.8), i("mostrador", 1.3), i("caja-registradora", 1.45, { y: 0.63 }), i("lampara", 1.0, { y: 0.16 }), i("planta", 1.95, { layer: "frente" })] },
  "estudio-tatuajes": { hero: "maquina-tatuaje", wall: "ladrillo", floor: "liso", width: 2, items: [i("flash-tatuajes", 0.45, { y: 0.44 }), i("letrero", 0.95, { y: 0.24, scale: 0.9 }), i("camilla", 0.55), i("lampara", 0.55, { y: 0.16 }), i("lampara", 1.4, { y: 0.16 }), i("estante", 0.12), i("escritorio", 1.35), i("maquina-tatuaje", 1.25, { y: 0.62 }), i("calendario", 1.62, { y: 0.42, scale: 0.8 }), i("ventana", 1.0, { y: 0.48, scale: 0.8 }), i("perchero", 0.02, { layer: "frente" }), i("planta", 1.92, { layer: "frente" })] },
  "fachada-estudio-tatuajes": fachada([i("flash-tatuajes", 0.6, { y: 0.7, scale: 0.7 }), i("persiana", 1.45, { y: 0.8, scale: 0.95 })], "signal"),
  "anden": { hero: "banco", wall: "azulejo", floor: "liso", width: 2, horizon: 0.66, items: [i("reloj", 1, { y: 0.26 }), i("letrero", 0.45, { y: 0.3, scale: 0.8 }), i("banco", 1), i("lampara", 0.5, { y: 0.14 }), i("lampara", 1.5, { y: 0.14 }), i("vagon", 1.75, { y: 0.66, scale: 0.9 })] },
  "habitacion": { hero: "cama", wall: "liso", floor: "tablas", width: 2, items: [i("ventana", 0.55, { y: 0.44 }), i("cama", 1), i("cuadro", 1.45, { y: 0.4 }), i("lampara", 1.6, { y: 0.18 }), i("planta", 1.92, { layer: "frente" })] },

  "vacio": { wall: "ninguna", floor: "ninguno", width: 1, items: [] },
  "plano-tecnico": { wall: "reticula", floor: "ninguno", width: 2, items: [] },
  "mapa": { hero: "casa", wall: "mapa", floor: "ninguno", width: 2, items: [i("casa", 0.4, { y: 0.45, scale: 0.6 }), i("edificio", 1.5, { y: 0.4, scale: 0.4 }), i("torre-antena", 1, { y: 0.62, scale: 0.5 })] },
  "interior-chip": { hero: "chip", wall: "circuito", floor: "ninguno", width: 2, items: [i("chip", 1, { y: 0.6, scale: 1.8 })] },
  "sala-servidores": { hero: "servidor", wall: "liso", floor: "damero", width: 2, items: [i("servidor", 0.25), i("servidor", 0.55), i("servidor", 1.45), i("servidor", 1.75), i("lampara", 1, { y: 0.18 }), i("cable-rollo", 1, { layer: "frente" })] },
  "hogar": { hero: "router", wall: "liso", floor: "tablas", width: 2, items: [i("ventana", 0.4, { y: 0.46 }), i("cuadro", 1.4, { y: 0.4 }), i("escritorio", 0.6), i("router", 0.45, { y: 0.66 }), i("laptop", 0.72, { y: 0.66 }), i("lampara", 1.2, { y: 0.18 }), i("planta", 1.9, { layer: "frente" })] },
  "ciudad-red": { hero: "torre-antena", wall: "ninguna", floor: "liso", width: 2, outdoor: true, horizon: 0.8, items: [i("edificio", 0.2, { y: 0.8 }), i("edificio", 0.5, { y: 0.8, scale: 0.75 }), i("torre-antena", 1, { y: 0.8 }), i("edificio", 1.5, { y: 0.8, scale: 0.85 }), i("edificio", 1.8, { y: 0.8, scale: 1.1 }), i("satelite", 1.4, { y: 0.15, scale: 0.8 })] },
};

const CONCEPTUAL = new Set(["vacio", "plano-tecnico", "mapa", "interior-chip", "sala-servidores", "hogar", "ciudad-red"]);
const ALIAS: Record<string, string> = { shop: "panaderia" };
/** Color propio de cada lugar (styles.ts AMBIENTES); "marca" = sin ambiente (solo grises de la marca). */
export const AMBIENTE_DE: Record<string, string> = {
  panaderia: "calido", barberia: "retro", cafeteria: "calido", consultorio: "fresco", taller: "taller", restaurante: "retro",
  "salon-belleza": "rosa", "tienda-ropa": "hogar", hamburgueseria: "calido", empanaderia: "dia", hogar: "hogar", "sala-servidores": "tecno",
  "interior-chip": "tecno", "ciudad-red": "tecno", mapa: "fresco", "plano-tecnico": "marca", vacio: "marca",
};

/** Receta + overrides del storyboard. `null` = escenario legado (ruta antigua de SetBackground) o receta desconocida. */
export function resolveSet(set: SetSpec): ResolvedSet | null {
  const name = set.preset ?? (set.kind ? ALIAS[set.kind] : undefined);
  if (!name) return null;
  const p = PRESETS[name];
  if (!p) return null;
  const quitar = new Set(set.remove ?? []);
  const items = [...p.items.filter((it) => !quitar.has(it.item) && !(it.id && quitar.has(it.id))), ...(set.items ?? [])];
  const width = Math.min(3, Math.max(1, set.width ?? p.width));
  return {
    preset: name,
    ambiente: set.ambiente ?? AMBIENTE_DE[name] ?? (p.outdoor ? "atardecer" : undefined),
    wall: set.wall ?? p.wall,
    floor: set.floor ?? p.floor,
    width,
    items,
    outdoor: !!p.outdoor,
    horizon: p.horizon ?? 0.62,
    conceptual: CONCEPTUAL.has(name),
    frameOffset: set.preset ? 0 : (width - 1) / 2,
  };
}

/** Como resolveSet, pero con una receta de respaldo si la pedida no existe (p. ej. escenas `objects`). */
export function resolveSetOr(set: SetSpec, fallback: string): ResolvedSet {
  return resolveSet(set) ?? resolveSet({ ...set, preset: fallback, kind: undefined })!;
}
