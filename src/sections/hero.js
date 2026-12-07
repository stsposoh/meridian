import { gsap, SplitText } from '../core/scroll.js';
import { PEN_FROM, PEN_TO } from '../motion/reveal.js';

const FLOORS = 26;
const WORD_OUT = [0.005, 0.12];
const COUNT = [0.14, 0.34];
const COPY_FROM = 0.55;
const COPY_TO = 0.65;

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const ease = gsap.parseEase('power2.in');

let entrance = null;
// Plays once the intro arch has opened (or straight away when there is no intro).
export const heroEnter = () => entrance?.();

export function initHero(section) {
  const numeral = section.querySelector('.hero__numeral');
  const copy = section.querySelectorAll('.hero__caption, .hero__lead');
  const word = section.querySelector('.hero__word');
  const script = section.querySelector('.hero__script');
  const fades = section.querySelectorAll('.hero__eyebrow, .hero__meta, .hero__scroll');
  const chars = SplitText.create(word, { type: 'lines,chars', mask: 'lines' }).chars;
  const setY = chars.map((c) => gsap.quickSetter(c, 'y', 'px'));
  // Letters leave from the middle outward.
  const order = chars.map((_, i) => Math.abs(i - (chars.length - 1) / 2) / ((chars.length - 1) / 2));
  let shown = null;

  const header = document.querySelector('.site-header');
  const headerItems = header.querySelectorAll('.site-header__nav a, .site-header__brand, .site-header__end > *');
  const headerLine = header.querySelector('.site-header__line');

  gsap.set(chars, { yPercent: 115 });
  gsap.set(fades, { autoAlpha: 0 });
  gsap.set(script, { clipPath: PEN_FROM });
  gsap.set(headerItems, { autoAlpha: 0, y: -14 });
  gsap.set(headerLine, { scaleX: 0 });

  entrance = () => {
    entrance = null;
    gsap
      .timeline()
      .to(chars, { yPercent: 0, duration: 1.8, ease: 'expo.out', stagger: { each: 0.07, from: 'center' } }, 0)
      .to(script, { clipPath: PEN_TO, duration: 1.8, ease: 'power2.inOut' }, 0.9)
      .to(fades, { autoAlpha: 1, duration: 1, ease: 'power2.out', stagger: 0.12 }, 0.6)
      .to(headerLine, { scaleX: 1, duration: 1.6, ease: 'expo.inOut' }, 0.3)
      .to(headerItems, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.06 }, 0.7);
  };

  const update = (progress) => {
    const span = WORD_OUT[1] - WORD_OUT[0];
    const h = word.offsetHeight;
    chars.forEach((_, i) => {
      const local = clamp01((progress - WORD_OUT[0] - order[i] * span * 0.5) / (span * 0.5));
      setY[i](-ease(local) * h * 1.1);
    });
    const out = 1 - clamp01(progress / 0.05);
    script.style.opacity = 1 - clamp01(progress / 0.04);
    fades.forEach((el) => {
      if (!entrance) el.style.opacity = out;
    });

    const counting = clamp01((progress - COUNT[0]) / (COUNT[1] - COUNT[0]));
    const floor = Math.max(1, Math.round(counting * FLOORS));
    if (floor !== shown) {
      numeral.textContent = floor;
      shown = floor;
    }
    numeral.style.opacity = clamp01((progress - COUNT[0]) / 0.03);

    const t = clamp01((progress - COPY_FROM) / (COPY_TO - COPY_FROM));
    copy.forEach((el) => {
      el.style.opacity = t;
      el.style.transform = `translate3d(0, ${(1 - t) * 1}rem, 0)`;
    });
  };

  update(0);
  return { update };
}
