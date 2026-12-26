/** Tattoo drawings in a 100 × 100 box. Used on the arms, on the studio and in its card. */
export const ink = {
  swallow: {
    name: 'Swallow',
    fill: 'M50 6C54 7 56 12 56 18C73 15 92 27 101 52C87 40 72 36 59 41C58 51 56 57 54 62C57 74 63 86 72 99C61 90 53 81 50 71C47 81 39 90 28 99C37 86 43 74 46 62C44 57 42 51 41 41C28 36 13 40 -1 52C8 27 27 15 44 18C44 12 46 7 50 6Z',
    tilt: 32,
    body: '',
    tongue: '',
    colour: '#2f62b5',
  },
  snake: {
    name: 'Snake',
    tilt: 0,
    fill: 'M46 5C58 3 70 9 69 17C68 25 56 28 46 24C40 21 39 9 46 5Z',
    body: 'M48 15C18 14 20 38 48 42C82 47 84 64 52 68C28 71 22 82 38 93',
    tongue: 'M69 16L82 13M69 16L81 21',
    colour: '#2f7d4a',
  },
} as const;

export type InkId = keyof typeof ink;
