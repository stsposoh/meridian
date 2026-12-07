import { gsap, reducedMotion } from '../core/scroll.js';

const FROM = 'inset(0% 5% 0% 5% round 50vw 50vw 0vw 0vw)';
const TO = 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)';

// Each section where the theme flips rises into view as an arch that opens to full width.
// While it opens, the page behind the arch takes the colour of the section it leaves.
export function initArches() {
  if (reducedMotion) return;
  const sections = [...document.querySelectorAll('main > section')];
  sections.forEach((section, i) => {
    const prev = sections[i - 1];
    if (!prev || prev.dataset.theme === section.dataset.theme) return;
    const behind = getComputedStyle(prev).backgroundColor;
    gsap.fromTo(
      section,
      { clipPath: FROM },
      {
        clipPath: TO,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'top 15%',
          scrub: true,
          // Outside the range the section is either below the fold or fully open, so the clip can go:
          // a leftover clip-path would also clip the Explorer's fixed layers.
          onToggle: (self) => {
            document.body.style.backgroundColor = self.isActive ? behind : '';
            if (!self.isActive) gsap.set(section, { clearProps: 'clipPath' });
          },
        },
      },
    );
  });
}
