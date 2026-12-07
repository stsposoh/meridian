import { Vector2 } from 'three';
import { ScrollTrigger } from '../core/scroll.js';
import { loadImage } from '../core/loader.js';
import { stillWeights } from '../core/still-scene.js';
import { createShaderLayer, texture } from './gl.js';
import { cover, noise } from './glsl.js';

const smallQuery = window.matchMedia('(max-width: 767px)');

const fragmentShader = /* glsl */ `
  uniform sampler2D uDay;
  uniform sampler2D uDusk;
  uniform sampler2D uBlue;
  uniform sampler2D uNight;
  uniform vec2 uResolution;
  uniform vec2 uImage;
  uniform vec2 uFocal;
  uniform float uDuskW;
  uniform float uBlueW;
  uniform float uNightT;
  uniform float uTime;
  varying vec2 vUv;
  ${noise}
  ${cover}

  void main() {
    // object-fit: cover with the focal point (from the top-left) kept in view.
    vec2 frac = uResolution / (uImage * max(uResolution.x / uImage.x, uResolution.y / uImage.y));
    vec2 center = clamp(vec2(uFocal.x, 1.0 - uFocal.y), frac * 0.5, 1.0 - frac * 0.5);
    vec2 uv = (vUv - 0.5) * frac + center;

    vec3 day = texture2D(uDay, uv).rgb;
    vec3 dusk = texture2D(uDusk, uv).rgb;
    vec3 blue = texture2D(uBlue, uv).rgb;
    vec3 night = texture2D(uNight, uv).rgb;

    vec3 col = mix(mix(day, dusk, uDuskW), blue, uBlueW);

    // Everything that is lit at night but not at blue hour: windows, lamps, palms, the skyline.
    float lights = smoothstep(0.05, 0.22, luma(night) - luma(blue));

    // Sky darkens from the top down.
    float dark = clamp(uNightT * 1.7 - (1.0 - uv.y) * 0.7, 0.0, 1.0);
    vec3 base = mix(col, night, dark * (1.0 - lights));

    // Lights switch on window by window, roughly floor by floor from the ground up.
    vec2 cell = floor(uv * vec2(140.0, 90.0));
    float r = hash(cell);
    float threshold = uv.y * 0.62 + r * 0.3 + 0.04;
    float level = uNightT * 1.05;
    float on = smoothstep(threshold - 0.015, threshold + 0.015, level);
    // A brief warm overshoot as each light comes on.
    float flash = exp(-abs(level - threshold - 0.02) * 60.0) * step(threshold, level);

    base = mix(base, night, lights * on);
    base += night * lights * flash * 0.9;

    gl_FragColor = vec4(base, 1.0);
  }
`;

// Day → night as one shader: the sky darkens and the windows light up one by one instead of a crossfade.
export function attachNight(section, data) {
  let layer = null;
  let failed = false;

  const create = (stack) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'stills__gl';
    canvas.setAttribute('aria-hidden', 'true');
    stack.append(canvas);
    const size = smallQuery.matches ? 'sm' : 'lg';
    const focal = data.focal[smallQuery.matches ? 'sm' : 'lg'];
    layer = createShaderLayer(canvas, {
      fragmentShader,
      uniforms: {
        uDay: { value: null },
        uDusk: { value: null },
        uBlue: { value: null },
        uNight: { value: null },
        uImage: { value: new Vector2(16, 9) },
        uFocal: { value: new Vector2(focal[0], focal[1]) },
        uDuskW: { value: 0 },
        uBlueW: { value: 0 },
        uNightT: { value: 0 },
      },
    });
    if (!layer) {
      canvas.remove();
      failed = true;
      return;
    }
    const names = ['uDay', 'uDusk', 'uBlue', 'uNight'];
    Promise.all(data.stills.map((src, i) => loadImage(src(size), 20 + i))).then((images) => {
      images.forEach((img, i) => {
        layer.uniforms[names[i]].value = texture(img);
      });
      layer.uniforms.uImage.value.set(images[0].naturalWidth, images[0].naturalHeight);
      section.classList.add('is-gl');
      layer.invalidate();
    }, () => {});

    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? layer.start() : layer.stop()),
    });
  };

  return {
    update(progress) {
      if (failed) return;
      if (!layer) {
        const stack = section.querySelector('.stills');
        if (!stack) return;
        create(stack);
        if (!layer) return;
      }
      const { weights } = stillWeights(progress, data.stills.length, data.span);
      const u = layer.uniforms;
      u.uDuskW.value = weights[1];
      u.uBlueW.value = weights[2];
      u.uNightT.value = weights[3];
      layer.invalidate();
    },
  };
}
