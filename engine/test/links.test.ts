import { test } from "node:test";
import assert from "node:assert";
import { linkPath, wifiArcs, edgePoints } from "../src/links.ts";

const A = { x: 0, y: 0, w: 100, h: 100 };
const B = { x: 500, y: 0, w: 100, h: 100 };
test("path une bordes", () => {
  const d = linkPath(A, B, "flecha");
  assert.match(d, /^M100,50/);
  assert.match(d, /500,50$/);
});
test("vertical usa bordes de arriba/abajo", () => {
  const [p, q] = edgePoints(A, { x: 0, y: 600, w: 100, h: 100 });
  assert.deepEqual(p, { x: 50, y: 100 });
  assert.deepEqual(q, { x: 50, y: 600 });
});
test("wifi avanza", () => {
  const a = wifiArcs(A, B, 0.2), b = wifiArcs(A, B, 0.8);
  assert.ok(b[0].r > a[0].r);
  assert.equal(a.length, 3);
});
test("cable es curva", () => assert.match(linkPath(A, B, "cable"), / C/));
test("rayo zigzag", () => assert.ok(linkPath(A, B, "rayo").split("L").length > 3));
test("rayo con puntos coincidentes no da NaN", () => {
  for (const k of ["rayo", "cable", "orbita", "flecha"] as const) assert.ok(!linkPath(A, A, k).includes("NaN"), k);
  assert.ok(!JSON.stringify(wifiArcs(A, A, 0.5)).includes("null"));
});
