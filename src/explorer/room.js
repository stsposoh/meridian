import { gsap, reducedMotion } from '../core/scroll.js';
import { coverRect, toScreen } from '../core/cover.js';
import { unitById } from '../data/units.js';
import { createBar } from './bar.js';
import { createGLImage } from '../webgl/gl-image.js';

const PHOTO = { width: 2560, height: 1429 };
const PARALLAX = 3;
const SWIPE = 50;
const srcset = (path) => `${path.replace('.webp', '-sm.webp')} 1280w, ${path} 2560w`;
const pick = (path) => (window.innerWidth * (window.devicePixelRatio || 1) > 1400 ? path : path.replace('.webp', '-sm.webp'));

export function createRoomView(layer, { go, up }) {
  layer.classList.add('xroom');
  layer.setAttribute('role', 'region');
  layer.setAttribute('aria-label', 'Room');
  layer.setAttribute('data-lenis-prevent', '');
  const bar = createBar(layer, { backLabel: 'Floor plan', onBack: up });

  const body = document.createElement('div');
  body.className = 'xroom__body';
  body.innerHTML = `
    <div class="xroom__frame">
      <div class="xroom__media">
        <div class="xroom__photos"></div>
        <div class="xroom__spots"></div>
      </div>
      <button class="xroom__arrow xroom__arrow--prev" type="button" aria-label="Previous room">←</button>
      <button class="xroom__arrow xroom__arrow--next" type="button" aria-label="Next room">→</button>
    </div>
    <div class="xroom__caption">
      <h3 class="xroom__title"></h3>
      <p class="xroom__meta"></p>
    </div>
    <div class="xroom__card" role="dialog" aria-modal="false" hidden>
      <h4></h4>
      <p></p>
      <button type="button" aria-label="Close">×</button>
    </div>
    <div class="xroom__dock">
      <div class="xroom__light" role="group" aria-label="Light" hidden>
        <button type="button" data-light="evening" aria-pressed="true">Evening</button>
        <button type="button" data-light="morning" aria-pressed="false">Morning</button>
      </div>
      <ul class="xroom__thumbs"></ul>
    </div>
    <ul class="xroom__list"></ul>`;
  layer.append(body);

  const $ = (sel) => body.querySelector(sel);
  const frame = $('.xroom__frame');
  const media = $('.xroom__media');
  const photos = $('.xroom__photos');
  const spotsLayer = $('.xroom__spots');
  const card = $('.xroom__card');
  const lightGroup = $('.xroom__light');
  const thumbs = $('.xroom__thumbs');
  const list = $('.xroom__list');
  const gl = createGLImage(media, { className: 'xroom__gl' });
  gl && photos.after(gl.canvas);

  let unit = null;
  let room = null;
  let light = 'evening';
  let spotButtons = [];
  let openSpot = null;

  const step = (dir) => {
    const rooms = unit.rooms;
    const index = rooms.indexOf(room);
    go({ room: rooms[(index + dir + rooms.length) % rooms.length].id });
  };

  function placeSpots() {
    const rect = coverRect(PHOTO.width, PHOTO.height, media.clientWidth, media.clientHeight);
    spotButtons.forEach(({ el, spot }) => {
      const p = toScreen(rect, spot.x, spot.y);
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    });
  }

  function closeCard() {
    if (!openSpot) return false;
    openSpot.setAttribute('aria-expanded', 'false');
    const back = openSpot;
    openSpot = null;
    card.hidden = true;
    back.focus();
    return true;
  }

  function openCard(button, spot) {
    if (openSpot === button) {
      closeCard();
      return;
    }
    openSpot?.setAttribute('aria-expanded', 'false');
    openSpot = button;
    button.setAttribute('aria-expanded', 'true');
    card.querySelector('h4').textContent = spot.title;
    card.querySelector('p').textContent = spot.text;
    card.hidden = false;
    const box = button.getBoundingClientRect();
    const host = body.getBoundingClientRect();
    const left = Math.min(box.right - host.left + 12, host.width - card.offsetWidth - 16);
    const top = Math.min(Math.max(box.top - host.top - 8, 80), host.height - card.offsetHeight - 16);
    card.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    card.querySelector('button').focus();
  }

  function photoLayer(src, cls) {
    const img = document.createElement('img');
    img.className = `xroom__photo ${cls}`;
    img.alt = '';
    img.decoding = 'async';
    img.sizes = '100vw';
    img.srcset = srcset(src);
    img.src = src.replace('.webp', '-sm.webp');
    return img;
  }

  function renderPhotos(animate) {
    const old = [...photos.children];
    const evening = photoLayer(room.photo, 'is-evening');
    evening.alt = `${room.name}, ${unit.name}`;
    const layers = [evening];
    if (room.photoMorning) {
      const morning = photoLayer(room.photoMorning, 'is-morning');
      morning.style.opacity = light === 'morning' ? 1 : 0;
      layers.push(morning);
    }
    photos.append(...layers);
    if (animate && old.length) {
      gsap.fromTo(layers, { opacity: 0 }, {
        opacity: (i) => (i === 0 ? 1 : light === 'morning' ? 1 : 0),
        duration: reducedMotion ? 0.2 : 0.6,
        ease: 'power2.out',
        onComplete: () => old.forEach((img) => img.remove()),
      });
    } else {
      old.forEach((img) => img.remove());
    }
  }

  const currentPhoto = () => (light === 'morning' && room.photoMorning ? room.photoMorning : room.photo);

  function renderRoom(animate) {
    closeCard();
    renderPhotos(animate);
    gl?.show(pick(currentPhoto()), { effect: animate ? 'dissolve' : 'none', duration: 1.1 });
    $('.xroom__title').textContent = room.name;
    $('.xroom__meta').textContent = [room.area ? `${room.area} m²` : 'Private roof terrace', unit.name].join('\n');

    spotButtons = room.hotspots.map((spot) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'xroom__spot';
      el.setAttribute('aria-expanded', 'false');
      el.setAttribute('aria-label', spot.title);
      el.addEventListener('click', () => openCard(el, spot));
      return { el, spot };
    });
    spotsLayer.replaceChildren(...spotButtons.map((b) => b.el));
    placeSpots();

    list.innerHTML = room.hotspots.map((s) => `<li><strong>${s.title}</strong><span>${s.text}</span></li>`).join('');
    thumbs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.room === room.id)));
    lightGroup.hidden = !room.photoMorning;
  }

  function renderUnit() {
    thumbs.innerHTML = unit.rooms
      .map((r) => `<li><button type="button" data-room="${r.id}" aria-label="${r.name}"><img src="${r.thumb}" alt="" /><span>${r.name}</span></button></li>`)
      .join('');
  }

  thumbs.addEventListener('click', (e) => {
    const button = e.target.closest('[data-room]');
    if (button) go({ room: button.dataset.room });
  });
  $('.xroom__arrow--prev').addEventListener('click', () => step(-1));
  $('.xroom__arrow--next').addEventListener('click', () => step(1));
  card.querySelector('button').addEventListener('click', closeCard);

  lightGroup.addEventListener('click', (e) => {
    const button = e.target.closest('[data-light]');
    if (!button || button.dataset.light === light) return;
    light = button.dataset.light;
    lightGroup.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    gsap.to(photos.querySelectorAll('.is-morning'), { opacity: light === 'morning' ? 1 : 0, duration: reducedMotion ? 0.2 : 1.2, ease: 'power2.inOut' });
    gl?.show(pick(currentPhoto()), { effect: 'sweep', duration: 1.8 });
  });

  layer.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, [role="tablist"]')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  let startX = null;
  frame.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') startX = e.clientX;
  });
  frame.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > SWIPE) step(dx < 0 ? 1 : -1);
  });

  if (!reducedMotion) {
    const toX = gsap.quickTo(media, 'xPercent', { duration: 1.2, ease: 'power3.out' });
    const toY = gsap.quickTo(media, 'yPercent', { duration: 1.2, ease: 'power3.out' });
    frame.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const box = frame.getBoundingClientRect();
      toX(-((e.clientX - box.left) / box.width - 0.5) * PARALLAX);
      toY(-((e.clientY - box.top) / box.height - 0.5) * PARALLAX);
    });
  }

  new ResizeObserver(placeSpots).observe(media);

  return {
    layer,
    render(state, prev) {
      bar.set(state);
      const nextUnit = unitById[state.unit];
      const unitChanged = nextUnit !== unit;
      unit = nextUnit;
      if (unitChanged) renderUnit();
      const nextRoom = unit.rooms.find((r) => r.id === state.room);
      if (nextRoom !== room || unitChanged) {
        const animate = Boolean(room) && prev.room !== null && !unitChanged;
        room = nextRoom;
        renderRoom(animate);
      }
    },
    // Opens from the room outline's screen rect (unit level) into the full frame.
    enter(rect, duration, ease) {
      if (!rect || reducedMotion) return false;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const inset = `inset(${rect.top}px ${w - rect.right}px ${h - rect.bottom}px ${rect.left}px)`;
      gsap.fromTo(frame, { clipPath: inset }, { clipPath: 'inset(0px 0px 0px 0px)', duration, ease, clearProps: 'clipPath' });
      gsap.fromTo(body.querySelectorAll('.xroom__caption, .xroom__dock'), { opacity: 0 }, { opacity: 1, duration: duration * 0.5, delay: duration * 0.6 });
      return true;
    },
    escape: closeCard,
  };
}
