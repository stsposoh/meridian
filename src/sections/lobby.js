import { gsap } from '../core/scroll.js';

export function initLobby(section) {
  const stage = section.querySelector('.scene__stage');
  gsap.fromTo(
    stage,
    { clipPath: 'inset(22% 28% 22% 28%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true },
    },
  );
  return {};
}
