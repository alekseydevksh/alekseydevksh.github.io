'use client';
import type { CSSProperties } from 'react';
import { useCity } from '@/game/store';

const designs = [
  { name: 'Square', radius: '0' },
  { name: 'Rounded', radius: '0.45rem' },
  { name: 'Pill', radius: '2rem' },
];
/** Before the design system every store had its own idea of a button. */
const before = [
  { radius: '0', look: '#b8452f' }, { radius: '1.2rem 0', look: '#5b6bc0' }, { radius: '2rem', look: '#8a6a1c' },
  { radius: '0.3rem', look: '#7a4fb0' }, { radius: '0 1rem 1rem 0', look: '#2f7a4f' }, { radius: '0.8rem', look: '#a03a6c' },
];

export function Stores() {
  const { storeButton, set } = useCity();
  const shared = designs.find((d) => d.name === storeButton);
  return (
    <div className="bench">
      <div className="branches" aria-hidden>
        {before.map((b, i) => (
          <div key={i} className="branch">
            Store {i + 1}
            <b style={{ borderRadius: shared?.radius ?? b.radius, '--look': shared ? 'var(--accent)' : b.look } as CSSProperties}>Order</b>
          </div>
        ))}
      </div>
      <div className="tabs" role="group" aria-label="Button design">
        {designs.map((d) => <button key={d.name} aria-pressed={storeButton === d.name} onClick={() => set({ storeButton: d.name })}>{d.name}</button>)}
      </div>
      <p aria-live="polite">{shared ? 'One change, and every store has it.' : 'Six stores, six different buttons.'}</p>
    </div>
  );
}
