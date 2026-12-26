import { describe, expect, it } from 'vitest';
import { districts, placeOrder } from '@/content/places';
import { BOUNDS, SPAWN, buildings, districtAreas, districtAt, doorNear, doors, hits, lamps, rides, step } from './world';

describe('world', () => {
  it('starts the player on free ground', () => {
    expect(hits(SPAWN)).toBe(false);
  });

  it('has one door for every place', () => {
    expect(doors.map((d) => d.place).sort()).toEqual([...placeOrder].sort());
  });

  it('lets the player walk from the start to every door', () => {
    const size = 0.5;
    const key = (x: number, z: number) => `${x},${z}`;
    const seen = new Set([key(0, 0)]);
    const queue: [number, number][] = [[0, 0]];
    const reached = new Set<string>();
    while (queue.length) {
      const [i, j] = queue.shift()!;
      const here = { x: SPAWN.x + i * size, z: SPAWN.z + j * size };
      const place = doorNear(here);
      if (place) reached.add(place);
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const next = { x: here.x + di * size, z: here.z + dj * size };
        const k = key(i + di, j + dj);
        if (!seen.has(k) && !hits(next)) {
          seen.add(k);
          queue.push([i + di, j + dj]);
        }
      }
    }
    expect([...reached].sort()).toEqual([...placeOrder].sort());
  });

  it('keeps every place inside its district', () => {
    for (const d of districts) {
      const area = districtAreas[d.id];
      for (const id of d.places) {
        const b = buildings.find((x) => x.place === id)!;
        expect(Math.abs(b.x - area.x) + b.w / 2, id).toBeLessThanOrEqual(area.w / 2);
        expect(Math.abs(b.z - area.z) + b.d / 2, id).toBeLessThanOrEqual(area.d / 2);
        expect(districtAt(doors.find((x) => x.place === id)!), id).toBe(d.id);
      }
    }
  });

  it('leaves boards and scooters on free ground', () => {
    for (const r of rides) expect(hits(r), `${r.kind} ${r.x} ${r.z}`).toBe(false);
  });

  it('leaves a gap between buildings', () => {
    buildings.forEach((a, i) => buildings.slice(i + 1).forEach((b) => {
      const gap = Math.max(Math.abs(a.x - b.x) - (a.w + b.w) / 2, Math.abs(a.z - b.z) - (a.d + b.d) / 2);
      expect(gap, `${a.id} and ${b.id}`).toBeGreaterThan(0.9);
    }));
  });

  it('stops at walls but slides along them', () => {
    const b = buildings[0];
    const start = { x: b.x, z: b.z + b.d / 2 + 0.45 };
    const next = step(start, 0.2, -0.2);
    expect(next.z).toBe(start.z);
    expect(next.x).toBeCloseTo(start.x + 0.2);
  });

  it('walks around a lamp instead of getting stuck', () => {
    for (const lamp of lamps) {
      for (const way of [1, -1]) {
        for (const offset of [-0.4, 0, 0.4]) {
          let p = { x: lamp.x - 1.4 * way, z: lamp.z + offset };
          for (let i = 0; i < 80; i++) p = step(p, 0.09 * way, 0);
          expect((p.x - lamp.x) * way, `lamp ${lamp.x} ${lamp.z}`).toBeGreaterThan(1);
        }
      }
    }
  });

  it('keeps the player inside the city', () => {
    expect(hits({ x: BOUNDS.maxX + 0.1, z: 0 })).toBe(true);
  });
});
