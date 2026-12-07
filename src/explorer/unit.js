import { units, unitById, viewForFloor } from '../data/units.js';
import { floors } from '../data/floors.js';
import { createBar } from './bar.js';
import { createGLImage } from '../webgl/gl-image.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const price = (value) => (value ? `From $${value.toLocaleString('en-US')}` : 'Price on request');
const srcset = (path) => `${path}-sm.webp 1280w, ${path}.webp 2752w`;

function statusOn(floor, type) {
  const list = floors[floor - 1].units.filter((u) => u.type === type);
  const available = list.filter((u) => u.status === 'available').length;
  if (available) return { label: list.length > 1 ? `${available} of ${list.length} available` : 'Available', tone: 'available' };
  return list.some((u) => u.status === 'reserved') ? { label: 'Reserved', tone: 'reserved' } : { label: 'Sold', tone: 'sold' };
}

export function createUnitView(layer, { go, up }) {
  layer.classList.add('xunit');
  layer.setAttribute('role', 'region');
  layer.setAttribute('aria-label', 'Residence');
  layer.setAttribute('data-lenis-prevent', '');
  const bar = createBar(layer, { backLabel: 'Tower', onBack: up });

  const body = document.createElement('div');
  body.className = 'xunit__body';
  body.innerHTML = `
    <div class="xunit__stage">
      <div class="xunit__tabs" role="tablist" aria-label="Residence type">
        ${units.map((u) => `<button type="button" role="tab" data-unit="${u.id}">${u.name}</button>`).join('')}
      </div>
      <div class="xunit__visual">
        <div class="xunit__cutaway">
          <img class="xunit__img" alt="" sizes="(max-width: 767px) 100vw, 65vw" />
          <svg class="xunit__outlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
          <div class="xunit__room-label" hidden></div>
        </div>
        <div class="xunit__plans" hidden></div>
      </div>
      <div class="xunit__mode" role="group" aria-label="View">
        <button type="button" data-mode="3d" aria-pressed="true">3D</button>
        <button type="button" data-mode="2d" aria-pressed="false">2D plan</button>
      </div>
    </div>
    <aside class="xunit__panel">
      <h3 class="xunit__title"></h3>
      <dl class="xunit__facts"></dl>
      <div class="xunit__rooms" hidden>
        <p class="xunit__label">Step into a room</p>
        <ul></ul>
      </div>
      <button class="xunit__view" type="button">
        <img alt="" />
        <span></span>
      </button>
      <div class="xunit__ctas">
        <button class="button" type="button" data-book data-intent="plan">Request floor plan</button>
        <button class="button button--sun" type="button" data-book>Book a viewing</button>
      </div>
    </aside>
    <div class="xunit__viewer" hidden>
      <img alt="" />
      <p></p>
      <button class="button" type="button">Close view</button>
    </div>`;
  layer.append(body);

  const $ = (sel) => body.querySelector(sel);
  const img = $('.xunit__img');
  const svg = $('.xunit__outlines');
  const roomLabel = $('.xunit__room-label');
  const cutaway = $('.xunit__cutaway');
  const plans = $('.xunit__plans');
  const roomsBox = $('.xunit__rooms');
  const roomsList = roomsBox.querySelector('ul');
  const viewButton = $('.xunit__view');
  const viewer = $('.xunit__viewer');
  const gl = createGLImage(cutaway, { className: 'xunit__gl' });
  gl && img.after(gl.canvas);
  let current = null;

  const cutawaySrc = (unit) => `${unit.cutaway}${window.innerWidth * (window.devicePixelRatio || 1) > 1400 ? '' : '-sm'}.webp`;
  // Materialises from nothing when the level opens, dissolves between types on tab switch.
  const showCutaway = (unit, fromBlank) => gl?.show(cutawaySrc(unit), { fromBlank, duration: fromBlank ? 1.8 : 1.2, ease: fromBlank ? 'power2.out' : 'power2.inOut' });

  const highlight = (roomId) => {
    svg.querySelectorAll('polygon').forEach((p) => p.classList.toggle('is-active', p.dataset.room === roomId));
    roomsList.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b.dataset.room === roomId));
    const room = current.rooms.find((r) => r.id === roomId);
    if (!room?.outline) {
      roomLabel.hidden = true;
      return;
    }
    const xs = room.outline.map((p) => p[0]);
    const ys = room.outline.map((p) => p[1]);
    roomLabel.innerHTML = `<strong>${room.name}</strong><span>${room.area} m²</span>`;
    roomLabel.style.left = `${(Math.min(...xs) + Math.max(...xs)) / 2}%`;
    roomLabel.style.top = `${(Math.min(...ys) + Math.max(...ys)) / 2}%`;
    roomLabel.hidden = false;
  };

  const openRoom = (roomId) => go({ room: roomId });

  svg.addEventListener('pointerover', (e) => highlight(e.target.dataset?.room));
  svg.addEventListener('pointerleave', () => highlight(null));
  svg.addEventListener('click', (e) => {
    if (e.target.dataset?.room) openRoom(e.target.dataset.room);
  });
  roomsList.addEventListener('pointerover', (e) => highlight(e.target.closest('button')?.dataset.room));
  roomsList.addEventListener('pointerleave', () => highlight(null));
  roomsList.addEventListener('focusin', (e) => highlight(e.target.dataset.room));
  roomsList.addEventListener('focusout', () => highlight(null));
  roomsList.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) openRoom(button.dataset.room);
  });

  $('.xunit__tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-unit]');
    if (tab) go({ unit: tab.dataset.unit, room: null });
  });

  $('.xunit__mode').addEventListener('click', (e) => {
    const button = e.target.closest('[data-mode]');
    if (!button) return;
    const plan = button.dataset.mode === '2d';
    body.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    cutaway.hidden = plan;
    plans.hidden = !plan;
  });

  viewButton.addEventListener('click', () => {
    viewer.hidden = false;
    viewer.querySelector('button').focus();
  });
  const closeViewer = () => {
    viewer.hidden = true;
    viewButton.focus();
  };
  viewer.querySelector('button').addEventListener('click', closeViewer);

  function renderUnit(unit) {
    current = unit;
    img.srcset = srcset(unit.cutaway);
    img.src = `${unit.cutaway}-sm.webp`;
    img.alt = `${unit.name} cutaway, furnished`;
    $('.xunit__stage').style.background = unit.stage;

    svg.replaceChildren(
      ...unit.rooms
        .filter((r) => r.outline)
        .map((r) => {
          const poly = document.createElementNS(SVG_NS, 'polygon');
          poly.setAttribute('points', r.outline.map((p) => p.join(',')).join(' '));
          poly.dataset.room = r.id;
          return poly;
        }),
    );

    plans.innerHTML = unit.plans
      .map((src, i) => `<img src="${src}" alt="${unit.name} floor plan${unit.plans.length > 1 ? `, level ${i + 1}` : ''}" />`)
      .join('');

    roomsBox.hidden = !unit.full;
    roomsList.innerHTML = unit.rooms
      .map((r) => `<li><button type="button" data-room="${r.id}"><span>${r.name}</span><span>${r.area ? `${r.area} m²` : 'Roof'}</span></button></li>`)
      .join('');

    body.querySelectorAll('[role="tab"]').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.unit === unit.id)));
    $('.xunit__title').textContent = unit.name;
    highlight(null);
  }

  function renderFloor(state, unit) {
    const status = statusOn(state.floor, unit.id);
    const floorsText = unit.id === 'penthouse' ? 'Floors 25–26' : `Floors ${unit.floors[0]}–${unit.floors[1]}`;
    const area = unit.id === 'penthouse' ? '550 m² + roof terrace' : `${unit.area} m²`;
    $('.xunit__facts').innerHTML = `
      <div><dt>Area</dt><dd>${area}</dd></div>
      <div><dt>${unit.id === 'penthouse' ? 'Levels' : 'On floors'}</dt><dd>${floorsText}</dd></div>
      <div><dt>Floor ${state.floor}</dt><dd class="is-${status.tone}">${status.label}</dd></div>
      <div><dt>Price</dt><dd>${price(unit.priceFrom)}</dd></div>`;

    const view = viewForFloor(state.floor);
    viewButton.querySelector('img').src = `${view.src}-sm.webp`;
    viewButton.querySelector('span').textContent = `View from floor ${state.floor}`;
    viewer.querySelector('img').src = `${view.src}.webp`;
    viewer.querySelector('img').alt = `View from floor ${state.floor} along the beach toward the golf course and marina`;
    viewer.querySelector('p').textContent = `View from floor ${state.floor}`;
    body.querySelectorAll('[data-book]').forEach((b) => {
      b.dataset.unit = unit.id;
    });
  }

  return {
    layer,
    render(state, prev) {
      bar.set(state);
      const unit = unitById[state.unit];
      const opening = !prev.unit;
      if (unit !== current || opening) showCutaway(unit, opening);
      if (unit !== current) renderUnit(unit);
      if (state.floor !== prev.floor || unit.id !== prev.unit) renderFloor(state, unit);
    },
    rectOf(roomId) {
      const poly = svg.querySelector(`[data-room="${roomId}"]`);
      return poly && !cutaway.hidden ? poly.getBoundingClientRect() : null;
    },
    // Esc closes the floor view before leaving the level.
    escape() {
      if (viewer.hidden) return false;
      closeViewer();
      return true;
    },
  };
}
