import { gsap, reducedMotion } from '../core/scroll.js';
import { loadImage } from '../core/loader.js';
import { createGLImage } from '../webgl/gl-image.js';

const photo = (zone, size = '') => `${import.meta.env.BASE_URL}assets/explorer/amenities/${zone}${size}.webp`;

export function initAmenities() {
  const section = document.querySelector('#amenities');
  if (!section) return;
  const view = section.querySelector('.amenities__view');
  const img = view.querySelector('img');
  const name = view.querySelector('.amenities__view-name');
  const text = view.querySelector('.amenities__view-text');
  const controls = section.querySelectorAll('button[data-zone]');
  let current = 'resort-pool';

  img.srcset = `${photo(current, '-sm')} 1280w, ${photo(current)} 2048w`;
  img.sizes = '(max-width: 767px) 100vw, 33vw';

  // The WebGL view is created once the block comes near, and only where the view is shown (not on mobile).
  let gl = null;
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting || !view.offsetParent) return;
    observer.disconnect();
    gl = createGLImage(view, { className: 'amenities__gl' });
    if (!gl) return;
    img.after(gl.canvas);
    gl.show(photo(current), { effect: 'none' });
    view.addEventListener('pointermove', (e) => {
      const box = gl.canvas.getBoundingClientRect();
      gl.pointer((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    });
    view.addEventListener('pointerenter', () => gl.hover(true));
    view.addEventListener('pointerleave', () => gl.hover(false));
  }, { rootMargin: '100% 0px' }).observe(view);

  async function select(zone) {
    if (zone === current) return;
    current = zone;
    controls.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zone === zone)));
    const item = section.querySelector(`.amenities__zone[data-zone="${zone}"]`);
    name.textContent = item.querySelector('.amenities__zone-name').textContent;
    text.textContent = item.querySelector('.amenities__zone-text').textContent;

    const src = photo(zone);
    if (gl) {
      gl.show(src, { effect: 'dissolve', duration: 1.3 });
      img.srcset = `${photo(zone, '-sm')} 1280w, ${src} 2048w`;
      img.alt = name.textContent;
      return;
    }
    await loadImage(src, 100).catch(() => {});
    if (zone !== current) return;
    gsap.to(img, {
      opacity: 0,
      duration: reducedMotion ? 0.1 : 0.3,
      onComplete: () => {
        img.srcset = `${photo(zone, '-sm')} 1280w, ${src} 2048w`;
        img.alt = name.textContent;
        gsap.to(img, { opacity: 1, duration: reducedMotion ? 0.1 : 0.5 });
      },
    });
  }

  controls.forEach((button) => {
    button.addEventListener('click', () => select(button.dataset.zone));
    button.addEventListener('pointerenter', () => loadImage(photo(button.dataset.zone), 50).catch(() => {}), { once: true });
  });
  section.querySelectorAll('.amenities__spot').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zone === current)));
}
