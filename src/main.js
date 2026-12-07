import './styles/main.scss';
import { initScroll, reducedMotion } from './core/scroll.js';
import { pinFrameScene } from './core/pinned-scene.js';
import { pinStillScene } from './core/still-scene.js';
import { scenes } from './data/scenes.js';
import { initHeader } from './sections/header.js';
import { playIntro, isDeepLink } from './sections/intro.js';
import { initHero, heroEnter } from './sections/hero.js';
import { initLocation } from './sections/location.js';
import { initRising } from './sections/rising.js';
import { initLobby } from './sections/lobby.js';
import { initFinal } from './sections/final.js';
import { initExplorer } from './explorer/explorer.js';
import { initAmenities } from './sections/amenities.js';
import { initBooking } from './sections/booking.js';
import { webglEnabled } from './webgl/gl.js';
import { attachWater } from './webgl/water.js';
import { attachNight } from './webgl/night.js';
import { attachArchCards } from './webgl/arches.js';
import { initReveals } from './motion/reveal.js';
import { initCursor } from './motion/cursor.js';
import { initArches } from './motion/arches.js';
import { initMarquee } from './motion/marquee.js';

const sceneBlocks = {
  hero: initHero,
  location: initLocation,
  rising: initRising,
  lobby: initLobby,
  final: initFinal,
};

const sceneEffects = webglEnabled ? { hero: attachWater, location: attachWater, final: attachNight } : {};

const both = (a, b) => (a && b ? (...args) => (a(...args), b(...args)) : a ?? b);

initScroll();

if (!reducedMotion) {
  document.querySelectorAll('[data-scene], [data-stills]').forEach((section, index) => {
    const data = scenes[section.dataset.scene ?? section.dataset.stills];
    const block = sceneBlocks[section.dataset.block]?.(section, data) ?? {};
    const fx = sceneEffects[section.dataset.block]?.(section, data) ?? {};
    const pin = Number(section.dataset.pin);
    const onUpdate = both(block.update, fx.update);

    if (section.dataset.stills) {
      pinStillScene(section, data, { pin, onUpdate });
    } else {
      pinFrameScene(section, data, { pin, priority: index * 10, onUpdate, onDraw: both(block.draw, fx.draw) });
    }
  });
}

initHeader();
initReveals();
initCursor();
initArches();
initMarquee();
initExplorer();
initAmenities();
initBooking();
attachArchCards(document.querySelector('#everyday'));
const hero = scenes['tower-arrive'];
const heroSize = window.matchMedia('(max-width: 767px)').matches ? 'sm' : 'lg';
const introAssets = Array.from({ length: Math.ceil(hero.count / 8) }, (_, i) => hero.src(i * 8, heroSize));
playIntro({ skip: reducedMotion || isDeepLink(), assets: introAssets, onOpen: heroEnter });
