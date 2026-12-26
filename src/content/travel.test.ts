import { expect, it } from 'vitest';
import { countries, visited } from './travel';

it('finds every visited country on the map', () => {
  const names = countries.map((c) => c.name);
  expect(Object.keys(visited).filter((name) => !names.includes(name))).toEqual([]);
});
