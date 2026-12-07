import { Vector2, Vector4 } from 'three';
import { ScrollTrigger } from '../core/scroll.js';
import { createShaderLayer, texture } from './gl.js';
import { cover, noise } from './glsl.js';

const fragmentShader = /* glsl */ `
  uniform sampler2D uFrame;
  uniform vec2 uResolution;
  uniform vec4 uRect;
  uniform vec2 uCrop;
  uniform float uTime;
  varying vec2 vUv;
  ${noise}
  ${cover}

  vec2 frameUv(vec2 p) {
    return vec2(p.x, 1.0 - (uCrop.x + p.y * uCrop.y));
  }

  // Turquoise water: green and blue both well above red. Sky, sand and lawns fall out.
  float waterMask(vec3 c) {
    return smoothstep(0.07, 0.2, min(c.g, c.b) - c.r) * smoothstep(0.2, 0.35, c.b);
  }

  void main() {
    vec2 fragPx = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
    vec2 p = (fragPx - uRect.xy) / uRect.zw;
    vec3 base = texture2D(uFrame, frameUv(p)).rgb;
    float water = waterMask(base);

    // Ripples get finer toward the horizon (top of the frame).
    float depth = mix(0.35, 1.0, clamp(p.y, 0.0, 1.0));
    vec2 q = p * vec2(18.0, 70.0) / depth;
    float t = uTime;
    vec2 offset = vec2(snoise(q + vec2(t * 0.35, t * 0.9)), snoise(q * 1.3 - vec2(t * 0.25, t * 0.7)));
    vec3 col = texture2D(uFrame, frameUv(p + offset * 0.0022 * depth * water)).rgb;

    // Glints: sparse horizontal streaks travelling across the swell, concentrated where the water is already lit.
    vec2 g = p * vec2(70.0, 520.0) / depth;
    float n = snoise(g + vec2(t * 0.4, t * 1.6)) * 0.65 + snoise(g * vec2(1.9, 0.55) - vec2(t * 0.7, t * 0.5)) * 0.45;
    float glint = smoothstep(0.78, 1.0, n);
    float lit = smoothstep(0.45, 0.85, luma(col));
    col += vec3(1.0, 0.96, 0.86) * glint * water * (0.08 + lit * 1.1);

    // Slow swell of light across the sea.
    col *= 1.0 + water * 0.06 * fbm(p * vec2(3.0, 9.0) + vec2(t * 0.05, t * 0.12));

    gl_FragColor = vec4(col, 1.0);
  }
`;

// WebGL copy of a frame scene's canvas with animated water. The 2D canvas stays underneath as the fallback.
export function attachWater(section) {
  let layer = null;
  let current = null;
  let failed = false;

  const create = () => {
    const canvas = document.createElement('canvas');
    canvas.className = 'scene__gl';
    canvas.setAttribute('aria-hidden', 'true');
    section.querySelector('.scene__canvas').after(canvas);
    layer = createShaderLayer(canvas, {
      fragmentShader,
      uniforms: {
        uFrame: { value: null },
        uRect: { value: new Vector4(0, 0, 1, 1) },
        uCrop: { value: new Vector2(0, 1) },
      },
    });
    if (!layer) {
      canvas.remove();
      failed = true;
      return;
    }
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? layer.start() : layer.stop()),
    });
  };

  return {
    draw(scene) {
      if (failed || !scene.image) return;
      if (!layer) create();
      if (!layer) return;
      const u = layer.uniforms;
      if (scene.image !== current) {
        const prev = u.uFrame.value;
        if (prev && prev.image.naturalWidth === scene.image.naturalWidth) {
          prev.image = scene.image;
          prev.needsUpdate = true;
        } else {
          prev?.dispose();
          u.uFrame.value = texture(scene.image);
        }
        current = scene.image;
      }
      u.uRect.value.set(scene.rect.x, scene.rect.y, scene.rect.w, scene.rect.h);
      u.uCrop.value.set(scene.crop[0], scene.crop[1]);
      layer.invalidate();
      section.classList.add('is-gl');
    },
  };
}
