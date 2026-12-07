const base = import.meta.env.BASE_URL;
const k = (f, x, y) => ({ f, x, y });
const pad = (i) => String(i + 1).padStart(4, '0');

const frames = (id) => (i, size) => `${base}assets/scenes/${id}/${size}/${pad(i)}.webp`;
const still = (id, name) => (size) => `${base}assets/scenes/${id}/${name}${size === 'sm' ? '-sm' : ''}.webp`;

// focal: [x, y] in 0..1 of the source frame, kept centered when the viewport crops. Authored per scene in Phase 2.
export const scenes = {
  'tower-arrive': {
    count: 95,
    src: frames('tower-arrive'),
    trim: 0.006,
    focal: { lg: [0.5, 0.5], sm: [0.51, 0.5] },
  },
  drone: {
    count: 95,
    src: frames('drone'),
    trim: 0.006,
    focal: { lg: [0.5, 0.5], sm: [0.5, 0.5] },
    // keys: frame index (0-based) + position in % of the source frame; a point is shown only within its key range
    hotspots: [
      { id: 'marina', label: 'Marina', minutes: 5, keys: [k(2, 51, 75), k(14, 62, 78), k(29, 70, 85), k(44, 81, 87), k(59, 85, 88), k(66, 88, 91)] },
      { id: 'beach', label: 'Beach', minutes: 2, keys: [k(8, 61, 56), k(22, 66, 62), k(37, 70, 64), k(52, 74, 66), k(66, 80, 68), k(80, 80, 74), k(94, 82, 77)] },
      { id: 'golf', label: 'Golf club', minutes: 8, keys: [k(16, 28, 56), k(29, 30, 57), k(59, 32, 62), k(74, 35, 68), k(94, 35, 70)] },
      { id: 'business', label: 'Business district', minutes: 12, keys: [k(24, 40, 25), k(59, 50, 27), k(94, 58, 28)] },
      { id: 'airport', label: 'Airport', minutes: 25, offscreen: true, keys: [k(32, 90, 27), k(94, 90, 28)] },
    ],
  },
  lobby: {
    count: 111,
    src: frames('lobby'),
    trim: 0.006,
    focal: { lg: [0.5, 0.5], sm: [0.5, 0.5] },
  },
  construction: {
    mode: 'wipe',
    stills: ['stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5', 'stage-6'].map((n) => still('construction', n)),
    focal: { lg: [0.5, 0.5], sm: [0.49, 0.5] },
  },
  'day-night': {
    mode: 'fade',
    span: 0.7,
    stills: ['day', 'dusk', 'blue-hour', 'night'].map((n) => still('day-night', n)),
    focal: { lg: [0.5, 0.5], sm: [0.49, 0.5] },
  },
};
