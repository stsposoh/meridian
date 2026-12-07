import { ScrollTrigger } from '../core/scroll.js';

const DAY_START = 6;
const DAY_HOURS = 16;
const HIDE_AFTER = 120;

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const formatTime = (progress) => {
  const minutes = Math.round((DAY_START * 60 + progress * DAY_HOURS * 60) / 10) * 10;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
};

function initSunPath(header) {
  const arc = header.querySelector('.sun-path__arc');
  const trail = header.querySelector('.sun-path__trail');
  const dot = header.querySelector('.sun-path__dot');
  const time = header.querySelector('.sun-path__time');
  const length = arc.getTotalLength();
  trail.style.strokeDasharray = `${length}`;

  return (progress) => {
    const p = arc.getPointAtLength(progress * length);
    dot.setAttribute('cx', p.x.toFixed(2));
    dot.setAttribute('cy', p.y.toFixed(2));
    trail.style.strokeDashoffset = `${length * (1 - progress)}`;
    const label = formatTime(progress);
    if (time.textContent !== label) time.textContent = label;
  };
}

function initTheme(header) {
  const probe = () => header.offsetHeight / 2;
  document.querySelectorAll('main [data-theme], .site-footer[data-theme]').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: () => `top top+=${probe()}`,
      end: () => `bottom top+=${probe()}`,
      onToggle: (self) => {
        if (self.isActive) header.dataset.theme = section.dataset.theme;
      },
    });
  });
}

// Sections carry data-time (their time of day at the top edge); the clock interpolates between them by scroll position.
function createDayClock() {
  let anchors = [];

  const measure = () => {
    const max = ScrollTrigger.maxScroll(window);
    anchors = [{ y: 0, m: DAY_START * 60 }];
    document.querySelectorAll('[data-time]').forEach((el) => {
      anchors.push({ y: Math.min(el.getBoundingClientRect().top + window.scrollY, max), m: toMinutes(el.dataset.time) });
    });
    anchors.push({ y: max, m: (DAY_START + DAY_HOURS) * 60 });
  };

  ScrollTrigger.addEventListener('refresh', measure);
  measure();

  return (y) => {
    let i = 0;
    while (i < anchors.length - 2 && y > anchors[i + 1].y) i += 1;
    const a = anchors[i];
    const b = anchors[i + 1];
    const t = b.y > a.y ? Math.min(Math.max((y - a.y) / (b.y - a.y), 0), 1) : 1;
    return (a.m + (b.m - a.m) * t - DAY_START * 60) / (DAY_HOURS * 60);
  };
}

export function initHeader() {
  const header = document.querySelector('.site-header');
  const setSun = initSunPath(header);
  const dayProgress = createDayClock();

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      setSun(dayProgress(self.scroll()));
      const hide = self.direction === 1 && self.scroll() > HIDE_AFTER && !header.contains(document.activeElement);
      header.classList.toggle('is-hidden', hide);
    },
  });

  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  initTheme(header);
  setSun(0);
}
