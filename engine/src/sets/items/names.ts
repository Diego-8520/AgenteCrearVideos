/** Nombres de piezas de escenario (lista pura: la leen pruebas, lint y recetas). */
export const OFICIO_NAMES = [
  "espejo", "sillon-barbero", "poste-barbero", "mostrador", "caja-registradora", "vitrina", "estante", "horno",
  "maquina-espresso", "pizarra-menu", "estante-tazas", "mesa-cafe", "camilla", "escritorio", "archivador",
  "banco-herramientas", "llanta", "gato-hidraulico", "perchero", "maniqui", "planta", "reloj", "cuadro",
  "lampara", "ventana", "puerta", "letrero", "secador", "reja", "hamburguesa", "parrilla", "aviso-luminoso", "silla", "mesa-sillas", "pin-mapa", "codigo-qr", "sticker-marca",
] as const;
/** Fachada y piezas héroe con detalle y color de material (fachada.tsx). */
export const FACHADA_NAMES = ["escaparate", "puerta-vidrio", "toldo", "farol-pared", "banca", "matera", "repisa-productos", "letrero-texto"] as const;
export const TECNOLOGIA_NAMES = [
  "router", "ondas-wifi", "servidor", "nube", "laptop", "telefono", "monitor", "torre-antena", "satelite",
  "cable-rollo", "chip", "base-datos", "candado", "llave", "paquete-datos", "sobre", "globo-tierra", "casa",
  "edificio", "engranaje", "bombilla", "bateria", "lupa", "persona",
] as const;
export const ITEM_NAMES: readonly string[] = [...OFICIO_NAMES, ...FACHADA_NAMES, ...TECNOLOGIA_NAMES];
export type ItemName = (typeof OFICIO_NAMES)[number] | (typeof FACHADA_NAMES)[number] | (typeof TECNOLOGIA_NAMES)[number];
