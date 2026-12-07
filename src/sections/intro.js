import { gsap, SplitText, lockScroll, unlockScroll } from '../core/scroll.js';
import { loadImage } from '../core/loader.js';

const DEEP_LINK_KEYS = ['unit', 'room', 'floor'];

export const isDeepLink = () => {
  const params = new URLSearchParams(window.location.search);
  return DEEP_LINK_KEYS.some((key) => params.has(key)) || window.location.hash.length > 1;
};

const waitForImage = (img) => (img.complete ? img.decode().catch(() => {}) : new Promise((r) => img.addEventListener('load', r, { once: true })));

// Arch = semicircle on a baseline, extended far down so scaling it from the baseline center uncovers the whole screen.
const archPath = (cx, cy, r, depth) => `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} L${cx + r} ${cy + depth} L${cx - r} ${cy + depth} Z`;

// The sun climbs the arc as the hero assets arrive; a counter shows the same progress.
export function playIntro({ skip, assets = [], onOpen }) {
  const intro = document.querySelector('.intro');
  if (skip) {
    intro.remove();
    onOpen?.();
    return Promise.resolve();
  }

  const svg = intro.querySelector('.intro__svg');
  const arc = intro.querySelector('.intro__arc');
  const sun = intro.querySelector('.intro__sun');
  const name = intro.querySelector('.intro__name');
  const hole = intro.querySelector('.intro__hole');
  const arch = intro.querySelector('.intro__arch');
  const poster = document.querySelector('[data-block="hero"] .scene__poster');

  const w = window.innerWidth;
  const h = window.innerHeight;
  const cx = w / 2;
  const cy = h * 0.58;
  const r = Math.min(w * 0.3, h * 0.36);
  const cover = (Math.hypot(Math.max(cx, w - cx), cy) / r) * 1.05;

  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  intro.querySelectorAll('.intro__veil, .intro__mask-bg').forEach((el) => {
    el.setAttribute('width', w);
    el.setAttribute('height', h);
  });
  arc.setAttribute('d', `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`);
  hole.setAttribute('d', archPath(cx, cy, r, h * 2));
  name.style.top = `${cy + 24}px`;

  window.history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  intro.hidden = false;
  lockScroll();

  const length = arc.getTotalLength();
  const sunAt = { t: 0 };
  const placeSun = () => {
    const p = arc.getPointAtLength(sunAt.t * length * 0.5);
    sun.setAttribute('cx', p.x);
    sun.setAttribute('cy', p.y);
  };

  gsap.set(arc, { strokeDasharray: length, strokeDashoffset: length });
  gsap.set(hole, { scale: 0, svgOrigin: `${cx} ${cy}` });
  placeSun();

  const count = document.createElement('span');
  count.className = 'intro__count';
  count.textContent = '000';
  intro.append(count);
  const chars = SplitText.create(name, { type: 'chars', mask: 'chars' }).chars;

  const progress = { p: 0 };
  let loaded = 0;
  const render = () => {
    sunAt.t = progress.p;
    placeSun();
    count.textContent = String(Math.round(progress.p * 100)).padStart(3, '0');
  };
  const advance = () => gsap.to(progress, { p: loaded / (assets.length + 1), duration: 0.8, ease: 'power2.out', overwrite: true, onUpdate: render });
  const loads = [waitForImage(poster), ...assets.map((src) => loadImage(src, -1).catch(() => {}))].map((p) => p.then(() => { loaded += 1; advance(); }));

  gsap.set(name, { autoAlpha: 1, y: 0 });
  gsap.set(chars, { yPercent: 110 });
  gsap.set(count, { autoAlpha: 0 });

  const drawn = gsap
    .timeline()
    .to(arc, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
    .to(count, { autoAlpha: 1, duration: 0.4 }, 0.3)
    .to(chars, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05 }, 0.5)
    .then();

  const draw = Promise.all([drawn, ...loads]).then(
    () =>
      new Promise((resolve) => {
        gsap.to(progress, { p: 1, duration: 0.5, ease: 'power2.out', overwrite: true, onUpdate: render, onComplete: () => gsap.delayedCall(0.25, resolve) });
      }),
  );

  // Reveal waits for the hero poster so the arch never opens onto an empty stage.
  return draw.then(
    () =>
      new Promise((resolve) => {
        gsap
          .timeline({
            onComplete: () => {
              intro.remove();
              unlockScroll();
              resolve();
            },
          })
          .set(hole, { scale: 1 })
          .to(chars, { yPercent: -110, duration: 0.6, ease: 'power3.in', stagger: 0.03 }, 0)
          .to(count, { autoAlpha: 0, y: -20, duration: 0.4, ease: 'power2.in' }, 0)
          .fromTo(hole, { scale: 1 }, { scale: cover, duration: 1, ease: 'power3.inOut' }, 0)
          .to(arch, { scale: cover, svgOrigin: `${cx} ${cy}`, duration: 1, ease: 'power3.inOut' }, 0)
          .to(arch, { autoAlpha: 0, duration: 0.5 }, 0.35)
          .call(() => onOpen?.(), null, 0.45);
      }),
  );
}
