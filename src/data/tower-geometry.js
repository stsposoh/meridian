const base = import.meta.env.BASE_URL;

export const towerPhoto = {
  src: `${base}assets/explorer/tower/tower-evening.webp`,
  srcSm: `${base}assets/explorer/tower/tower-evening-sm.webp`,
  width: 2560,
  height: 1429,
};

// Measured on tower-evening.webp (near-frontal), in % of the photo. Slabs are evenly spaced, so floors 3–25
// are generated from the podium top and the underside of the roof cap.
const FACADE = { left: 35.16, right: 64.9 };
const PODIUM = { left: 34.84, right: 65.53, top: 88.8, ground: 98.1 };
const ROOF = { left: 35.9, right: 64.16, top: 6.09, bottom: 13.51 };
const TYPICAL = 23;

const rect = (left, right, top, bottom) => [
  [left, top],
  [right, top],
  [right, bottom],
  [left, bottom],
];

export function floorPolygons() {
  const step = (PODIUM.top - ROOF.bottom) / TYPICAL;
  const podiumMid = (PODIUM.top + PODIUM.ground) / 2;
  const polygons = {
    1: rect(PODIUM.left, PODIUM.right, podiumMid, PODIUM.ground),
    2: rect(PODIUM.left, PODIUM.right, PODIUM.top, podiumMid),
    26: rect(ROOF.left, ROOF.right, ROOF.top, ROOF.bottom),
  };
  for (let i = 0; i < TYPICAL; i += 1) {
    const bottom = PODIUM.top - i * step;
    polygons[i + 3] = rect(FACADE.left, FACADE.right, bottom - step, bottom);
  }
  return polygons;
}

// Amenity hotspots on the tower photo, in %.
export const towerHotspots = [
  { id: 'lobby', label: 'Lobby', x: 50, y: 95 },
  { id: 'restaurant', label: 'Restaurant', x: 39, y: 91 },
  { id: 'resort-pool', label: 'Resort pool', x: 76, y: 96 },
];
