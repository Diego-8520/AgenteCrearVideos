/** Nombres de piezas de escenario (lista pura: la leen pruebas, lint y recetas). */
export const OFICIO_NAMES = [
  "espejo", "sillon-barbero", "poste-barbero", "mostrador", "caja-registradora", "vitrina", "estante", "horno",
  "maquina-espresso", "pizarra-menu", "estante-tazas", "mesa-cafe", "camilla", "escritorio", "archivador",
  "banco-herramientas", "llanta", "gato-hidraulico", "perchero", "maniqui", "planta", "reloj", "cuadro",
  "lampara", "ventana", "puerta", "letrero", "secador", "reja", "hamburguesa", "parrilla", "aviso-luminoso", "silla", "mesa-sillas", "pin-mapa",
] as const;
export const TECNOLOGIA_NAMES = [
  "router", "ondas-wifi", "servidor", "nube", "laptop", "telefono", "monitor", "torre-antena", "satelite",
  "cable-rollo", "chip", "base-datos", "candado", "llave", "paquete-datos", "sobre", "globo-tierra", "casa",
  "edificio", "engranaje", "bombilla", "bateria", "lupa", "persona",
] as const;
export const ITEM_NAMES: readonly string[] = [...OFICIO_NAMES, ...TECNOLOGIA_NAMES];
export type ItemName = (typeof OFICIO_NAMES)[number] | (typeof TECNOLOGIA_NAMES)[number];
