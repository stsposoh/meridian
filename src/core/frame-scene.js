import { coverRect } from './cover.js';
import { loadImage } from './loader.js';
import { trackScene } from './debug.js';

const smallQuery = window.matchMedia('(max-width: 767px)');

// Every 8th frame first, then 4th, 2nd, rest: scrubbing works before the full set arrives.
function loadOrder(count) {
  const order = [];
  const seen = new Set();
  [8, 4, 2, 1].forEach((step) => {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  });
  if (!seen.has(count - 1)) order.push(count - 1);
  return order;
}

// trim: fraction of source height cut from top and bottom (Flow videos carry thin black bars).
export function createFrameScene({ id, canvas, count, src, focal, trim = 0, priority = 0, onDraw }) {
  const ctx = canvas.getContext('2d');
  let frames = [];
  let size = smallQuery.matches ? 'sm' : 'lg';
  let loading = false;
  let drawn = null;

  const scene = { id, canvas, count, frame: 0, position: 0, rect: { x: 0, y: 0, w: 1, h: 1 } };

  function nearestLoaded(index) {
    for (let d = 0; d < count; d += 1) {
      if (frames[index - d]) return frames[index - d];
      if (frames[index + d]) return frames[index + d];
    }
    return null;
  }

  function draw() {
    const base = Math.floor(scene.position);
    const img = nearestLoaded(base);
    if (!img) return;
    const w = canvas.width;
    const h = canvas.height;
    const dpr = w / canvas.clientWidth || 1;
    const sy = Math.round(img.naturalHeight * trim);
    const sh = img.naturalHeight - sy * 2;
    const r = coverRect(img.naturalWidth, sh, w, h, focal[size]);
    ctx.drawImage(img, 0, sy, img.naturalWidth, sh, r.x, r.y, r.w, r.h);
    // Blend in the next frame by the fractional position: slow scroll (inertia tail) moves smoothly instead of stepping.
    const next = frames[base + 1];
    const mix = scene.position - base;
    if (next && mix > 0.02 && img === frames[base]) {
      ctx.globalAlpha = mix;
      ctx.drawImage(next, 0, sy, img.naturalWidth, sh, r.x, r.y, r.w, r.h);
      ctx.globalAlpha = 1;
    }
    drawn = img;
    scene.image = img;
    scene.crop = [sy / img.naturalHeight, sh / img.naturalHeight];
    scene.rect = { x: r.x / dpr, y: r.y / dpr, w: r.w / dpr, h: r.h / dpr };
    onDraw?.(scene);
    trackScene(scene);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    drawn = null;
    draw();
  }

  scene.load = () => {
    if (loading) return;
    loading = true;
    const batch = size;
    loadOrder(count).forEach((i, n) => {
      loadImage(src(i, batch), priority + n / count).then((img) => {
        if (!loading || batch !== size) return;
        frames[i] = img;
        if (!drawn || Math.abs(i - scene.frame) < Math.abs(frames.indexOf(drawn) - scene.frame)) draw();
      }, () => {});
    });
  };

  scene.release = () => {
    loading = false;
    frames = [];
    drawn = null;
  };

  scene.setProgress = (progress) => {
    const position = Math.min(Math.max(progress, 0), 1) * (count - 1);
    if (Math.abs(position - scene.position) < 0.01 && drawn) return;
    scene.position = position;
    scene.frame = Math.round(position);
    draw();
  };

  smallQuery.addEventListener('change', () => {
    size = smallQuery.matches ? 'sm' : 'lg';
    if (loading) {
      scene.release();
      scene.load();
    }
  });

  new ResizeObserver(resize).observe(canvas);
  return scene;
}
