export function normalizeAngle(deg) {
  return ((deg % 360) + 360) % 360;
}

export function shortestAngleDiff(fromDeg, toDeg) {
  return (((toDeg - fromDeg + 180) % 360) + 360) % 360 - 180;
}

/**
 * Step current angle toward target with shortest-path ease (~0.16 per 60fps tick)
 * and a maximum turn speed cap (~420 deg/sec) so fast mouse moves walk through
 * neighboring frames instead of jumping.
 */
export function stepAngle(currentDeg, targetDeg, dtSec, easePerTick = 0.16, maxDegPerSec = 420) {
  const diff = shortestAngleDiff(currentDeg, targetDeg);
  const clampedDt = Math.min(Math.max(dtSec, 0), 0.1);
  const ease = 1 - Math.pow(1 - easePerTick, clampedDt * 60);
  const maxStep = maxDegPerSec * clampedDt;
  let delta = diff * ease;
  if (Math.abs(delta) > maxStep) {
    delta = Math.sign(delta) * maxStep;
  }
  return normalizeAngle(currentDeg + delta);
}

/**
 * Build a 720-entry lookup table at 0.5-degree steps mapping angle -> closest frame index.
 */
export function buildAngleLookupTable(frames) {
  const table = new Int32Array(720);
  if (!frames || frames.length === 0) {
    table.fill(-1);
    return table;
  }

  for (let i = 0; i < 720; i++) {
    const angle = i * 0.5;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let f = 0; f < frames.length; f++) {
      const dist = Math.abs(shortestAngleDiff(angle, frames[f].angle));
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = f;
      }
    }
    table[i] = bestIdx;
  }
  return table;
}

export function lookupFrameIndex(table, angleDeg) {
  const norm = normalizeAngle(angleDeg);
  const slot = Math.round(norm * 2) % 720;
  return table[slot];
}
