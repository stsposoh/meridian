import { gsap, SplitText, reducedMotion } from '../core/scroll.js';

const EASE = 'expo.out';

// Headlines in pinned scenes start with the pin; everything else when it rises into view.
function triggerFor(el) {
  const scene = el.closest('.scene');
  return scene ? { trigger: scene, start: 'top 15%', once: true } : { trigger: el, start: 'top 88%', once: true };
}

// Swashes reach past the glyph box, hence the generous negative insets.
export const PEN_FROM = 'inset(-40% 105% -40% -15%)';
export const PEN_TO = 'inset(-40% -15% -40% -15%)';

function headline(el) {
  SplitText.create(el, {
    type: 'lines,chars',
    mask: 'lines',
    linesClass: 'split-line',
    // Joined script letters must stay whole: it is written in with a pen-like wipe instead.
    ignore: '.script',
    autoSplit: true,
    onSplit: (split) =>
      gsap
        .timeline({ scrollTrigger: triggerFor(el) })
        .from(split.chars, { yPercent: 115, rotate: 7, transformOrigin: '0% 100%', duration: 1.3, ease: EASE, stagger: { each: 0.022 } }, 0)
        .fromTo(el.querySelectorAll('.script'), { clipPath: PEN_FROM }, { clipPath: PEN_TO, duration: 1.6, ease: 'power2.inOut' }, Math.min(split.chars.length * 0.022, 0.5) + 0.25),
  });
}

function paragraph(el) {
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.lines, {
        yPercent: 105,
        duration: 1.2,
        ease: EASE,
        stagger: 0.09,
        delay: 0.25,
        scrollTrigger: triggerFor(el),
      }),
  });
}

export function initReveals() {
  if (reducedMotion) return;
  // #final's headline is scrubbed by its own block; the hero numeral counts up instead.
  document.querySelectorAll('main h2:not(#final h2)').forEach(headline);
  document.querySelectorAll('main .lead:not(.hero__lead), .explorer__hint').forEach(paragraph);
}
