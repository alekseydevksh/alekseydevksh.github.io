'use client';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { skills } from '@/content/places';
import { GRID, newGame, tick, turn, type Cell, type SnakeState } from '@/game/snake';
import { play } from '@/game/sound';

const CELL = 32;
const STEP_MS = 165;
const dirs: Record<string, Cell> = {
  ArrowUp: { x: 0, y: -1 }, KeyW: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, KeyS: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, KeyA: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, KeyD: { x: 1, y: 0 },
};

function draw(canvas: HTMLCanvasElement, s: SnakeState) {
  const c = canvas.getContext('2d')!;
  const tile = (cell: Cell, fill: string, text = '', inset = 1.5) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(cell.x * CELL + inset, cell.y * CELL + inset, CELL - inset * 2, CELL - inset * 2, 7);
    c.fill();
    if (!text) return;
    c.fillStyle = '#fff';
    c.font = '700 15px "Bricolage Grotesque Variable", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, (cell.x + 0.5) * CELL, (cell.y + 0.55) * CELL);
  };
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.fillStyle = '#1d2622';
  c.fillRect(0, 0, GRID * CELL, GRID * CELL);
  c.fillStyle = '#2b3732';
  for (let y = 0; y < GRID; y++) for (let x = y % 2; x < GRID; x += 2) c.fillRect(x * CELL, y * CELL, CELL, CELL);
  // The body reads like the stack: the latest skill sits right behind the head.
  s.body.forEach((cell, i) => {
    if (i === 0) return;
    const skill = skills[s.eaten - i];
    tile(cell, skill?.colour ?? '#4f9b62', skill?.code);
  });
  if (s.status !== 'won') tile(s.food, skills[s.eaten].colour, skills[s.eaten].code, 0);
  const [head] = s.body;
  tile(head, s.status === 'crashed' ? '#b5483c' : '#6cc07f', '', 0);
  const { x: dx, y: dy } = s.dir;
  c.fillStyle = '#14201a';
  for (const side of [-1, 1]) {
    c.beginPath();
    c.arc((head.x + 0.5) * CELL + dx * 6 - dy * side * 7, (head.y + 0.5) * CELL + dy * 6 + dx * side * 7, 3.2, 0, 7);
    c.fill();
  }
}

export function SnakeGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<SnakeState>(() => newGame());
  const swipe = useRef<Cell | null>(null);
  const playing = game.status === 'playing';

  const steer = (dir: Cell) => setGame((g) => (g.status === 'playing' ? turn(g, dir) : g));
  const begin = () => setGame((g) => ({ ...(g.status === 'ready' ? g : newGame()), status: 'playing' }));

  useEffect(() => draw(canvas.current!, game), [game]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setGame((g) => tick(g, skills.length)), STEP_MS);
    const key = (e: KeyboardEvent) => {
      const dir = dirs[e.code];
      if (!dir) return;
      e.preventDefault();
      steer(dir);
    };
    addEventListener('keydown', key);
    return () => { clearInterval(timer); removeEventListener('keydown', key); };
  }, [playing]);

  const drag = (e: PointerEvent) => {
    if (!swipe.current) return;
    const x = e.clientX - swipe.current.x;
    const y = e.clientY - swipe.current.y;
    if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
    steer(Math.abs(x) > Math.abs(y) ? { x: Math.sign(x), y: 0 } : { x: 0, y: Math.sign(y) });
    swipe.current = { x: e.clientX, y: e.clientY };
  };

  useEffect(() => { if (game.eaten) play('pop'); }, [game.eaten]);
  useEffect(() => { if (game.status === 'crashed') play('crash'); if (game.status === 'won') play('win'); }, [game.status]);

  const last = skills[game.eaten - 1];
  const message = {
    ready: 'Steer with the arrow keys, WASD or a swipe.',
    playing: last ? `Tasty: ${last.name}` : `First on the menu: ${skills[0].name}`,
    crashed: `It bit itself after ${game.eaten} of ${skills.length}. It happens in production too.`,
    won: 'Full stack, full snake.',
  }[game.status];

  return (
    <div className="arcade">
      <div className="screen">
        <canvas ref={canvas} width={GRID * CELL * 2} height={GRID * CELL * 2} aria-label="Snake game board" role="img"
          onPointerDown={(e) => { swipe.current = { x: e.clientX, y: e.clientY }; }} onPointerMove={drag}
          onPointerUp={() => { swipe.current = null; }} onPointerCancel={() => { swipe.current = null; }} />
        {!playing && <button className="sign" onClick={begin}>{game.status === 'ready' ? 'Play' : 'Play again'}</button>}
      </div>
      <p aria-live="polite">{message}</p>
      <ul className="stack">
        {skills.map((s, i) => (
          <li key={s.code} className={i < game.eaten ? 'eaten' : ''} style={{ '--skill': s.colour } as React.CSSProperties}>{s.name}</li>
        ))}
      </ul>
    </div>
  );
}
