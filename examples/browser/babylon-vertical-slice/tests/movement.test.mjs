import test from "node:test";
import assert from "node:assert/strict";
import { normalizeMovement, clampDeltaSeconds } from "../src/movement.mjs";

test("normalizes diagonal movement to unit length", () => {
  const result = normalizeMovement(1, 1);
  assert.ok(Math.abs(Math.hypot(result.x, result.y) - 1) < 1e-12);
});

test("preserves analog input inside unit circle", () => {
  assert.deepEqual(normalizeMovement(0.3, 0.4), { x: 0.3, y: 0.4 });
});

test("returns zero for zero or invalid movement", () => {
  assert.deepEqual(normalizeMovement(0, 0), { x: 0, y: 0 });
  assert.deepEqual(normalizeMovement(Number.NaN, 1), { x: 0, y: 0 });
});

test("clamps frame delta to protect simulation from long pauses", () => {
  assert.equal(clampDeltaSeconds(1000), 1 / 30);
  assert.equal(clampDeltaSeconds(16), 0.016);
  assert.equal(clampDeltaSeconds(0), 1 / 60);
});
