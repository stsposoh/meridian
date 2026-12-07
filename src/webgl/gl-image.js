import { Vector2 } from 'three';
import { gsap } from '../core/scroll.js';
import { loadImage } from '../core/loader.js';
import { createShaderLayer, texture, webglEnabled } from './gl.js';
import { noise } from './glsl.js';

const EFFECTS = { dissolve: 0, sweep: 1 };
// Full-size photos are ~25 MB each on the GPU; keep only the last few.
const CACHE = 3;

const fragmentShader = /* glsl */ `
  uniform sampler2D uFrom;
  uniform sampler2D uTo;
  uniform vec2 uFromSize;
  uniform vec2 uToSize;
  uniform vec2 uResolution;
  uniform vec2 uFocal;
  uniform vec2 uMouse;
  uniform float uHasFrom;
  uniform float uProgress;
  uniform float uEffect;
  uniform float uHover;
  uniform float uTime;
  varying vec2 vUv;
  ${noise}

  vec2 coverUv(vec2 uv, vec2 image) {
    vec2 frac = uResolution / (image * max(uResolution.x / image.x, uResolution.y / image.y));
    vec2 center = clamp(vec2(uFocal.x, 1.0 - uFocal.y), frac * 0.5, 1.0 - frac * 0.5);
    return (uv - 0.5) * frac + center;
  }

  vec4 sampleCover(sampler2D tex, vec2 size, vec2 uv, float zoom, vec2 shift) {
    vec2 c = coverUv((uv - 0.5) / zoom + 0.5, size) + shift;
    // Chromatic split grows with the hover lens.
    vec2 ca = shift * 0.35;
    float r = texture2D(tex, c + ca).r;
    vec4 g = texture2D(tex, c);
    float b = texture2D(tex, c - ca).b;
    return vec4(r, g.g, b, 1.0);
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);

    // Hover lens: bulge toward the cursor with a slow ripple ring.
    vec2 d = (uv - uMouse) * aspect;
    float dist = length(d);
    float lens = exp(-dist * dist * 9.0) * uHover;
    float ring = sin(dist * 38.0 - uTime * 3.2) * exp(-dist * 4.0) * uHover;
    vec2 shift = -d / aspect * (lens * 0.06 + ring * 0.004);

    float p = uProgress;
    float wave = sin(p * 3.14159);

    // Liquid warp: both pictures flow along a noise field while the front passes.
    vec2 flow = vec2(snoise(uv * aspect * 2.2 + 11.0), snoise(uv * aspect * 2.2 - 7.0)) * 0.035 * wave * (uEffect < 0.5 ? 1.0 : 0.25);

    float n = fbm(uv * aspect * 3.4 + 3.7) * 0.5 + 0.5;
    float w = 0.12;
    float s;
    if (uEffect < 0.5) {
      // Dissolve: a noisy front travelling left to right.
      s = mix(n, uv.x, 0.6);
    } else {
      // Light sweep: a soft diagonal front from the window side.
      s = dot(uv, normalize(vec2(1.0, -0.45))) * 0.85 + 0.35 + (n - 0.5) * 0.18;
    }
    float front = p * (1.0 + w * 2.0) - w;
    float m = smoothstep(front + w, front, s);

    vec4 to = sampleCover(uTo, uToSize, uv + flow * (1.0 - m), mix(1.06, 1.0, p), shift);
    vec4 from = uHasFrom > 0.5 ? sampleCover(uFrom, uFromSize, uv - flow * m, mix(1.0, 1.03, p), shift) : vec4(0.0);

    // Thin sunlit seam where the two pictures meet.
    float edge = exp(-pow((s - front - w * 0.5) / (w * 0.18), 2.0)) * step(0.001, p) * step(p, 0.999);

    vec4 col = mix(from, to, m);
    vec3 sun = vec3(1.0, 0.8, 0.48);
    col.rgb = mix(col.rgb, sun * max(col.a, edge), edge * (uEffect < 0.5 ? 0.55 : 0.35));
    col.a = max(col.a, edge * 0.8 * (1.0 - uHasFrom));
    col.rgb += vec3(1.0, 0.95, 0.85) * lens * 0.06;

    // mix() with a blank vec4 already yields premultiplied colour.
    gl_FragColor = col;
  }
`;

// A canvas over an image that switches pictures with shader transitions and reacts to the cursor.
// Returns null without WebGL; callers keep their DOM images as the fallback.
export function createGLImage(container, { focal = [0.5, 0.5], className = '' } = {}) {
  if (!webglEnabled) return null;
  const canvas = document.createElement('canvas');
  canvas.className = `gl-image ${className}`.trim();
  canvas.setAttribute('aria-hidden', 'true');
  container.append(canvas);

  const layer = createShaderLayer(canvas, {
    transparent: true,
    fragmentShader,
    uniforms: {
      uFrom: { value: null },
      uTo: { value: null },
      uFromSize: { value: new Vector2(1, 1) },
      uToSize: { value: new Vector2(1, 1) },
      uFocal: { value: new Vector2(focal[0], focal[1]) },
      uMouse: { value: new Vector2(0.5, 0.5) },
      uHasFrom: { value: 0 },
      uProgress: { value: 1 },
      uEffect: { value: 0 },
      uHover: { value: 0 },
    },
  });
  if (!layer) {
    canvas.remove();
    return null;
  }

  const u = layer.uniforms;
  const cache = new Map();
  let token = 0;
  let tween = null;
  let busy = 0;

  const textureFor = (img) => {
    if (cache.has(img)) {
      const t = cache.get(img);
      cache.delete(img);
      cache.set(img, t);
      return t;
    }
    const t = texture(img);
    cache.set(img, t);
    for (const [key, old] of cache) {
      if (cache.size <= CACHE) break;
      if (old === u.uTo.value || old === u.uFrom.value || old === t) continue;
      old.dispose();
      cache.delete(key);
    }
    return t;
  };

  const hold = () => {
    busy += 1;
    layer.start();
  };
  const release = () => {
    busy = Math.max(0, busy - 1);
    if (!busy) layer.stop();
    layer.invalidate();
  };

  const api = {
    canvas,
    current: null,
    async show(src, { effect = 'dissolve', duration = 1.2, ease = 'power2.inOut', fromBlank = false } = {}) {
      const id = ++token;
      const img = await loadImage(src, 100).catch(() => null);
      if (!img || id !== token) return;
      api.current = src;
      tween?.progress(1);
      const next = textureFor(img);
      const hasFrom = Boolean(u.uTo.value) && !fromBlank;
      u.uFrom.value = hasFrom ? u.uTo.value : null;
      u.uFromSize.value.copy(u.uToSize.value);
      u.uHasFrom.value = hasFrom ? 1 : 0;
      u.uTo.value = next;
      u.uToSize.value.set(img.naturalWidth, img.naturalHeight);
      u.uEffect.value = EFFECTS[effect] ?? 0;
      canvas.parentElement?.classList.add('has-gl');
      if (effect === 'none' || !duration) {
        u.uProgress.value = 1;
        layer.invalidate();
        return;
      }
      u.uProgress.value = 0;
      hold();
      tween = gsap.to(u.uProgress, { value: 1, duration, ease, onComplete: release, onInterrupt: release });
    },
    // Cursor in uv space (0–1, y up), hover strength 0–1.
    pointer(x, y) {
      u.uMouse.value.set(x, 1 - y);
    },
    hover(on) {
      hold();
      gsap.to(u.uHover, { value: on ? 1 : 0, duration: on ? 0.6 : 0.9, ease: 'power2.out', overwrite: true, onComplete: release, onInterrupt: release });
    },
    setFocal(x, y) {
      u.uFocal.value.set(x, y);
      layer.invalidate();
    },
    dispose() {
      tween?.kill();
      cache.forEach((t) => t.dispose());
      u.uFrom.value = null;
      u.uTo.value = null;
      layer.dispose();
      canvas.remove();
    },
  };
  return api;
}
