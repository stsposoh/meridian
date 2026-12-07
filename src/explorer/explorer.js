import { gsap, ScrollTrigger, lockScroll, unlockScroll, reducedMotion, scrollToTarget } from '../core/scroll.js';
import { unitById } from '../data/units.js';
import { createUnitView } from './unit.js';
import { createRoomView } from './room.js';
import { initTower } from './tower.js';

const DEFAULT_FLOOR = { '1br': 8, '2br': 18, '3br': 20, penthouse: 25 };
const DURATION = reducedMotion ? 0.3 : 1;
const EASE = reducedMotion ? 'none' : 'power3.inOut';

let state = { floor: null, unit: null, room: null };
const listeners = new Set();
let views = null;
let returnFocus = null;
let tower = null;

const levelOf = (s) => (s.room ? 'room' : s.unit ? 'unit' : 'tower');

export function normalize({ floor, unit, room }) {
  const type = unitById[unit];
  if (!type) return { floor: null, unit: null, room: null };
  const [min, max] = type.floors;
  const f = Number(floor);
  const validFloor = f >= min && f <= max ? (type.id === 'penthouse' ? 25 : f) : DEFAULT_FLOOR[type.id];
  const validRoom = type.full && type.rooms.some((r) => r.id === room) ? room : null;
  return { floor: validFloor, unit: type.id, room: validRoom };
}

const parse = (search) => {
  const params = new URLSearchParams(search);
  return normalize({ floor: params.get('floor'), unit: params.get('unit'), room: params.get('room') });
};

const toUrl = (s) => {
  const params = new URLSearchParams();
  if (s.unit) {
    params.set('floor', s.floor);
    params.set('unit', s.unit);
  }
  if (s.room) params.set('room', s.room);
  if (new URLSearchParams(window.location.search).has('debug')) params.set('debug', '');
  const query = params.toString().replace(/=(&|$)/g, '$1');
  return `${window.location.pathname}${query ? `?${query}` : ''}`;
};

function render(prev) {
  const from = levelOf(prev);
  const to = levelOf(state);
  const unitLayer = views.unit.layer;
  const roomLayer = views.room.layer;

  const fromRect = from === 'unit' && to === 'room' ? views.unit.rectOf(state.room) : null;
  if (to !== 'tower') views.unit.render(state, prev);
  if (to === 'room') views.room.render(state, prev);

  // opacity only (no visibility) so focus can move into a layer while it fades in
  const show = (layer, delay = 0) => {
    if (!layer.hidden && !layer.dataset.leaving) return;
    delete layer.dataset.leaving;
    layer.hidden = false;
    gsap.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: DURATION * 0.7, delay, ease: EASE, overwrite: true });
  };
  const hide = (layer) => {
    if (layer.hidden || layer.dataset.leaving) return;
    layer.dataset.leaving = 'true';
    gsap.to(layer, {
      opacity: 0,
      duration: DURATION,
      ease: EASE,
      overwrite: true,
      onComplete: () => {
        delete layer.dataset.leaving;
        layer.hidden = true;
      },
    });
  };

  if (to === 'tower') {
    hide(roomLayer);
    hide(unitLayer);
    tower.zoomOut(DURATION, EASE);
    if (from !== 'tower') {
      unlockScroll();
      returnFocus?.focus({ preventScroll: true });
      returnFocus = null;
    }
  } else {
    if (from === 'tower') {
      lockScroll();
      returnFocus = document.activeElement;
      tower.zoomIn(state.floor, DURATION, EASE);
    }
    show(unitLayer, from === 'tower' ? DURATION * 0.35 : 0);
    if (to === 'room') {
      if (roomLayer.hidden && fromRect) {
        roomLayer.hidden = false;
        gsap.set(roomLayer, { opacity: 1 });
        views.room.enter(fromRect, DURATION, EASE);
      } else {
        show(roomLayer);
      }
    } else hide(roomLayer);
  }

  const active = to === 'room' ? roomLayer : to === 'unit' ? unitLayer : null;
  if (from !== to) active?.querySelector('[data-focus-start]')?.focus({ preventScroll: true });
  listeners.forEach((fn) => fn(state, prev));
}

export function go(partial, { replace = false } = {}) {
  const next = normalize({ ...state, ...partial });
  const prev = state;
  if (next.floor === prev.floor && next.unit === prev.unit && next.room === prev.room) return;
  state = next;
  const from = levelOf(prev);
  const to = levelOf(next);
  const deeper = to !== 'tower' && (from === 'tower' || (to === 'room' && from === 'unit'));
  if (deeper && !replace) {
    // tower → room in one step still leaves a unit entry, so Back/Esc go up one level at a time
    if (from === 'tower' && to === 'room') {
      const unitState = { ...next, room: null };
      window.history.pushState({ ...unitState, pushed: true }, '', toUrl(unitState));
    }
    window.history.pushState({ ...next, pushed: true }, '', toUrl(next));
  } else {
    window.history.replaceState({ ...next, pushed: window.history.state?.pushed ?? false }, '', toUrl(next));
  }
  render(prev);
}

export function up() {
  const level = levelOf(state);
  if (level === 'tower') return;
  if (window.history.state?.pushed) {
    window.history.back();
    return;
  }
  go(level === 'room' ? { room: null } : { unit: null, room: null, floor: null }, { replace: true });
}

export const getState = () => state;
export const onChange = (fn) => listeners.add(fn);

export function initExplorer() {
  const section = document.querySelector('#explorer');
  views = {
    unit: createUnitView(section.querySelector('[data-level="unit"]'), { go, up }),
    room: createRoomView(section.querySelector('[data-level="room"]'), { go, up }),
  };

  tower = initTower(section, { go, onChange });

  window.addEventListener('popstate', () => {
    const prev = state;
    state = parse(window.location.search);
    render(prev);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || levelOf(state) === 'tower' || document.querySelector('dialog[open]')) return;
    const view = levelOf(state) === 'room' ? views.room : views.unit;
    if (!view.escape?.()) up();
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="?"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const params = new URLSearchParams(link.getAttribute('href'));
    if (!params.has('unit')) return;
    e.preventDefault();
    go({ unit: params.get('unit'), room: params.get('room'), floor: params.get('floor') });
  });

  const initial = parse(window.location.search);
  if (initial.unit) {
    ScrollTrigger.refresh();
    scrollToTarget(section, { immediate: true });
    state = initial;
    window.history.replaceState({ ...initial, pushed: false }, '', toUrl(initial));
    render({ floor: null, unit: null, room: null });
  }
}
