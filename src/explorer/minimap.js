const FLOORS = 26;
const W = 28;
const FLOOR_H = 3;
const H = FLOORS * FLOOR_H + 6;

// Tower silhouette with one line per floor; the current floor is marked.
export function createMinimap() {
  const el = document.createElement('div');
  el.className = 'minimap';

  const lines = Array.from({ length: FLOORS }, (_, i) => {
    const floor = i + 1;
    const y = H - 4 - i * FLOOR_H;
    const inset = floor > 24 ? 4 : floor <= 2 ? 0 : 2;
    return `<line data-floor="${floor}" x1="${inset}" x2="${W - inset}" y1="${y}" y2="${y}" />`;
  }).join('');

  el.innerHTML = `
    <svg class="minimap__svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${lines}</svg>
    <span class="minimap__label"></span>`;

  const label = el.querySelector('.minimap__label');
  const svgLines = [...el.querySelectorAll('line')];

  return {
    el,
    set(floor) {
      svgLines.forEach((line) => line.classList.toggle('is-here', Number(line.dataset.floor) === floor));
      label.textContent = floor ? `Floor ${floor}` : '';
    },
  };
}
