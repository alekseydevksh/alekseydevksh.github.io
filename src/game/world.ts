import type { DistrictId, PlaceId } from '@/content/places';

/** The map. 1 unit is about 1 metre, x grows to the right, z grows towards the camera. */
export interface Rect { x: number; z: number; w: number; d: number }
export interface Point { x: number; z: number }

export interface BuildingData extends Rect {
  id: string;
  h: number;
  wall: string;
  /** The building's own colour, used until one design token replaces them all. */
  trim: string;
  place: PlaceId;
}

export const PLAYER_RADIUS = 0.42;
export const BOUNDS = { minX: -33, maxX: 33, minZ: -37, maxZ: 63 };
export const SPAWN: Point = { x: 12.3, z: 20.6 };
export const ROADS_Z = [-30, 0, 24, 54];
export const ROAD_HALF = 3;
export const WALK_HALF = 5.6;

export const buildings: BuildingData[] = [
  { id: 'team', x: -28, z: -40.4, w: 8.4, d: 8, h: 4.2, wall: '#dcc6d2', trim: '#8d3f6d', place: 'team' },
  { id: 'school', x: -18.6, z: -40.4, w: 7.6, d: 8, h: 4.6, wall: '#e0c9a6', trim: '#b8452f', place: 'school' },
  { id: 'helpdesk', x: -9.8, z: -40.4, w: 7, d: 8, h: 3.8, wall: '#c9cde0', trim: '#5b6bc0', place: 'helpdesk' },
  { id: 'arcade', x: 11.8, z: -40.4, w: 8, d: 8, h: 4.8, wall: '#c3bdd6', trim: '#8f4a86', place: 'arcade' },
  { id: 'underground', x: 22.6, z: -40.4, w: 7, d: 8, h: 3.8, wall: '#a9b6c6', trim: '#27568f', place: 'underground' },
  { id: 'shops', x: -25, z: -10.4, w: 7.8, d: 8, h: 4.4, wall: '#e3bfb4', trim: '#a8437a', place: 'shops' },
  { id: 'bank', x: -12.6, z: -10.4, w: 7.4, d: 8, h: 4, wall: '#dcdcd6', trim: '#3f6f6a', place: 'bank' },
  { id: 'pension', x: 12.6, z: -10.4, w: 7.6, d: 8, h: 4.2, wall: '#ecd9c0', trim: '#d2622c', place: 'pension' },
  { id: 'stores', x: 24.6, z: -10.4, w: 9, d: 8, h: 4, wall: '#c8dcd6', trim: '#2f8a7c', place: 'stores' },
  { id: 'workshop', x: -27.4, z: 14.6, w: 11, d: 6.6, h: 4.8, wall: '#b9c3c9', trim: '#7a4fb0', place: 'workshop' },
  { id: 'platform', x: -13.2, z: 14.6, w: 13, d: 6.6, h: 14.4, wall: '#c9b493', trim: '#d98f2b', place: 'platform' },
  { id: 'station', x: 12.3, z: 14.6, w: 11, d: 6.6, h: 4.6, wall: '#d6bfa5', trim: '#2c62b8', place: 'station' },
  { id: 'post', x: 22.1, z: 14.6, w: 6.6, d: 6.6, h: 4.2, wall: '#d8d3c6', trim: '#c23b3b', place: 'post' },
  { id: 'cafe', x: 29.6, z: 14.6, w: 6, d: 6.6, h: 5, wall: '#c9d0c4', trim: '#c9577e', place: 'cafe' },
  { id: 'control', x: -29.2, z: 44.6, w: 7.4, d: 6.6, h: 3.9, wall: '#c4cbd3', trim: '#56687c', place: 'control' },
  { id: 'everhour', x: -21.4, z: 44.6, w: 6.2, d: 6.6, h: 3.8, wall: '#d5dccb', trim: '#3d8f62', place: 'everhour' },
  { id: 'market', x: -12, z: 44.6, w: 10.4, d: 6.6, h: 3.4, wall: '#d9b98a', trim: '#cf6a26', place: 'market' },
  { id: 'gym', x: 11, z: 44.6, w: 8.4, d: 6.6, h: 4.2, wall: '#aab4bd', trim: '#4d8a2e', place: 'gym' },
  { id: 'tattoo', x: 19.8, z: 44.6, w: 6.6, d: 6.6, h: 4.8, wall: '#d9c6bb', trim: '#2f8f83', place: 'tattoo' },
  { id: 'travel', x: 28.5, z: 44.6, w: 8.4, d: 6.6, h: 3.8, wall: '#cfdde2', trim: '#1f7f9c', place: 'travel' },
];

/** One block of the city per district. They are drawn on the large map only, nothing marks them on the ground. */
export const districtAreas: Record<DistrictId, Rect> = {
  leadership: { x: -19.9, z: -42.5, w: 28.2, d: 18 },
  skills: { x: 19.9, z: -42.5, w: 28.2, d: 18 },
  // This one takes both sides of its street.
  earlier: { x: 0, z: -12.5, w: 68, d: 18 },
  latest: { x: -19.9, z: 11.9, w: 28.2, d: 14 },
  hello: { x: 19.9, z: 11.9, w: 28.2, d: 14 },
  projects: { x: -19.9, z: 39.4, w: 28.2, d: 18.6 },
  hobbies: { x: 19.9, z: 39.4, w: 28.2, d: 18.6 },
};

/** The district the player is in, or next to while walking down its street. */
export function districtAt(p: Point): DistrictId {
  const row = p.z < -24.4 ? 0 : p.z < 5.6 ? 1 : p.z < 29.6 ? 2 : 3;
  return ([['leadership', 'skills'], ['earlier', 'earlier'], ['latest', 'hello'], ['projects', 'hobbies']] as const)[row][p.x < 0 ? 0 : 1];
}

/** Places whose roof reacts to the game inside, so the camera tilts up at their door. */
export const roofShows: PlaceId[] = ['shops', 'bank', 'school', 'market', 'control', 'underground', 'travel', 'everhour', 'cafe', 'team', 'helpdesk', 'pension', 'stores'];

export const POND: Rect = { x: -17, z: 34, w: 8, d: 4.4 };

export const trees: Point[] = [
  { x: -29, z: -19.5 }, { x: -20, z: -18.6 }, { x: -9, z: -19.6 }, { x: 9, z: -18.8 }, { x: 18.5, z: -19.6 }, { x: 28, z: -18.8 },
  { x: -30, z: 8 }, { x: -22, z: 7.6 }, { x: -9, z: 8.2 }, { x: 8.5, z: 7.8 }, { x: 21, z: 8.2 }, { x: 30, z: 7.6 },
  { x: -29, z: 32 }, { x: -24, z: 36 }, { x: -10.5, z: 32 }, { x: -9, z: 37 }, { x: 9, z: 32 }, { x: 13, z: 36.4 },
  { x: 19, z: 32.4 }, { x: 25, z: 35.6 }, { x: 30.5, z: 31.6 },
  { x: -27, z: 61.6 }, { x: -18, z: 62 }, { x: -9, z: 61.4 }, { x: 9, z: 61.8 }, { x: 18, z: 61.4 }, { x: 27, z: 62 },
];
/** Trees outside the walkable area: they only hide the edge of the world. */
export const backdropTrees: Point[] = Array.from({ length: 34 }, (_, i) => ({
  x: -66 + i * 4 + ((i * 7) % 3),
  z: -49 - ((i * 5) % 7),
})).filter((t) => Math.abs(t.x) > 6.5);

const lampRows: [number, number[]][] = [
  [-34.9, [-23.1, -14.05, -6.2, 6.4, 17.4, 28.4]],
  [-4.9, [-31, -18.7, -6.4, 6.4, 18.2, 31]],
  [19.4, [-31.2, -20.8, -6.2, 6.3, 17.8, 27.6]],
  [49.4, [-25, -17.7, -6.4, 6.4, 15.8, 23.7]],
];
export const lamps: Point[] = lampRows.flatMap(([z, row]) => row.map((x) => ({ x, z })));
export const benches: Rect[] = [
  { x: -18, z: 30.6, w: 2.2, d: 0.7 },
  { x: 14, z: 31.4, w: 2.2, d: 0.7 },
];

const square = (p: Point, size: number): Rect => ({ x: p.x, z: p.z, w: size, d: size });

export const obstacles: Rect[] = [
  ...buildings,
  POND,
  ...trees.map((t) => square(t, 0.7)),
  ...lamps.map((l) => square(l, 0.3)),
  ...benches,
  { x: 25, z: 18.65, w: 0.85, d: 0.75 }, // mailbox
];

export const doors = buildings.map((b) => ({ place: b.place, x: b.x, z: b.z + b.d / 2 + 1.1 }));
const DOOR_RADIUS = 2.3;

export type RideKind = 'skateboard' | 'scooter';
/** Where the boards and scooters wait at the start. They stay wherever the player leaves them. */
export const rides: (Point & { kind: RideKind; turn: number })[] = [
  { kind: 'skateboard', x: 15.6, z: 20.5, turn: 1.2 },
  { kind: 'scooter', x: -4.4, z: 20.4, turn: 0.3 },
  { kind: 'scooter', x: -28, z: 27.9, turn: 1.4 },
  { kind: 'skateboard', x: -6.6, z: -3.7, turn: 1.8 },
  { kind: 'scooter', x: 17.4, z: 4.4, turn: 1.3 },
  { kind: 'skateboard', x: 4.4, z: -10, turn: 0.2 },
  { kind: 'scooter', x: -13.8, z: -33.7, turn: 1.5 },
  { kind: 'skateboard', x: 4.4, z: 38, turn: 0.2 },
  { kind: 'skateboard', x: -16.6, z: 50.3, turn: 1.4 },
  { kind: 'scooter', x: 25, z: 50.3, turn: 1.7 },
];

export function hits(p: Point, r = PLAYER_RADIUS): boolean {
  if (p.x < BOUNDS.minX || p.x > BOUNDS.maxX || p.z < BOUNDS.minZ || p.z > BOUNDS.maxZ) return true;
  return obstacles.some((o) => {
    const dx = Math.max(Math.abs(p.x - o.x) - o.w / 2, 0);
    const dz = Math.max(Math.abs(p.z - o.z) - o.d / 2, 0);
    return dx * dx + dz * dz < r * r;
  });
}

/** Moves along each axis on its own, so the player slides along walls instead of sticking. */
export function step(from: Point, dx: number, dz: number): Point {
  const next = { ...from };
  if (!hits({ x: from.x + dx, z: from.z })) next.x += dx;
  if (!hits({ x: next.x, z: from.z + dz })) next.z += dz;
  const length = Math.hypot(dx, dz);
  if (!length || Math.hypot(next.x - from.x, next.z - from.z) > length * 0.3) return next;

  // Head-on into something narrow (a lamp, a tree, a corner): step around it.
  const fx = dx / length;
  const fz = dz / length;
  for (const reach of [0.4, 0.8, 1.2]) {
    for (const side of [1, -1]) {
      const sx = -fz * side;
      const sz = fx * side;
      const aside = { x: from.x + sx * length, z: from.z + sz * length };
      const past = { x: from.x + sx * reach + fx * 0.3, z: from.z + sz * reach + fz * 0.3 };
      if (!hits(aside) && !hits(past)) return aside;
    }
  }
  return next;
}

export function doorNear(p: Point): PlaceId | null {
  const door = doors.find((d) => Math.hypot(d.x - p.x, d.z - p.z) < DOOR_RADIUS);
  return door?.place ?? null;
}

/** A tall building hides the street behind it, so it folds down while the player is there. */
export const isBehind = (p: Point, b: Rect) => p.z < b.z - b.d / 2 && Math.abs(p.x - b.x) < b.w / 2 + 5;
