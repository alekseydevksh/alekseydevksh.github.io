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
export const BOUNDS = { minX: -33.4, maxX: 33.4, minZ: -7, maxZ: 58 };
export const SPAWN: Point = { x: 20.2, z: 20.4 };
export const ROADS_Z = [0, 24, 50];
export const ROAD_HALF = 3;
export const WALK_HALF = 5.6;

/** The companies share this ground floor height. Productive Edge has a low part and a tower on it. */
export const LOBBY = 3.5;
export const PODIUM = { x: -6.6, w: 12.2 };
export const TOWER = { x: 6.2, w: 13 };

export const buildings: BuildingData[] = [
  // Left of the main road: the works, one building per company.
  { id: 'effective', x: -24.9, z: -10.4, w: 12.4, d: 8, h: 6.8, wall: '#dcdcd6', trim: '#2f6f8f', place: 'effective' },
  { id: 'abiatec', x: -11.6, z: -10.4, w: 11, d: 8, h: 6.8, wall: '#e3c6b4', trim: '#a8437a', place: 'abiatec' },
  { id: 'productive', x: -18.6, z: 14.6, w: 25.4, d: 6.6, h: 6.8, wall: '#e0cba6', trim: '#d98f2b', place: 'productive' },
  { id: 'freelance', x: -18, z: 40.6, w: 13, d: 6.6, h: 6.8, wall: '#d5dccb', trim: '#3d8f62', place: 'freelance' },
  // Right of it: skills, the way in, hobbies.
  { id: 'arcade', x: 9.4, z: -10.4, w: 6.8, d: 8, h: 4.8, wall: '#c3bdd6', trim: '#8f4a86', place: 'arcade' },
  { id: 'underground', x: 17, z: -10.4, w: 6, d: 8, h: 3.8, wall: '#a9b6c6', trim: '#27568f', place: 'underground' },
  { id: 'control', x: 24.1, z: -10.4, w: 5.8, d: 8, h: 3.9, wall: '#c4cbd3', trim: '#56687c', place: 'control' },
  { id: 'team', x: 31.2, z: -10.4, w: 6, d: 8, h: 4.2, wall: '#dcc6d2', trim: '#8d3f6d', place: 'team' },
  { id: 'station', x: 10.4, z: 14.6, w: 8.8, d: 6.6, h: 4.6, wall: '#d6bfa5', trim: '#2c62b8', place: 'station' },
  { id: 'industries', x: 21.4, z: 14.6, w: 11, d: 6.6, h: 9.4, wall: '#d9d2c4', trim: '#c9577e', place: 'industries' },
  { id: 'post', x: 30.7, z: 14.6, w: 5.8, d: 6.6, h: 4.2, wall: '#d8d3c6', trim: '#c23b3b', place: 'post' },
  { id: 'gym', x: 11, z: 40.6, w: 8.4, d: 6.6, h: 4.2, wall: '#aab4bd', trim: '#4d8a2e', place: 'gym' },
  { id: 'tattoo', x: 19.8, z: 40.6, w: 6.6, d: 6.6, h: 4.8, wall: '#d9c6bb', trim: '#2f8f83', place: 'tattoo' },
  { id: 'travel', x: 28.5, z: 40.6, w: 8.4, d: 6.6, h: 3.8, wall: '#cfdde2', trim: '#1f7f9c', place: 'travel' },
];

/** One block of the city per district. They are drawn on the large map only, nothing marks them on the ground. */
export const districtAreas: Record<DistrictId, Rect> = {
  // The works take the whole left side, streets included.
  projects: { x: -18.6, z: 11.7, w: 27.6, d: 66.4 },
  skills: { x: 19.9, z: -12.5, w: 28.8, d: 18 },
  hello: { x: 19.9, z: 11.9, w: 28.8, d: 14 },
  hobbies: { x: 19.9, z: 36.5, w: 28.8, d: 15.8 },
};

/** The district the player is in, or next to while walking down its street. */
export function districtAt(p: Point): DistrictId {
  if (p.x < 0) return 'projects';
  return p.z < 5.6 ? 'skills' : p.z < 29.6 ? 'hello' : 'hobbies';
}

/** Places whose roof reacts to the game inside, so the camera tilts up at their door. */
export const roofShows: PlaceId[] = ['control', 'underground', 'travel', 'team'];

export const POND: Rect = { x: 20, z: 33.4, w: 8, d: 4.4 };

export const trees: Point[] = [
  { x: -30, z: 8 }, { x: -25.6, z: 9 }, { x: -14.6, z: 8.6 }, { x: -9, z: 8.2 }, { x: 22, z: 8.6 }, { x: 8.5, z: 7.8 }, { x: 14.6, z: 8.4 }, { x: 30, z: 7.6 },
  { x: -8.6, z: 41 }, { x: -9.4, z: 37.4 }, { x: -26.4, z: 38.6 }, { x: -31.6, z: 36.6 }, { x: 9, z: 32 }, { x: 12.6, z: 35.4 }, { x: 27, z: 34.6 }, { x: 30.5, z: 31.6 },
  { x: -30, z: 57 }, { x: -24, z: 57.6 }, { x: -18, z: 57.4 }, { x: -9, z: 57 }, { x: 9, z: 57.4 }, { x: 18, z: 57 }, { x: 27, z: 57.4 },
];
/** Trees outside the walkable area: they only hide the edge of the world. */
export const backdropTrees: Point[] = [
  ...Array.from({ length: 17 }, (_, i) => ({ x: 8 + i * 4 + ((i * 7) % 3), z: -19 - ((i * 5) % 7) })),
  ...[-58, -52, -47, -40, -36, -27, -17.6, -8].map((x, i) => ({ x, z: -17.4 - (i % 3) })),
  ...[-52, -46, -41, -37, 38, 42, 47].flatMap((x, i) => [{ x, z: 11 + (i % 3) * 2 }, { x: x + 1, z: 36 + (i % 4) * 2 }]),
];

/** Shipping containers in the yard, two high. */
export const containers: (Rect & { labels: [string, string]; colours: [string, string] })[] = [
  { x: -27, z: 33.4, w: 6.2, d: 2.4, labels: ['TYPESCRIPT', 'JAVASCRIPT'], colours: ['#2f62a3', '#b98a14'] },
  { x: -18.8, z: 33.4, w: 6.2, d: 2.4, labels: ['REACT', 'REDUX'], colours: ['#1d7d96', '#6a479f'] },
  { x: -10.6, z: 33.4, w: 6.2, d: 2.4, labels: ['NODE.JS', 'NEXT.JS'], colours: ['#457f3b', '#3b414b'] },
];
/** Factory chimneys. Those in the yard are cold: their smoke would drift in front of the camera. */
export const chimneys: (Point & { h: number; r: number })[] = [
  { x: -29, z: 40.4, h: 6.6, r: 1.4 },
  { x: -21, z: 8.4, h: 5.2, r: 0.9 },
];
export const backdropChimneys: (Point & { h: number; r: number })[] = [
  { x: -44, z: -22, h: 13, r: 1.6 }, { x: -31, z: -19, h: 9, r: 1.2 }, { x: -22, z: -23, h: 14, r: 1.7 }, { x: -13.4, z: -19, h: 10, r: 1.2 },
];

const lampRows: [number, number[]][] = [
  [-4.9, [-31.6, -17.9, -5.4, 5.8, 13.4, 20.6, 27.6]],
  [19.4, [-31.8, -22.6, -14.4, -5.4, 5.7, 27.35]],
  [45.4, [-25.6, -10.6, 6.4, 15.8, 23.7]],
];
export const lamps: Point[] = lampRows.flatMap(([z, row]) => row.map((x) => ({ x, z })));
export const benches: Rect[] = [
  { x: -7, z: 36, w: 2.2, d: 0.7 },
  { x: 14, z: 31.4, w: 2.2, d: 0.7 },
];

/** Low green things. Nobody bumps into bushes and flowers, only into the planters at the doors. */
export const bushes: Point[] = [
  { x: -27.8, z: 7 }, { x: -18, z: 9.4 }, { x: -11.8, z: 7 }, { x: -7, z: 9.6 }, { x: 11, z: 7 }, { x: 18, z: 7.2 }, { x: 26, z: 7.4 }, { x: 32, z: 9.4 },
  { x: -31.4, z: 31 }, { x: -7.4, z: 30.6 }, { x: 10.6, z: 30.6 }, { x: 25.6, z: 31 }, { x: 31.6, z: 35.4 }, { x: 15, z: 36 }, { x: -27.4, z: 42.6 }, { x: -30.6, z: 43.6 },
  { x: -27, z: 56.8 }, { x: -13, z: 57.2 }, { x: -7.6, z: 56.8 }, { x: 13, z: 56.8 }, { x: 22, z: 57 }, { x: 31, z: 56.8 },
];
export const flowerBeds: Rect[] = [
  { x: -22, z: 6.9, w: 3, d: 1.4 }, { x: -7.6, z: 6.9, w: 2.4, d: 1.2 }, { x: 11.6, z: 9, w: 3, d: 1.4 }, { x: 27, z: 9.4, w: 3, d: 1.4 },
  { x: 14.6, z: 30.2, w: 2.6, d: 0.9 }, { x: 21, z: 30.3, w: 4, d: 0.8 }, { x: 28.4, z: 33.4, w: 2.4, d: 1.4 }, { x: -11.4, z: 36.4, w: 3, d: 1.2 }, { x: -22, z: 36.6, w: 3, d: 1 },
  { x: -21, z: 56.8, w: 3, d: 1.2 }, { x: 16, z: 56.9, w: 3, d: 1.2 },
];
export const planters: Rect[] = buildings.flatMap((b) =>
  // The mailbox stands to the right of the contact door.
  (b.id === 'post' ? [-1] : [-1, 1]).map((s) => ({ x: b.x + s * (b.w / 2 - 1.1), z: b.z + b.d / 2 + 0.22, w: 1.5, d: 0.34 })),
  // A planter next to a lamp would close the pavement.
).filter((p) => lamps.every((l) => Math.hypot(l.x - p.x, l.z - p.z) > 2.4));
/** Concrete under the containers. Everything else is lawn. */
export const YARD: Rect = { x: -18.8, z: 33.3, w: 24.6, d: 3.6 };

/** The way to every stop of the tour. */
export const tourPaths: Point[][] = [
  [{ x: 21.4, z: 20.4 }],
  [{ x: -18.6, z: 20.5 }],
  [{ x: -4.3, z: 20.5 }, { x: -4.3, z: -3.7 }, { x: -24.9, z: -3.7 }],
  [{ x: -11.6, z: -3.7 }],
  [{ x: 31.2, z: -3.7 }],
  [{ x: 4.3, z: -3.7 }, { x: 4.3, z: 20.5 }, { x: 30.7, z: 20.4 }],
];

const square = (p: Point, size: number): Rect => ({ x: p.x, z: p.z, w: size, d: size });

export const obstacles: Rect[] = [
  ...buildings,
  POND,
  ...trees.map((t) => square(t, 0.7)),
  ...lamps.map((l) => square(l, 0.3)),
  ...benches,
  ...planters,
  ...containers,
  ...chimneys.map((c) => square(c, c.r * 2)),
  { x: 33, z: 18.65, w: 0.85, d: 0.75 }, // mailbox
];

export const doors = buildings.map((b) => ({ place: b.place, x: b.x, z: b.z + b.d / 2 + 1.1 }));
const DOOR_RADIUS = 2.3;

export type RideKind = 'skateboard' | 'scooter';
/** Where the boards and scooters wait at the start. They stay wherever the player leaves them. */
export const rides: (Point & { kind: RideKind; turn: number })[] = [
  { kind: 'skateboard', x: 15.4, z: 20.7, turn: 1.2 },
  { kind: 'scooter', x: -4.4, z: 20.4, turn: 0.3 },
  { kind: 'scooter', x: -28, z: 27.9, turn: 1.4 },
  { kind: 'skateboard', x: -6.6, z: -3.7, turn: 1.8 },
  { kind: 'scooter', x: 17.4, z: 4.4, turn: 1.3 },
  { kind: 'skateboard', x: 4.4, z: 36, turn: 0.2 },
  { kind: 'skateboard', x: -14.6, z: 46.3, turn: 1.4 },
  { kind: 'scooter', x: 25, z: 46.3, turn: 1.7 },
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
