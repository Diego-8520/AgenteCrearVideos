import { test } from "node:test";
import assert from "node:assert";
import { ITEM_NAMES } from "../src/sets/items/names.ts";

test("biblioteca completa", () => {
  for (const n of ["espejo", "sillon-barbero", "maquina-espresso", "camilla", "router", "ondas-wifi", "servidor", "nube"]) assert.ok(ITEM_NAMES.includes(n), n);
  assert.ok(ITEM_NAMES.length >= 50);
  assert.equal(new Set(ITEM_NAMES).size, ITEM_NAMES.length);
});
