import { ScrollTrigger } from './scroll.js';
import { createFrameScene } from './frame-scene.js';

export function pinStage(section, { pin = 200, onUpdate } = {}) {
  return ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: `+=${pin}%`,
    pin: section.querySelector('.scene__stage'),
    scrub: true,
    onUpdate: (self) => onUpdate?.(self.progress),
  });
}

// Pins a section for `pin` vh and scrubs its frame scene; frames load when within one screen and are released when far.
export function pinFrameScene(section, data, { pin = 200, priority = 0, onUpdate, onDraw } = {}) {
  const canvas = section.querySelector('.scene__canvas');
  const scene = createFrameScene({
    id: section.dataset.scene,
    canvas,
    count: data.count,
    src: data.src,
    focal: data.focal,
    trim: data.trim,
    priority,
    onDraw: (scene) => {
      section.classList.add('is-live');
      onDraw?.(scene);
    },
  });

  const trigger = pinStage(section, {
    pin,
    onUpdate: (progress) => {
      scene.setProgress(progress);
      onUpdate?.(progress, scene);
    },
  });

  ScrollTrigger.create({
    trigger: section,
    start: 'top bottom+=100%',
    end: 'bottom top-=100%',
    onToggle: (self) => {
      if (self.isActive) scene.load();
      else {
        scene.release();
        section.classList.remove('is-live');
      }
    },
  });

  return { scene, trigger };
}
