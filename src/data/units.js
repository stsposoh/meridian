const base = `${import.meta.env.BASE_URL}assets/explorer`;

const spot = (x, y, title, text) => ({ x, y, title, text });

const room = (unit, id, name, area, { morning = false, outline = null, hotspots = [] } = {}) => ({
  id,
  name,
  area,
  photo: `${base}/rooms/${unit}/${id}.webp`,
  photoMorning: morning ? `${base}/rooms/${unit}/${id}-morning.webp` : null,
  thumb: `${base}/rooms/${unit}/${id}-thumb.webp`,
  // [[x, y], …] in % of the cutaway image; null when the room is not on the cutaway (roof terrace)
  outline,
  // in % of the room photo (morning variants share the framing)
  hotspots,
});

// Room areas come from scripts/gen-plans.py.
export const units = [
  {
    id: '1br',
    name: '1 BR + Study',
    area: 78,
    floors: [3, 12],
    priceFrom: 420000,
    full: false,
    cutaway: `${base}/units/1br/cutaway`,
    // sampled from the cutaway's own background
    stage: '#cac4bd',
    plans: [`${base}/units/1br/plan.svg`],
    rooms: [],
  },
  {
    id: '2br',
    name: '2 BR',
    area: 112,
    floors: [3, 24],
    priceFrom: 640000,
    full: true,
    cutaway: `${base}/units/2br/cutaway`,
    stage: '#d5d0cb',
    plans: [`${base}/units/2br/plan.svg`],
    rooms: [
      room('2br', 'living', 'Living', 29, {
        outline: [[20, 53], [47, 40], [54, 55], [45, 66], [25, 76]],
        hotspots: [
          spot(30, 10, 'White oak ceiling', 'Pale oak slats over a concealed warm cove light.'),
          spot(58, 70, 'Wool bouclé', 'Low, rounded armchairs in sand bouclé.'),
          spot(42, 92, 'Honed travertine', 'Large-format ivory travertine, matte, in every room.'),
        ],
      }),
      room('2br', 'kitchen', 'Kitchen', 12, {
        outline: [[15, 39], [41, 28], [47, 40], [20, 53]],
        hotspots: [
          spot(55, 76, 'Limestone island', 'A 3.4 m island in honed limestone, seats for three.'),
          spot(91, 42, 'Oak joinery', 'Full-height white oak cabinetry, appliances hidden behind it.'),
          spot(50, 9, 'Cove light', 'Warm concealed light along the ceiling recess.'),
        ],
      }),
      room('2br', 'master-bedroom', 'Master bedroom', 19, {
        outline: [[50, 43], [64, 35], [71, 49], [57, 61]],
        hotspots: [
          spot(84, 50, 'Linen headboard', 'Upholstered wall panel in natural linen, full width.'),
          spot(46, 88, 'Indigo wool rug', 'Hand-knotted wool in deep indigo.'),
          spot(12, 45, 'Floor-to-ceiling glass', '3.2 m glazing onto a 1.8 m sea-facing balcony.'),
        ],
      }),
    ],
  },
  {
    id: '3br',
    name: '3 BR Corner',
    area: 168,
    floors: [13, 24],
    priceFrom: 980000,
    full: false,
    cutaway: `${base}/units/3br/cutaway`,
    stage: '#cdc5be',
    plans: [`${base}/units/3br/plan.svg`],
    rooms: [],
  },
  {
    id: 'penthouse',
    name: 'Penthouse',
    area: 550,
    floors: [25, 26],
    priceFrom: null,
    full: true,
    cutaway: `${base}/units/penthouse/cutaway`,
    stage: '#d1ccc5',
    plans: [`${base}/units/penthouse/penthouse-l1.svg`, `${base}/units/penthouse/penthouse-l2.svg`],
    rooms: [
      room('penthouse', 'great-room', 'Great room', 90, {
        morning: true,
        outline: [[27.5, 47], [57, 47], [57, 69], [27.5, 70]],
        hotspots: [
          spot(84, 36, 'Fluted limestone', 'A feature wall in pale fluted limestone.'),
          spot(75, 69, 'Dining for ten', 'Solid oak table with ten bouclé chairs.'),
          spot(58, 9, 'White oak ceiling', 'Oak slats and a warm cove over the whole room.'),
        ],
      }),
      room('penthouse', 'kitchen', "Chef's kitchen", 45, {
        morning: true,
        outline: [[59.5, 47], [76, 47], [76, 70], [59.5, 70]],
        hotspots: [
          spot(42, 72, 'Quartzite island', 'Honed quartzite, 4 m long, with a flush induction hob.'),
          spot(14, 50, 'Oak pantry wall', 'Floor-to-ceiling oak doors hide a walk-in pantry.'),
          spot(55, 47, 'Column ovens', 'Two ovens and a steam oven set into the joinery.'),
        ],
      }),
      room('penthouse', 'master-suite', 'Master suite', 47, {
        morning: true,
        outline: [[11, 47], [26, 47], [26, 70], [14, 70], [11, 62]],
        hotspots: [
          spot(85, 65, 'Bouclé bed', 'A low bed upholstered in sand bouclé.'),
          spot(40, 50, 'Curved glazing', 'The glass follows the curve of the tower corner.'),
          spot(6, 45, 'Oak pivot door', 'A 3 m white oak door into the dressing room.'),
        ],
      }),
      room('penthouse', 'terrace', 'Terrace with pool', null, {
        morning: true,
        hotspots: [
          spot(45, 63, 'Infinity pool', 'A 20 m private pool, its edge level with the horizon.'),
          spot(48, 17, 'Shade louvres', 'Fixed louvres over the pavilion terrace.'),
          spot(73, 86, 'Teak loungers', 'Oiled teak, set on honed travertine.'),
        ],
      }),
    ],
  },
];

export const unitById = Object.fromEntries(units.map((u) => [u.id, u]));

export const floorViews = [
  { id: 'low', floors: [3, 12], src: `${base}/views/low` },
  { id: 'mid', floors: [13, 24], src: `${base}/views/mid` },
  { id: 'high', floors: [25, 26], src: `${base}/views/high` },
];

export const viewForFloor = (floor) => floorViews.find((v) => floor >= v.floors[0] && floor <= v.floors[1]);
