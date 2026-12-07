import { placeHotspots } from '../core/hotspots.js';

export function initLocation(section, data) {
  const layer = section.querySelector('.location__markers');

  const items = data.hotspots.map((point) => {
    const el = document.createElement('div');
    el.className = `location__marker is-off${point.offscreen ? ' location__marker--edge' : ''}`;
    el.innerHTML = `<span class="location__dot"></span><span class="location__label">${point.label}${point.offscreen ? ' →' : ''}<span>${point.minutes} min</span></span>`;
    layer.append(el);
    return { el, keys: point.keys };
  });

  return {
    draw: (scene) => placeHotspots(items, scene.rect, scene.position),
  };
}
