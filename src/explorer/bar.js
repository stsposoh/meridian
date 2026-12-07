import { createMinimap } from './minimap.js';

// Top bar shared by Explorer layers: back link, mini-map, Book a viewing.
export function createBar(layer, { backLabel, onBack }) {
  const bar = document.createElement('div');
  bar.className = 'xbar';
  bar.innerHTML = `
    <button class="xbar__back" type="button" data-focus-start>← ${backLabel}</button>
    <div class="xbar__end">
      <button class="button button--sun" type="button" data-book>Book a viewing</button>
    </div>`;
  const minimap = createMinimap();
  bar.querySelector('.xbar__end').prepend(minimap.el);
  bar.querySelector('.xbar__back').addEventListener('click', onBack);
  layer.prepend(bar);

  return {
    set(state) {
      minimap.set(state.floor);
      bar.querySelector('[data-book]').dataset.unit = state.unit ?? '';
    },
  };
}
