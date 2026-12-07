import { gsap, reducedMotion } from '../core/scroll.js';

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const INTERACTIVE = 'a, button, [role="button"], label, select';
const MAGNETIC = '.button, .site-header__cta, .site-header__brand, .xunit__tabs button, .xunit__mode button, .xroom__arrow, .explorer__filter button';

// A dot that tracks the pointer exactly and a ring that trails it; the ring grows over controls
// and turns into a labelled disc over elements with data-cursor.
export function initCursor() {
  if (reducedMotion || !finePointer.matches) return;

  const root = document.createElement('div');
  root.className = 'cursor';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<div class="cursor__ring"><span class="cursor__label"></span></div><div class="cursor__dot"></div>';
  document.body.append(root);
  document.documentElement.classList.add('has-cursor');

  const ring = root.querySelector('.cursor__ring');
  const dot = root.querySelector('.cursor__dot');
  const label = root.querySelector('.cursor__label');
  const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
  const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });

  let state = '';
  const setState = (next, text = '') => {
    if (next === state && label.textContent === text) return;
    state = next;
    root.dataset.state = next;
    label.textContent = text;
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    root.classList.add('is-visible');
    dotX(e.clientX);
    dotY(e.clientY);
    ringX(e.clientX);
    ringY(e.clientY);

    const labelled = e.target.closest?.('[data-cursor]');
    if (labelled) setState('label', labelled.dataset.cursor);
    else if (e.target.closest?.('input, textarea')) setState('text');
    else if (e.target.closest?.(INTERACTIVE)) setState('hover');
    else setState('');
  });
  document.addEventListener('pointerleave', () => root.classList.remove('is-visible'));
  window.addEventListener('pointerdown', () => root.classList.add('is-down'));
  window.addEventListener('pointerup', () => root.classList.remove('is-down'));

  // Magnetic controls lean toward the pointer and spring back.
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest?.(MAGNETIC);
    if (!el || el.dataset.magnet) return;
    el.dataset.magnet = '1';
    const toX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const toY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (ev) => {
      const box = el.getBoundingClientRect();
      toX((ev.clientX - box.left - box.width / 2) * 0.3);
      toY((ev.clientY - box.top - box.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });
}
