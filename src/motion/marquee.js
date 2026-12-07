import { gsap, reducedMotion, scrollVelocity } from '../core/scroll.js';

const BASE = 0.6;

// Endless line of display type. Scrolling pushes it faster and flips its direction; it leans with the speed.
export function initMarquee() {
  const root = document.querySelector('.marquee');
  if (!root || reducedMotion) return;
  const track = root.querySelector('.marquee__track');
  track.append(...[...track.children].map((n) => n.cloneNode(true)));

  let x = 0;
  let dir = -1;
  let visible = false;
  let skew = 0;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(root);

  gsap.ticker.add((time, delta) => {
    if (!visible) return;
    const v = scrollVelocity();
    if (Math.abs(v) > 0.5) dir = v > 0 ? -1 : 1;
    const speed = (BASE + Math.min(Math.abs(v), 60) * 0.35) * dir * (delta / 16.7);
    const half = track.scrollWidth / 2;
    x = (x + speed) % half;
    if (x > 0) x -= half;
    skew += (Math.max(-12, Math.min(12, -v * 0.25)) - skew) * 0.1;
    track.style.transform = `translate3d(${x}px, 0, 0) skewX(${skew}deg)`;
  });
}
