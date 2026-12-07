import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Texture, Vector2, WebGLRenderer } from 'three';
import { gsap, reducedMotion } from '../core/scroll.js';

const MAX_DPR = 1.5;

function probe() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

export const webglEnabled = !reducedMotion && !new URLSearchParams(location.search).has('nogl') && probe();

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export function texture(image) {
  const t = new Texture(image);
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

// One full-screen quad with a custom fragment shader drawn into `canvas`.
// Sizes itself to the canvas' CSS box; `uResolution` is in CSS px, `uTime` in seconds while running.
export function createShaderLayer(canvas, { fragmentShader, uniforms = {}, transparent = false }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: transparent, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent,
    uniforms: { uResolution: { value: new Vector2(1, 1) }, uTime: { value: 0 }, ...uniforms },
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  scene.add(new Mesh(new PlaneGeometry(2, 2), material));

  let running = false;
  let dirty = true;
  const u = material.uniforms;

  const render = () => {
    renderer.render(scene, camera);
    dirty = false;
  };

  const tick = (time) => {
    u.uTime.value = time;
    layer.onFrame?.(time);
    if (running || dirty) render();
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    u.uResolution.value.set(w, h);
    layer.onResize?.(w, h);
    dirty = true;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  gsap.ticker.add(tick);

  const layer = {
    uniforms: u,
    canvas,
    onFrame: null,
    onResize: null,
    // Continuous redraw (animated uniforms); otherwise only redraws after invalidate().
    start() {
      running = true;
    },
    stop() {
      running = false;
    },
    invalidate() {
      dirty = true;
    },
    dispose() {
      gsap.ticker.remove(tick);
      observer.disconnect();
      Object.values(u).forEach(({ value }) => value?.isTexture && value.dispose());
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
  return layer;
}
