'use client';
import { useEffect } from 'react';

const keyboard = [
  { keys: ['W', 'A', 'S', 'D'], does: 'Walk, or use the arrow keys' },
  { keys: ['E'], does: 'Open a door' },
  { keys: ['F'], does: 'Ride a skateboard or scooter' },
  { keys: ['M'], does: 'Large map' },
  { keys: ['H'], does: 'Hide or show this list' },
];
const touch = [
  { keys: ['Joystick'], does: 'Walk, or tap the ground' },
  { keys: ['Yellow ring'], does: 'Stand on it to open a door' },
  { keys: ['Small map'], does: 'Tap it to see the city' },
];

export const isTouch = () => matchMedia('(pointer: coarse)').matches;
/** Open on the first visit with a keyboard. On a phone it would cover the city. */
export const controlsWanted = () => {
  try { return !isTouch() && localStorage.getItem('controls') !== 'hidden'; } catch { return true; }
};

export function Controls({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code === 'KeyH' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector('dialog[open]')) onToggle();
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [onToggle]);
  if (!shown) return null;
  return (
    <section className="controls plate" id="controls" aria-label="Controls">
      <dl>
        {(isTouch() ? touch : keyboard).map((c) => (
          <div key={c.does}><dt>{c.keys.map((k) => <kbd key={k}>{k}</kbd>)}</dt><dd>{c.does}</dd></div>
        ))}
      </dl>
    </section>
  );
}
