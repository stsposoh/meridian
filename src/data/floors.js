const STATUSES = ['available', 'available', 'available', 'available', 'available', 'reserved', 'reserved', 'sold', 'sold', 'sold'];

// Mock availability: same result on every load.
const statusFor = (floor, index) => STATUSES[(floor * 7 + index * 3) % STATUSES.length];

function layout(floor) {
  if (floor <= 2) return null;
  if (floor <= 12) return ['1br', '1br', '2br', '2br'];
  if (floor <= 24) return ['3br', '2br', '3br'];
  return ['penthouse'];
}

export const floors = Array.from({ length: 26 }, (_, i) => {
  const floor = i + 1;
  const types = layout(floor);
  if (!types) return { floor, podium: true, units: [] };
  if (floor === 26) return { floor, units: [], partOf: 25 };
  const units = types.map((type, index) => ({
    type,
    status: type === 'penthouse' ? 'available' : statusFor(floor, index),
  }));
  return { floor, units };
});

export const availableOnFloor = (floor, type) =>
  floors[floor - 1].units.filter((u) => u.status === 'available' && (!type || u.type === type)).length;
