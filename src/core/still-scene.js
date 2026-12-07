import { pinStage } from './pinned-scene.js';

const HOLD = 0.15;
const PUSH_IN = 0.08;

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

// Per-layer visibility (0–1) for a scroll progress: each stage holds, then the next one comes in.
export function stillWeights(progress, count, span = 1) {
  const p = clamp01(progress / span);
  const seg = p * (count - 1);
  const index = Math.min(Math.floor(seg), count - 2);
  const t = clamp01((seg - index - HOLD) / (1 - HOLD * 2));
  return { p, t, weights: Array.from({ length: count }, (_, i) => (i <= index ? 1 : i === index + 1 ? t : 0)) };
}

// Locked-camera stills stacked in one stage; scroll moves through them with a bottom-to-top wipe or a crossfade.
export function pinStillScene(section, data, { pin = 200, onUpdate } = {}) {
  const stage = section.querySelector('.scene__stage');
  const stack = document.createElement('div');
  stack.className = `stills stills--${data.mode}`;
  stack.setAttribute('aria-hidden', 'true');

  const position = (focal) => `${focal[0] * 100}% ${focal[1] * 100}%`;
  const layers = data.stills.map((src, i) => {
    const img = document.createElement('img');
    img.className = 'stills__layer';
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.sizes = '100vw';
    img.srcset = `${src('sm')} 1280w, ${src('lg')} 2560w`;
    img.style.setProperty('--pos-lg', position(data.focal.lg));
    img.style.setProperty('--pos-sm', position(data.focal.sm));
    img.style.zIndex = i;
    stack.append(img);
    return img;
  });

  const edge = document.createElement('div');
  edge.className = 'stills__edge';
  if (data.mode === 'wipe') stack.append(edge);

  stage.querySelector('.scene__poster').after(stack);
  layers[0].addEventListener('load', () => section.classList.add('is-live'), { once: true });

  const update = (progress) => {
    const { p: stillsProgress, t, weights } = stillWeights(progress, layers.length, data.span);

    layers.forEach((img, i) => {
      const v = weights[i];
      if (data.mode === 'wipe') img.style.clipPath = `inset(${(1 - v) * 100}% 0 0 0)`;
      else img.style.opacity = v;
    });

    if (data.mode === 'wipe') {
      edge.style.top = `${(1 - t) * 100}%`;
      edge.style.opacity = t > 0 && t < 1 ? 1 : 0;
    }
    stack.style.transform = `scale(${1 + PUSH_IN * stillsProgress})`;
    onUpdate?.(progress);
  };

  update(0);
  return pinStage(section, { pin, onUpdate: update });
}
