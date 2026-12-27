export function normalizeMovement(x, y) {
  const length = Math.hypot(x, y);
  if (!Number.isFinite(length) || length === 0) return { x: 0, y: 0 };
  const scale = length > 1 ? 1 / length : 1;
  return { x: x * scale, y: y * scale };
}

export function clampDeltaSeconds(milliseconds) {
  if (!Number.isFinite(milliseconds) || milliseconds <= 0) return 1 / 60;
  return Math.min(milliseconds / 1000, 1 / 30);
}
