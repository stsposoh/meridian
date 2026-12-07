const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

// Cover-fit a source into a box, keeping the focal point [0..1, 0..1] as close to the box center as the edges allow.
export function coverRect(srcW, srcH, boxW, boxH, focal = [0.5, 0.5]) {
  const scale = Math.max(boxW / srcW, boxH / srcH);
  const w = srcW * scale;
  const h = srcH * scale;
  const x = clamp(boxW / 2 - w * focal[0], boxW - w, 0);
  const y = clamp(boxH / 2 - h * focal[1], boxH - h, 0);
  return { x, y, w, h };
}

export function toScreen(rect, xPct, yPct) {
  return { x: rect.x + (rect.w * xPct) / 100, y: rect.y + (rect.h * yPct) / 100 };
}

export function toSource(rect, x, y) {
  return { x: ((x - rect.x) / rect.w) * 100, y: ((y - rect.y) / rect.h) * 100 };
}
