import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';
import { gsap, ScrollTrigger, scrollVelocity } from '../core/scroll.js';
import { loadImage } from '../core/loader.js';
import { texture, webglEnabled } from './gl.js';
import { noise } from './glsl.js';

const MAX_DPR = 1.5;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

const vertexShader = /* glsl */ `
  uniform float uVelocity;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    // Scroll speed bends the card like a sheet pulled through the page.
    p.y += sin(uv.x * 3.14159) * uVelocity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uImage;
  uniform vec2 uSize;
  uniform vec2 uMouse;
  uniform float uReveal;
  uniform float uHover;
  uniform float uShift;
  uniform float uTime;
  varying vec2 vUv;
  ${noise}

  vec2 cover(vec2 uv, float zoom) {
    vec2 frac = uSize / (uImage * max(uSize.x / uImage.x, uSize.y / uImage.y));
    return ((uv - 0.5) / zoom) * frac + 0.5;
  }

  void main() {
    vec2 px = vUv * uSize;

    // Arch: a semicircular top whose radius is half the width.
    float r = uSize.x * 0.5;
    float arch = 1.0;
    if (px.y > uSize.y - r) arch = 1.0 - smoothstep(r - 1.0, r + 0.5, distance(px, vec2(r, uSize.y - r)));

    // Reveal rises from the bottom on a soft noisy front, the picture settling from a zoom.
    float front = uReveal * 1.35 - 0.2;
    float wave = snoise(vec2(vUv.x * 3.0, uTime * 0.4)) * 0.06;
    float shown = smoothstep(front + 0.12, front - 0.02, vUv.y + wave);

    vec2 aspect = vec2(uSize.x / uSize.y, 1.0);
    vec2 d = (vUv - uMouse) * aspect;
    float lens = exp(-dot(d, d) * 9.0) * uHover;
    float ring = sin(length(d) * 38.0 - uTime * 3.2) * exp(-length(d) * 4.0) * uHover;
    vec2 uv = vUv - d / aspect * (lens * 0.07 + ring * 0.004);

    vec2 c = cover(uv, mix(1.25, 1.0, uReveal) + lens * 0.03);
    vec2 split = vec2(0.0, uShift) + d / aspect * lens * 0.012;
    vec3 col = vec3(texture2D(uTex, c + split).r, texture2D(uTex, c).g, texture2D(uTex, c - split).b);
    col += vec3(1.0, 0.95, 0.85) * lens * 0.05;

    float a = arch * shown;
    gl_FragColor = vec4(col * a, a);
  }
`;

// The Everyday arches drawn in one WebGL canvas laid over the section.
export function attachArchCards(section) {
  if (!webglEnabled || !section) return;
  const frames = [...section.querySelectorAll('.everyday__arch')];
  if (!frames.length) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'arches-gl';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true });
  } catch {
    return;
  }
  section.append(canvas);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));

  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, -1, -10, 10);
  const geometry = new PlaneGeometry(1, 1, 24, 24);

  const items = frames.map((frame, i) => {
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: {
        uTex: { value: null },
        uImage: { value: new Vector2(1, 1) },
        uSize: { value: new Vector2(1, 1) },
        uMouse: { value: new Vector2(0.5, 0.5) },
        uReveal: { value: 0 },
        uHover: { value: 0 },
        uShift: { value: 0 },
        uVelocity: { value: 0 },
        uTime: { value: 0 },
      },
    });
    const mesh = new Mesh(geometry, material);
    mesh.visible = false;
    scene.add(mesh);
    const img = frame.querySelector('img');
    loadImage(img.currentSrc || img.src, -1).then((image) => {
      material.uniforms.uTex.value = texture(image);
      material.uniforms.uImage.value.set(image.naturalWidth, image.naturalHeight);
      mesh.visible = true;
      frame.classList.add('is-gl');
    }, () => {});
    return { frame, mesh, u: material.uniforms };
  });

  items.forEach((item, i) => {
    ScrollTrigger.create({
      trigger: item.frame,
      start: 'top 92%',
      once: true,
      onEnter: () => gsap.to(item.u.uReveal, { value: 1, duration: 1.8, ease: 'power3.out', delay: i * 0.12 }),
    });
  });

  if (finePointer.matches) {
    items.forEach(({ frame, u }) => {
      frame.addEventListener('pointerenter', () => gsap.to(u.uHover, { value: 1, duration: 0.6, ease: 'power2.out', overwrite: true }));
      frame.addEventListener('pointerleave', () => gsap.to(u.uHover, { value: 0, duration: 0.9, ease: 'power2.out', overwrite: true }));
      frame.addEventListener('pointermove', (e) => {
        const box = frame.getBoundingClientRect();
        u.uMouse.value.set((e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height);
      });
    });
  }

  let visible = false;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(section);

  let width = 0;
  let height = 0;
  let velocity = 0;

  gsap.ticker.add((time) => {
    if (!visible) return;
    const host = section.getBoundingClientRect();
    if (host.width !== width || host.height !== height) {
      width = host.width;
      height = host.height;
      renderer.setSize(width, height, false);
      camera.right = width;
      camera.bottom = -height;
      camera.updateProjectionMatrix();
    }
    velocity += (Math.max(-40, Math.min(40, scrollVelocity())) - velocity) * 0.12;

    items.forEach(({ frame, mesh, u }) => {
      const box = frame.getBoundingClientRect();
      const x = box.left - host.left;
      const y = box.top - host.top;
      mesh.position.set(x + box.width / 2, -(y + box.height / 2), 0);
      mesh.scale.set(box.width, box.height, 1);
      u.uSize.value.set(box.width, box.height);
      u.uTime.value = time;
      // In local units: a fraction of the card height.
      u.uVelocity.value = -velocity * 0.0022;
      u.uShift.value = velocity * 0.00035;
    });
    renderer.render(scene, camera);
  });
}
