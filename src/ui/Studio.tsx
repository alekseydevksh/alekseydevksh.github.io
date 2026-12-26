'use client';
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ink, type InkId } from '@/content/ink';
import { useCity } from '@/game/store';

/** Pixels of rubbing needed for a finished drawing. */
const RUB = 1500;

export function Studio() {
  const { inked, finishInk } = useCity();
  const [id, setId] = useState<InkId>('swallow');
  const [progress, setProgress] = useState<Record<InkId, number>>({ swallow: 0, snake: 0 });
  const last = useRef<{ x: number; y: number } | null>(null);
  const drawing = ink[id];
  const done = inked.includes(id);
  const amount = done ? 1 : progress[id];

  const add = (by: number) => {
    if (done) return;
    const next = Math.min(1, amount + by);
    setProgress((p) => ({ ...p, [id]: next }));
    if (next >= 1) finishInk(id);
  };
  const rub = (e: PointerEvent) => {
    if (last.current) add(Math.hypot(e.clientX - last.current.x, e.clientY - last.current.y) / RUB);
    last.current = { x: e.clientX, y: e.clientY };
  };
  const stop = () => { last.current = null; };

  const shape = (
    <g transform={`rotate(${drawing.tilt} 50 50)`}>
      {drawing.body && <path className="ink-line" d={drawing.body} />}
      {drawing.tongue && <path className="ink-thin" d={drawing.tongue} />}
      <path className="ink-fill" d={drawing.fill} />
    </g>
  );
  return (
    <div className="bench">
      <div className="row">
        {(Object.keys(ink) as InkId[]).map((k) => (
          <button key={k} className={k === id ? 'sign' : 'sign quiet'} aria-pressed={k === id} onClick={() => setId(k)}>
            {ink[k].name}
          </button>
        ))}
      </div>
      <svg className="stencil" viewBox="-20 -4 140 108" aria-hidden style={{ '--ink-colour': drawing.colour } as CSSProperties}
        onPointerEnter={(e) => { last.current = { x: e.clientX, y: e.clientY }; }} onPointerMove={rub} onPointerLeave={stop} onPointerUp={stop}>
        <defs><clipPath id="wet"><rect x="-20" y="-4" width="140" height={108 * amount} /></clipPath></defs>
        <g className="ghost">{shape}</g>
        <g clipPath="url(#wet)">{shape}</g>
      </svg>
      <p aria-live="polite">
        {done ? `The ${drawing.name.toLowerCase()} is done. It is on my ${id === 'swallow' ? 'left' : 'right'} arm in colour now.` : `${Math.floor(amount * 10) * 10}% inked`}
      </p>
      {!done && <div className="row"><button className="sign" onClick={() => add(0.2)}>Add ink</button></div>}
    </div>
  );
}
