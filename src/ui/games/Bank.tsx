'use client';
import { useCity } from '@/game/store';

export function Bank() {
  const { released, set } = useCity();
  return (
    <div className="bench bank">
      <button className="lever" role="switch" aria-checked={released} onClick={() => set({ released: !released })}>
        <i aria-hidden /><span>{released ? 'New interface' : 'Old interface'}</span>
      </button>
      <div className="vault">
        <div className="coins" aria-hidden>
          {Array.from({ length: 15 }, (_, i) => <i key={i} className={i < 10 || released ? '' : 'later'} style={{ transitionDelay: `${Math.max(0, i - 10) * 90}ms` }} />)}
        </div>
        <p aria-live="polite">{released ? 'Ten coins became fifteen: 50% more assets in the same bank.' : 'Ten coins stand for the assets before the redesign.'}</p>
      </div>
    </div>
  );
}
