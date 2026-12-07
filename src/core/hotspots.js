import { toScreen } from './cover.js';

// Keys: [{ f, x, y }] sorted by frame; returns null outside the keyed range.
export function pointAt(keys, frame) {
  if (!keys.length || frame < keys[0].f || frame > keys[keys.length - 1].f) return null;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const t = b.f === a.f ? 0 : (frame - a.f) / (b.f - a.f);
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
  }
  return { x: keys[0].x, y: keys[0].y };
}

// Items: [{ el, x, y }] for static points or [{ el, keys }] for keyframed ones.
export function placeHotspots(items, rect, frame = 0) {
  items.forEach((item) => {
    const p = item.keys ? pointAt(item.keys, frame) : item;
    item.el.classList.toggle('is-off', !p);
    if (!p) return;
    const s = toScreen(rect, p.x, p.y);
    item.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
  });
}
