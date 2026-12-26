/** Snake rules without any drawing, so they can be tested. */
export const GRID = 13;
export interface Cell { x: number; y: number }
export interface SnakeState {
  body: Cell[];
  dir: Cell;
  /** Turns wait here, so two quick key presses are not lost. */
  turns: Cell[];
  food: Cell;
  eaten: number;
  status: 'ready' | 'playing' | 'crashed' | 'won';
}

const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;

function freeCell(body: Cell[], random: () => number): Cell {
  const free: Cell[] = [];
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (!body.some((c) => same(c, { x, y }))) free.push({ x, y });
  return free[Math.floor(random() * free.length)];
}

export function newGame(random = Math.random): SnakeState {
  const body = [{ x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }];
  return { body, dir: { x: 1, y: 0 }, turns: [], food: freeCell(body, random), eaten: 0, status: 'ready' };
}

export function turn(s: SnakeState, dir: Cell): SnakeState {
  const last = s.turns.at(-1) ?? s.dir;
  if (s.turns.length > 1 || last.x * dir.x + last.y * dir.y !== 0) return s;
  return { ...s, turns: [...s.turns, dir] };
}

export function tick(s: SnakeState, goal: number, random = Math.random): SnakeState {
  if (s.status !== 'playing') return s;
  const [dir = s.dir, ...turns] = s.turns;
  // The board wraps around: only biting yourself ends the game.
  const head = { x: (s.body[0].x + dir.x + GRID) % GRID, y: (s.body[0].y + dir.y + GRID) % GRID };
  const ate = same(head, s.food);
  const tail = ate ? s.body : s.body.slice(0, -1);
  if (tail.some((c) => same(c, head))) return { ...s, dir, turns, status: 'crashed' };
  const body = [head, ...tail];
  if (!ate) return { ...s, body, dir, turns };
  const eaten = s.eaten + 1;
  return eaten >= goal
    ? { ...s, body, dir, turns, eaten, status: 'won' }
    : { ...s, body, dir, turns, eaten, food: freeCell(body, random) };
}
