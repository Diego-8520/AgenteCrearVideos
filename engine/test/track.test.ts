import { test } from "node:test";
import assert from "node:assert";
import { trackAt } from "../src/anim/track.ts";

const BASE = { ry: 0, y: 0, s: 1 };
test("sin llaves devuelve la base", () => {
  assert.deepEqual(trackAt(BASE, [], 3), BASE);
});
test("llave instantánea y llegada lineal", () => {
  const keys = [{ at: 0, dur: 0, ry: -170 }, { at: 1, dur: 1, ry: 0, ease: "none" }];
  assert.equal(trackAt(BASE, keys, 0.5).ry, -170);
  assert.equal(trackAt(BASE, keys, 1.5).ry, -85);
  assert.equal(trackAt(BASE, keys, 9).ry, 0);
});
test("campos ausentes conservan el valor anterior", () => {
  const r = trackAt(BASE, [{ at: 0, dur: 0, y: 2 }, { at: 1, dur: 0, s: 3 }], 2);
  assert.deepEqual(r, { ry: 0, y: 2, s: 3 });
});
test("determinista: mismo t, mismo valor", () => {
  const keys = [{ at: 0.2, dur: 0.8, ry: 90, ease: "back.out(1.3)" }];
  assert.equal(trackAt(BASE, keys, 0.63).ry, trackAt(BASE, keys, 0.63).ry);
});
