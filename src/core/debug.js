import { toSource } from './cover.js';

export const isDebug = new URLSearchParams(window.location.search).has('debug');

const scenes = new Set();
let panel = null;

function ensurePanel() {
  if (panel) return panel;
  panel = document.createElement('div');
  panel.className = 'debug-panel';
  document.body.append(panel);

  window.addEventListener('click', (e) => {
    scenes.forEach((scene) => {
      const box = scene.canvas.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) return;
      const p = toSource(scene.rect, e.clientX - box.left, e.clientY - box.top);
      const out = { scene: scene.id, f: scene.frame, x: +p.x.toFixed(1), y: +p.y.toFixed(1) };
      console.log('[debug]', JSON.stringify(out));
      panel.dataset.click = `click ${out.x}%, ${out.y}%`;
      render(scene);
    });
  });
  return panel;
}

function render(scene) {
  panel.textContent = `${scene.id} · frame ${scene.frame + 1}/${scene.count}${panel.dataset.click ? ` · ${panel.dataset.click}` : ''}`;
}

// Scenes call this after each draw; panel shows the last one drawn.
export function trackScene(scene) {
  if (!isDebug) return;
  scenes.add(scene);
  ensurePanel();
  render(scene);
}
