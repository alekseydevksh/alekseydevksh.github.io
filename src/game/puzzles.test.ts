import { describe, expect, it } from 'vitest';
import { GOOD_LOAD, fixes, flow, judgeHour, loadTime, minutesAt, pipeSolution, planMvp, startPipes } from './puzzles';

describe('underground', () => {
  it('starts broken and can be solved', () => {
    expect(flow(startPipes).solved).toBe(false);
    expect(flow(startPipes.map((p, i) => ({ ...p, turns: pipeSolution[i] }))).solved).toBe(true);
  });
  it('leaves the pipes that belong to nobody dry', () => {
    const solved = startPipes.map((p, i) => ({ ...p, turns: pipeSolution[i] }));
    solved[14] = { ...solved[14], shape: 'I', turns: 0 };
    expect(flow(solved).solved).toBe(false);
  });
});

describe('school', () => {
  it('launches the core with a ready-made login', () => {
    expect(planMvp(['signup', 'cms', 'lms', 'badges', 'auth0'])).toMatchObject({ weeks: 14, ok: true });
  });
  it('is late with a login built from scratch', () => {
    expect(planMvp(['signup', 'cms', 'lms', 'badges', 'ownauth']).ok).toBe(false);
  });
  it('needs a login and every core part', () => {
    expect(planMvp(['signup', 'cms', 'lms', 'badges']).ok).toBe(false);
    expect(planMvp(['signup', 'cms', 'badges', 'auth0']).ok).toBe(false);
  });
});

describe('control room', () => {
  it('goes from slow to good', () => {
    expect(loadTime([])).toBeGreaterThan(GOOD_LOAD);
    expect(loadTime(fixes.map((f) => f.id))).toBeLessThan(GOOD_LOAD);
  });
});

describe('one hour', () => {
  it('accepts two minutes either way', () => {
    expect(judgeHour(minutesAt(6000)).ok).toBe(true);
    expect(judgeHour(58).ok).toBe(true);
    expect(judgeHour(57).ok).toBe(false);
    expect(judgeHour(63).ok).toBe(false);
  });
});
