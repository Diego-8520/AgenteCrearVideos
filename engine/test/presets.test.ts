import { test } from "node:test";
import assert from "node:assert";
import { resolveSet, PRESETS } from "../src/sets/presets.ts";
import { ITEM_NAMES } from "../src/sets/items/names.ts";

test("receta + overrides", () => {
  const r = resolveSet({ preset: "barberia", wall: "madera", remove: ["reloj"], items: [{ item: "planta", x: 1.7, layer: "frente" }] })!;
  assert.equal(r.wall, "madera");
  assert.ok(r.items.some((i) => i.item === "sillon-barbero"));
  assert.ok(!r.items.some((i) => i.item === "reloj"));
  assert.ok(r.items.some((i) => i.item === "planta" && i.layer === "frente"));
});
test("shop es panadería", () => assert.ok(resolveSet({ kind: "shop" })!.items.some((i) => i.item === "horno")));
test("kind legado sin receta", () => assert.equal(resolveSet({ kind: "room" }), null));
test("toda pieza de receta existe", () => {
  for (const [k, p] of Object.entries(PRESETS)) for (const i of p.items) assert.ok(ITEM_NAMES.includes(i.item), `${k}: ${i.item}`);
});
test("recetas pedidas", () => {
  for (const k of ["panaderia", "barberia", "cafeteria", "consultorio", "taller", "restaurante", "salon-belleza", "tienda-ropa", "fachada-barberia", "vacio", "plano-tecnico", "mapa", "interior-chip", "sala-servidores", "hogar", "ciudad-red"]) assert.ok(PRESETS[k], k);
});
test("preset desconocido → null", () => assert.equal(resolveSet({ preset: "xyz" }), null));
test("ancho acotado 1..3", () => { assert.equal(resolveSet({ preset: "barberia", width: 9 })!.width, 3); assert.equal(resolveSet({ preset: "barberia", width: 0.2 })!.width, 1); });
test("alias legado conserva x relativa al cuadro", () => {
  assert.equal(resolveSet({ kind: "shop" })!.frameOffset, 0.5);
  assert.equal(resolveSet({ preset: "barberia" })!.frameOffset, 0);
});
