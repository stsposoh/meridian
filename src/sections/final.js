import { ScrollTrigger, scrollToTarget } from '../core/scroll.js';
import { PEN_FROM, PEN_TO } from '../motion/reveal.js';

const PANEL_FROM = 0.7;
const COPY = [0.45, 0.65];
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

// Desktop: the booking panel moves into the pinned stage and slides in over the last 30 % of the pin.
// Mobile keeps it in the flow under the scene.
export function initFinal(section) {
  const stage = section.querySelector('.scene__stage');
  const copy = section.querySelector('.scene__copy');
  const panel = section.querySelector('.final__panel');
  const script = copy.querySelector('.script');
  const pen = (t) => {
    const right = 105 - t * 120;
    return t >= 1 ? PEN_TO : PEN_FROM.replace('105%', `${right}%`);
  };
  const desktop = window.matchMedia('(min-width: 1024px)');
  let last = 0;

  const update = (progress) => {
    last = progress;
    copy.style.opacity = clamp01((progress - COPY[0]) / (COPY[1] - COPY[0]));
    if (script) script.style.clipPath = pen(clamp01((progress - COPY[1]) / 0.1));
    if (!desktop.matches) {
      panel.style.cssText = '';
      return;
    }
    const t = clamp01((progress - PANEL_FROM) / (1 - PANEL_FROM));
    panel.style.opacity = t;
    panel.style.transform = `translate3d(0, ${(1 - t) * 3}rem, 0)`;
    panel.style.visibility = t > 0.05 ? 'visible' : 'hidden';
  };

  const place = () => {
    section.classList.toggle('final--overlay', desktop.matches);
    if (desktop.matches) stage.append(panel);
    else section.append(panel);
    update(last);
    ScrollTrigger.refresh();
  };

  // The anchor target sits inside the pinned stage, so its offset is the pin start, where the panel is still hidden.
  // stopPropagation keeps Lenis' window-level anchor handler from overriding this scroll.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#contact"]:not([data-book])');
    if (!link || !desktop.matches) return;
    e.preventDefault();
    e.stopPropagation();
    const top = section.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + (window.innerHeight * Number(section.dataset.pin)) / 100);
  });

  desktop.addEventListener('change', place);
  place();
  return { update };
}
