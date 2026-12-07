import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, Flip, SplitText);

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

export function initScroll() {
  if (reducedMotion) return null;

  lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.075 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

// Lenis' smoothed scroll speed in px per frame; 0 without smooth scroll.
export const scrollVelocity = () => lenis?.velocity ?? 0;

export function lockScroll() {
  lenis?.stop();
  document.documentElement.classList.add('is-scroll-locked');
}

export function unlockScroll() {
  document.documentElement.classList.remove('is-scroll-locked');
  lenis?.start();
}

// Immediate jumps go native: Lenis may still hold a stale scroll limit right after a ScrollTrigger refresh.
export function scrollToTarget(target, options = {}) {
  if (lenis && !options.immediate) {
    lenis.scrollTo(target, options);
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: options.immediate ? 'instant' : 'smooth' });
  lenis?.resize();
}

export { gsap, ScrollTrigger, Flip, SplitText };
