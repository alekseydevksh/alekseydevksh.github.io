/** Rules of the small games on the third street. No drawing here, so everything can be tested. */

// ── Underground: turn the pipes until data runs from the database to the screen ──
export type PipeShape = 'I' | 'L' | 'X';
export interface Pipe { shape: PipeShape; turns: number; name?: string }
export const PIPE_SIDE = 4;
/** Openings before turning: 0 north, 1 east, 2 south, 3 west. */
const openings: Record<PipeShape, number[]> = { I: [0, 2], L: [0, 1], X: [0, 1, 2, 3] };
const I = (turns: number): Pipe => ({ shape: 'I', turns });
const L = (turns: number): Pipe => ({ shape: 'L', turns });
const node = (name: string): Pipe => ({ shape: 'X', turns: 0, name });

export const startPipes: Pipe[] = [
  I(0), node('PostgreSQL'), L(0), L(1),
  I(1), L(2), I(1), I(0),
  L(3), node('NestJS'), L(1), L(0),
  L(2), I(0), node('GraphQL'), I(0),
];
/** Turns that solve the board, for the tests. */
export const pipeSolution = [1, 0, 2, 1, 1, 2, 0, 0, 1, 0, 3, 0, 0, 1, 0, 1];

const opens = (p: Pipe, side: number) => openings[p.shape].some((o) => (o + p.turns) % 4 === side);
const steps = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export function flow(pipes: Pipe[]): { wet: boolean[]; solved: boolean } {
  const wet = pipes.map(() => false);
  // Water enters the top left pipe from the left and leaves the bottom right one to the right.
  const queue = opens(pipes[0], 3) ? [0] : [];
  if (queue.length) wet[0] = true;
  while (queue.length) {
    const at = queue.shift()!;
    const x = at % PIPE_SIDE;
    const y = Math.floor(at / PIPE_SIDE);
    steps.forEach(([dx, dy], side) => {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= PIPE_SIDE || ny >= PIPE_SIDE) return;
      const next = ny * PIPE_SIDE + nx;
      if (wet[next] || !opens(pipes[at], side) || !opens(pipes[next], (side + 2) % 4)) return;
      wet[next] = true;
      queue.push(next);
    });
  }
  const last = pipes.length - 1;
  return { wet, solved: wet[last] && opens(pipes[last], 1) && pipes.every((p, i) => !p.name || wet[i]) };
}

// ── School: fit an MVP into 16 weeks ──
export const WEEKS = 16;
export const features = [
  { id: 'signup', name: 'Registration', weeks: 3, core: true },
  { id: 'cms', name: 'Content pages', weeks: 3, core: true },
  { id: 'lms', name: 'Courses', weeks: 5, core: true },
  { id: 'badges', name: 'Badges', weeks: 2, core: true },
  { id: 'auth0', name: 'Ready-made login', weeks: 1, login: true },
  { id: 'ownauth', name: 'Login built from scratch', weeks: 6, login: true },
  { id: 'polish', name: 'Animated everything', weeks: 5 },
  { id: 'chat', name: 'Student chat', weeks: 4 },
] as const satisfies readonly { id: string; name: string; weeks: number; core?: boolean; login?: boolean }[];
export type FeatureId = (typeof features)[number]['id'];

export function planMvp(picked: FeatureId[]) {
  const chosen = features.filter((f) => picked.includes(f.id));
  const weeks = chosen.reduce((sum, f) => sum + f.weeks, 0);
  const missing = features.find((f) => 'core' in f && !picked.includes(f.id));
  const login = chosen.some((f) => 'login' in f);
  if (weeks > WEEKS) return { weeks, ok: false, verdict: `${weeks} weeks. The school year has started without you.` };
  if (missing) return { weeks, ok: false, verdict: `On time, but nobody can use it without ${missing.name.toLowerCase()}.` };
  if (!login) return { weeks, ok: false, verdict: 'On time, but nobody can log in.' };
  return { weeks, ok: true, verdict: 'Launched on time. Small, but it works from door to desk.' };
}

// ── Control room: speed up a slow page and open it to everyone ──
export const fixes = [
  { id: 'images', name: 'Resize the images', saves: 1.9 },
  { id: 'server', name: 'Render on the server', saves: 1.2 },
  { id: 'split', name: 'Split the bundle', saves: 0.8 },
  { id: 'renders', name: 'Stop extra re-renders', saves: 0.3 },
  { id: 'contrast', name: 'Raise text contrast', saves: 0 },
  { id: 'alt', name: 'Describe the photo', saves: 0 },
] as const;
export type FixId = (typeof fixes)[number]['id'];
export const GOOD_LOAD = 2.5;
export const loadTime = (done: FixId[]) =>
  Math.round((5.8 - fixes.reduce((sum, f) => sum + (done.includes(f.id) ? f.saves : 0), 0)) * 10) / 10;

// ── Team house: help a junior engineer grow ──
export const mentoring = [
  { ask: 'A junior joins the team. What do they get first?', good: 'A practice task and a review', bad: 'The release, due on Friday', wrong: 'Too much, too early. Nobody learns while drowning.' },
  { ask: 'Their first pull request needs a lot of work.', good: 'Explain what matters most', bad: 'Rewrite it myself tonight', wrong: 'The code is fine now, but only you learned something.' },
  { ask: 'Three months later the reviews are short.', good: 'Hand over a client project', bad: 'Give more practice tasks', wrong: 'They are ready. Now you are the one holding them back.' },
] as const;

// ── Pension app: the text before anybody publishes ──
export const FIRST_HEADLINE = 'Start small, start today';

// ── Task manager: tickets on the board ──
export const columns = ['To do', 'Doing', 'Done'] as const;
export const tickets = ['Fix the login page', 'Review the design', 'Update the docs', 'Prepare the demo'];

// ── Everhour: stop the clock after exactly one hour ──
const HOUR_MS = 6000;
export const minutesAt = (ms: number) => (ms / HOUR_MS) * 60;
export function judgeHour(minutes: number) {
  const off = Math.round(minutes) - 60;
  if (Math.abs(off) <= 2) return { ok: true, text: off ? 'Close enough to bill as an hour.' : 'Exactly one hour. The sand on the roof turned gold.' };
  return { ok: false, text: off < 0 ? 'Somebody left early.' : 'That is overtime.' };
}
