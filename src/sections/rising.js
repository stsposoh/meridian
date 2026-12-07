const FACT_AT = [0.33, 0.66, 0.97];

export function initRising(section) {
  const facts = [...section.querySelectorAll('.rising__facts li')];
  const fill = section.querySelector('.rising__fill');
  section.classList.add('is-scrubbed');
  let active = -2;

  const update = (progress) => {
    const index = FACT_AT.findLastIndex((at) => progress >= at);
    if (index !== active) {
      facts.forEach((li, i) => li.classList.toggle('is-active', i === index));
      active = index;
    }
    fill.style.transform = `scaleX(${progress})`;
  };

  update(0);
  return { update };
}
