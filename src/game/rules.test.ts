import { describe, expect, it } from 'vitest';
import { exercises, poseAt, type Exercise } from './lifts';
import { newGame, tick, turn, type SnakeState } from './snake';

const playing = (s: Partial<SnakeState> = {}): SnakeState => ({ ...newGame(() => 0), status: 'playing', ...s });

describe('snake', () => {
  it('eats, grows and moves the food', () => {
    const s = tick(playing({ food: { x: 6, y: 6 } }), 5, () => 0);
    expect(s.eaten).toBe(1);
    expect(s.body).toHaveLength(4);
    expect(s.food).not.toEqual({ x: 6, y: 6 });
  });
  it('wins after the last skill', () => {
    expect(tick(playing({ food: { x: 6, y: 6 } }), 1).status).toBe('won');
  });
  it('cannot turn back into itself', () => {
    expect(turn(playing(), { x: -1, y: 0 }).turns).toHaveLength(0);
  });
  it('goes through the edge', () => {
    expect(tick(playing({ body: [{ x: 12, y: 2 }, { x: 11, y: 2 }] }), 5).body[0]).toEqual({ x: 0, y: 2 });
  });
  it('crashes into its own body', () => {
    const body = [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 6 }, { x: 6, y: 5 }, { x: 6, y: 4 }];
    expect(tick(playing({ body }), 9).status).toBe('crashed');
  });
});

describe('lifts', () => {
  it.each(Object.keys(exercises) as Exercise[])('%s starts and ends in the same pose', (name) => {
    expect(poseAt(name, 1)).toEqual(poseAt(name, 0));
  });
  it('gets the bar overhead only on a good snatch', () => {
    const top = (good: boolean) => Math.max(...Array.from({ length: 50 }, (_, i) => poseAt('snatch', i / 49, good).y));
    expect(top(true)).toBeGreaterThan(2.1);
    expect(top(false)).toBeLessThan(1);
  });
});
