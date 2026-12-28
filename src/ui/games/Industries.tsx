'use client';
import type { CSSProperties } from 'react';
import { industries } from '@/content/places';
import { useCity } from '@/game/store';

export function Industries() {
  const { industry, set } = useCity();
  const chosen = industry === null ? null : industries[industry];
  return (
    <div className="bench">
      <div className="boards" role="group" aria-label="Industries">
        {industries.map((item, i) => (
          <button key={item.name} aria-pressed={industry === i} style={{ '--board': item.colour } as CSSProperties} onClick={() => set({ industry: i })}>
            <svg viewBox="0 0 24 24" aria-hidden><path d={item.icon} fill="currentColor" fillRule="evenodd" /></svg>
            {item.name}
          </button>
        ))}
      </div>
      <p className="told" aria-live="polite">
        {chosen ? <><strong>{chosen.name}.</strong> {chosen.text}<br /><small>{chosen.where}</small></> : 'Pick an industry to see what I built. Its billboard on the building moves too.'}
      </p>
    </div>
  );
}
