import { create } from 'zustand';
import type { InkId } from '@/content/ink';
import type { CompanyId, PlaceId, ProjectId } from '@/content/places';
import type { Exercise } from './lifts';
import { fixes, type FixId } from './puzzles';
import { SPAWN, rides, tourPaths, type Point } from './world';

export const tokens = [
  { name: 'Brick', value: '#cf4a2c' },
  { name: 'Marigold', value: '#e8a71c' },
  { name: 'Pine', value: '#1f8a5b' },
  { name: 'Cobalt', value: '#2f5fd0' },
];
export const FLOORS = 6;

interface CityState {
  started: boolean;
  night: boolean;
  /** null: every building still uses its own colour. */
  accent: string | null;
  near: PlaceId | null;
  /** Index in `rides`: the one under the player and the one close enough to take. */
  ride: number | null;
  nearRide: number | null;
  muted: boolean;
  open: PlaceId | null;
  visited: PlaceId[];
  /** The project chosen in each company building. */
  picked: Partial<Record<CompanyId, ProjectId>>;
  /** Which floors of the platform already run on the new stack. */
  floors: boolean[];
  inked: InkId[];
  /** Market stalls that are down, by index. */
  broken: boolean[];
  /** Data runs through the underground pipes. */
  piped: boolean;
  /** The school MVP is live. */
  launched: boolean;
  /** The bank runs on the new interface. */
  released: boolean;
  /** One hour tracked at Everhour. */
  tracked: boolean;
  /** Column of every ticket on the help desk board: to do, doing, done. */
  tickets: number[];
  /** What the pension app shows after publishing. */
  headline: string | null;
  /** The one button design all stores share. */
  storeButton: string | null;
  /** The junior engineers are ready for client work. */
  mentored: boolean;
  /** The AI line delivered a reviewed component. */
  shipped: boolean;
  /** The billboard picked in the industries building, by index. */
  industry: number | null;
  fixed: FixId[];
  /** Countries stamped at the airport. */
  stamped: string[];
  exercise: Exercise;
  plates: number;
  /** Stop of the one-minute tour, and whether the player is still on the way there. */
  tour: number | null;
  moving: boolean;
  start: () => void;
  startTour: () => void;
  nextStop: () => void;
  arrive: () => void;
  endTour: () => void;
  toggleNight: () => void;
  setAccent: (accent: string) => void;
  setNear: (near: PlaceId | null) => void;
  setNearRide: (nearRide: number | null) => void;
  /** Gets on what is near, or off again. */
  hop: () => void;
  toggleSound: () => void;
  enter: () => void;
  close: () => void;
  pick: (company: CompanyId, project: ProjectId) => void;
  migrate: (floor: number) => void;
  finishInk: (id: InkId) => void;
  toggleStall: (stall: number) => void;
  set: (change: Partial<Pick<CityState, 'piped' | 'launched' | 'released' | 'tracked' | 'headline' | 'storeButton' | 'mentored' | 'shipped' | 'industry'>>) => void;
  moveTicket: (ticket: number, column: number) => void;
  toggleFix: (id: FixId) => void;
  stamp: (country: string) => void;
  setExercise: (exercise: Exercise) => void;
  setPlates: (plates: number) => void;
}

const savedMute = () => {
  try { return localStorage.getItem('muted') === 'true'; } catch { return false; }
};

export const useCity = create<CityState>((set) => ({
  started: false,
  night: false,
  accent: null,
  near: null,
  ride: null,
  nearRide: null,
  muted: savedMute(),
  open: null,
  visited: [],
  picked: {},
  floors: Array(FLOORS).fill(false),
  inked: [],
  broken: [false, false, false],
  piped: false,
  launched: false,
  released: false,
  tracked: false,
  tickets: [0, 0, 0, 1],
  headline: null,
  storeButton: null,
  mentored: false,
  shipped: false,
  industry: null,
  fixed: [],
  stamped: [],
  exercise: 'snatch',
  plates: 1,
  tour: null,
  moving: false,
  start: () => set({ started: true }),
  startTour: () => { live.way = [...tourPaths[0]]; set({ started: true, tour: 0, moving: true }); },
  nextStop: () => set((s) => {
    if (s.tour === null || s.tour + 1 >= tourPaths.length) return s;
    live.way = [...tourPaths[s.tour + 1]];
    return { tour: s.tour + 1, moving: true, open: null };
  }),
  arrive: () => set((s) => {
    // Leave the board next to the player, not under their feet. It is close enough to take again.
    if (s.ride !== null) Object.assign(live.rides[s.ride], { x: live.pos.x + 1.4, z: live.pos.z + 0.3, turn: 0.4 });
    return { moving: false, ride: null };
  }),
  endTour: () => { live.way = []; set({ tour: null, moving: false }); },
  toggleNight: () => set((s) => ({ night: !s.night })),
  setAccent: (accent) => set({ accent }),
  setNear: (near) => set((s) => (s.near === near ? s : { near })),
  setNearRide: (nearRide) => set((s) => (s.nearRide === nearRide ? s : { nearRide })),
  hop: () => set((s) => (!s.started || s.open ? s : s.ride !== null ? { ride: null } : { ride: s.nearRide, nearRide: null })),
  toggleSound: () =>
    set((s) => {
      try { localStorage.setItem('muted', String(!s.muted)); } catch { /* private mode */ }
      return { muted: !s.muted };
    }),
  enter: () =>
    set((s) =>
      s.near && !s.open && s.started
        ? { open: s.near, visited: s.visited.includes(s.near) ? s.visited : [...s.visited, s.near] }
        : s,
    ),
  close: () => set({ open: null }),
  pick: (company, project) => set((s) => ({ picked: { ...s.picked, [company]: project } })),
  migrate: (floor) => set((s) => ({ floors: s.floors.map((done, i) => done || i === floor) })),
  finishInk: (id) => set((s) => (s.inked.includes(id) ? s : { inked: [...s.inked, id] })),
  toggleStall: (stall) => set((s) => ({ broken: s.broken.map((down, i) => (i === stall ? !down : down)) })),
  set: (change) => set(change),
  moveTicket: (ticket, column) => set((s) => ({ tickets: s.tickets.map((c, i) => (i === ticket ? column : c)) })),
  toggleFix: (id) => set((s) => ({ fixed: s.fixed.includes(id) ? s.fixed.filter((f) => f !== id) : [...s.fixed, id] })),
  stamp: (country) => set((s) => (s.stamped.includes(country) ? s : { stamped: [...s.stamped, country] })),
  setExercise: (exercise) => set({ exercise }),
  setPlates: (plates) => set({ plates }),
}));

/** How long the two stay together, in milliseconds. */
export const KISS_MS = 3200;
export const kissing = () => live.kiss !== null && performance.now() - live.kiss.at < KISS_MS;

export const FIX_COUNT = fixes.length;

/** Values that change every frame stay outside React, so moving never re-renders anything. */
export const live = {
  pos: { ...SPAWN } as Point,
  heading: 0,
  /** Where the body really faces and how high it stands, for the board under it. */
  turn: 0,
  height: 0.12,
  velocity: { x: 0, z: 0 },
  rides: rides.map((r) => ({ ...r })),
  speed: 0,
  target: null as Point | null,
  stick: { x: 0, z: 0 },
  /** What is left of the way to the next stop of the tour. */
  way: [] as Point[],
  keys: new Set<string>(),
  /** When it started, and where the player goes and looks meanwhile. */
  kiss: null as { at: number; to: Point; heading: number } | null,
  /** The rep being lifted in the gym. `at` is a performance.now() timestamp. */
  rep: null as { at: number; good: boolean } | null,
};
