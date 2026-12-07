import { floors, availableOnFloor } from '../data/floors.js';
import { units, unitById } from '../data/units.js';
import { floorPolygons, towerHotspots, towerPhoto } from '../data/tower-geometry.js';
import { coverRect, toScreen } from '../core/cover.js';
import { gsap, scrollToTarget } from '../core/scroll.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const PODIUM = {
  1: ['Lobby & concierge', 'Restaurant'],
  2: ["Residents' lounge", 'Spa & gym'],
};

const typeNames = (floor) => [...new Set(floors[floor - 1].units.map((u) => unitById[u.type].name))];

function describe(floor) {
  if (PODIUM[floor]) return { title: floor === 1 ? 'Ground floor' : 'Floor 2', lines: PODIUM[floor] };
  if (floor >= 25) return { title: 'Floors 25–26', lines: ['Penthouse, two levels', availableOnFloor(25) ? 'Available' : 'Sold'] };
  const total = floors[floor - 1].units.length;
  return { title: `Floor ${floor}`, lines: [typeNames(floor).join(', '), `${availableOnFloor(floor)} of ${total} available`] };
}

// Which residence a floor click opens: the filtered type if it is there, otherwise the first fully explorable one.
function unitFor(floor, filter) {
  const types = floors[(floor >= 25 ? 25 : floor) - 1].units.map((u) => u.type);
  if (filter && types.includes(filter)) return filter;
  return types.find((t) => unitById[t].full) ?? types[0];
}

export function initTower(section, { go, onChange }) {
  const svg = section.querySelector('.explorer__floors');
  const tip = section.querySelector('.explorer__tip');
  const filterEl = section.querySelector('.explorer__filter');
  const hotspotLayer = section.querySelector('.explorer__hotspots');
  const stage = section.querySelector('.explorer__tower');
  const polygons = floorPolygons();
  const { width: W, height: H } = towerPhoto;
  let filter = null;

  const shapes = Object.entries(polygons).map(([key, points]) => {
    const floor = Number(key);
    const poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', points.map(([x, y]) => `${(x / 100) * W},${(y / 100) * H}`).join(' '));
    poly.dataset.floor = floor;
    poly.classList.add('floor');
    if (PODIUM[floor]) poly.classList.add('floor--podium');
    const { title, lines } = describe(floor);
    poly.setAttribute('role', 'button');
    poly.setAttribute('tabindex', '-1');
    poly.setAttribute('aria-label', `${title}. ${lines.join('. ')}`);
    svg.append(poly);
    return poly;
  });
  shapes.sort((a, b) => b.dataset.floor - a.dataset.floor);
  const byFloor = (f) => shapes.find((s) => Number(s.dataset.floor) === f);
  let current = byFloor(18);
  current.setAttribute('tabindex', '0');

  const showTip = (poly, x, y) => {
    const { title, lines } = describe(Number(poly.dataset.floor));
    tip.innerHTML = `<strong>${title}</strong>${lines.map((l) => `<span>${l}</span>`).join('')}`;
    tip.hidden = false;
    tip.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const tipBeside = (poly) => {
    const box = poly.getBoundingClientRect();
    const host = stage.getBoundingClientRect();
    showTip(poly, box.right - host.left + 16, box.top - host.top + box.height / 2);
  };

  const activate = (poly) => {
    const floor = Number(poly.dataset.floor);
    if (PODIUM[floor]) {
      scrollToTarget('#amenities');
      return;
    }
    go({ unit: unitFor(floor, filter), floor: floor >= 25 ? 25 : floor, room: null });
  };

  const focusFloor = (poly) => {
    current.setAttribute('tabindex', '-1');
    current = poly;
    current.setAttribute('tabindex', '0');
    current.focus();
  };

  svg.addEventListener('pointermove', (e) => {
    const poly = e.target.closest('.floor');
    if (!poly) {
      tip.hidden = true;
      return;
    }
    const host = stage.getBoundingClientRect();
    showTip(poly, e.clientX - host.left + 18, e.clientY - host.top);
  });
  svg.addEventListener('pointerleave', () => {
    tip.hidden = true;
  });
  svg.addEventListener('click', (e) => {
    const poly = e.target.closest('.floor');
    if (poly) activate(poly);
  });
  svg.addEventListener('focusin', (e) => {
    if (e.target.classList.contains('floor')) tipBeside(e.target);
  });
  svg.addEventListener('focusout', () => {
    tip.hidden = true;
  });
  svg.addEventListener('keydown', (e) => {
    const index = shapes.indexOf(current);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate(current);
    } else if (e.key === 'ArrowUp' && index > 0) {
      e.preventDefault();
      focusFloor(shapes[index - 1]);
    } else if (e.key === 'ArrowDown' && index < shapes.length - 1) {
      e.preventDefault();
      focusFloor(shapes[index + 1]);
    }
  });

  filterEl.hidden = false;
  filterEl.innerHTML = [{ id: '', name: 'All' }, ...units]
    .map((u) => `<button type="button" data-type="${u.id}" aria-pressed="${u.id === ''}">${u.name}</button>`)
    .join('');
  filterEl.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    filter = button.dataset.type || null;
    filterEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    shapes.forEach((poly) => {
      const floor = Number(poly.dataset.floor);
      const match = filter && !PODIUM[floor] && floors[(floor >= 25 ? 25 : floor) - 1].units.some((u) => u.type === filter);
      poly.classList.toggle('is-match', Boolean(match));
    });
    svg.classList.toggle('is-filtered', Boolean(filter));
  });

  const hotspots = towerHotspots.map((spot) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'explorer__spot';
    button.innerHTML = `<span class="explorer__spot-dot"></span><span>${spot.label}</span>`;
    button.addEventListener('click', () => scrollToTarget('#amenities'));
    hotspotLayer.append(button);
    return { el: button, ...spot };
  });

  const placeHotspots = () => {
    const rect = coverRect(W, H, stage.clientWidth, stage.clientHeight);
    hotspots.forEach((spot) => {
      const p = toScreen(rect, spot.x, spot.y);
      spot.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    });
  };
  new ResizeObserver(placeHotspots).observe(stage);

  onChange((state) => {
    shapes.forEach((poly) => poly.classList.toggle('is-current', Boolean(state.unit) && Number(poly.dataset.floor) === state.floor));
  });

  // Floor zoom under the unit layer: the stage scales toward the chosen floor while the layer fades in.
  return {
    zoomIn(floor, duration, ease) {
      const box = byFloor(floor).getBoundingClientRect();
      const host = stage.getBoundingClientRect();
      const origin = `${box.left - host.left + box.width / 2}px ${box.top - host.top + box.height / 2}px`;
      gsap.fromTo(stage, { scale: 1, transformOrigin: origin }, { scale: 2.4, duration, ease, overwrite: true });
    },
    zoomOut(duration, ease) {
      gsap.to(stage, { scale: 1, duration, ease, overwrite: true });
    },
  };
}
