import { test } from "node:test";
import assert from "node:assert";
import { frameShot, protegerSubtitulos } from "../src/framing.ts";

const view = { W: 1080, H: 1920, locW: 2160, safeBottom: 1500, safeTop: 250 };
const andres = { x: 1200, y: 1000, w: 300, h: 540 };

test("primer plano agranda más que medio", () => assert.ok(frameShot({ type: "primer-plano" }, andres, view).scale > frameShot({ type: "medio" }, andres, view).scale));
test("medio agranda más que entero", () => assert.ok(frameShot({ type: "medio" }, andres, view).scale > frameShot({ type: "entero" }, andres, view).scale));
test("general vertical muestra casi toda la locación", () => { const g = frameShot({ type: "general" }, null, view); assert.equal(g.scale, 0.7); assert.ok(Math.abs(g.x - (view.W - view.locW * 0.7) / 2) < 1e-6); });
test("general horizontal encaja el ancho", () => assert.equal(frameShot({ type: "general" }, null, { ...view, W: 1920, H: 1080, locW: 3840 }).scale, 0.5));
test("sujeto nulo → general", () => assert.deepEqual(frameShot({ type: "medio" }, null, view), frameShot({ type: "general" }, null, view)));
test("no tapa subtítulos", () => {
  const t = frameShot({ type: "primer-plano" }, andres, view);
  assert.ok((andres.y + andres.h * 0.35) * t.scale + t.y <= view.safeBottom);
});
test("sin bordes vacíos", () => {
  for (const x of [0, 2000]) {
    const t = frameShot({ type: "medio" }, { ...andres, x }, view);
    assert.ok(t.x <= 0 && t.x + view.locW * t.scale >= view.W, `x=${x}`);
  }
});
test("sujeto centrado en medio", () => {
  const t = frameShot({ type: "medio" }, andres, view);
  assert.ok(Math.abs((andres.x + andres.w / 2) * t.scale + t.x - view.W / 2) < 1);
});
test("picado reduce y sube horizonte", () => {
  const n = frameShot({ type: "entero" }, andres, view), p = frameShot({ type: "entero", angle: "picado" }, andres, view);
  assert.ok(p.scale < n.scale && p.horizonShift < 0);
});
test("lado izquierdo desplaza el sujeto", () => {
  const t = frameShot({ type: "medio", side: "izq" }, andres, view);
  assert.ok((andres.x + andres.w / 2) * t.scale + t.x < view.W / 2);
});
test("plano entero con sujeto bajo no pisa subtítulos", () => {
  const bajo = { x: 1000, y: 1920 * 0.95 - 560, w: 300, h: 560 };
  const t = frameShot({ type: "entero" }, bajo, view);
  assert.ok((bajo.y + bajo.h) * t.scale + t.y <= view.safeBottom + 1, `pies en ${(bajo.y + bajo.h) * t.scale + t.y}`);
});
test("general horizontal llega al borde inferior", () => {
  const v = { ...view, W: 1920, H: 1080, locW: 3840 };
  const g = frameShot({ type: "general" }, null, v);
  assert.ok(g.y + v.H * 2 * g.scale >= v.H); // el piso se dibuja hasta 2H
});
test("caja de tamaño cero no da NaN", () => {
  const t = frameShot({ type: "medio" }, { x: 500, y: 900, w: 0, h: 0 }, view);
  for (const v of [t.scale, t.x, t.y]) assert.ok(Number.isFinite(v), String(v));
});

// directiva 2026-12-06: subtítulos debajo del torso (banda baja, 0,71 H)
const conBanda = { ...view, capTop: 1362 };
for (const type of ["medio", "americano", "entero", "primer-plano", "sobre-hombro"] as const) {
  test(`${type}: cara y torso quedan por encima de los subtítulos`, () => {
    const p = type === "primer-plano" ? 0.45 : 0.75;
    const t = protegerSubtitulos(frameShot({ type }, andres, conBanda), type, andres, conBanda);
    assert.ok((andres.y + andres.h * p) * t.scale + t.y <= conBanda.capTop, `torso en ${((andres.y + andres.h * p) * t.scale + t.y).toFixed(0)}`);
    assert.ok(andres.y * t.scale + t.y >= conBanda.safeTop * 0.6 - 1, "la cabeza no se sale por arriba");
    assert.ok(t.x <= 0 && t.x + view.locW * t.scale >= view.W, "sin bordes vacíos");
  });
}
test("sin banda de subtítulos no cambia el encuadre", () => {
  const f = frameShot({ type: "medio" }, andres, view);
  assert.deepEqual(protegerSubtitulos(f, "medio", andres, view), f);
});
