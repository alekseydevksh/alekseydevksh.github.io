'use client';
import { useEffect } from 'react';

/** Each block is laid out like on the keyboard: one key on top, three below. */
const walk = [['W', 'A', 'S', 'D'], ['↑', '←', '↓', '→']];
const arrows: Record<string, string> = { '↑': 'Up arrow', '←': 'Left arrow', '↓': 'Down arrow', '→': 'Right arrow' };
const keyboard = [
  { keys: ['E'], does: 'Open a door' },
  { keys: ['M'], does: 'Large map' },
  { keys: ['F'], does: 'Ride a skateboard or scooter' },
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
      <dl className={isTouch() ? undefined : 'two'}>
        {!isTouch() && (
          <div>
            <dt className="pads">
              {walk.map((pad) => (
                <span className="pad" key={pad[0]}>{pad.map((k) => <kbd key={k} aria-label={arrows[k]}>{k}</kbd>)}</span>
              ))}
            </dt>
            <dd>Walk with WASD or the arrow keys</dd>
          </div>
        )}
        {(isTouch() ? touch : keyboard).map((c) => (
          <div key={c.does}><dt>{c.keys.map((k) => <kbd key={k}>{k}</kbd>)}</dt><dd>{c.does}</dd></div>
        ))}
      </dl>
    </section>
  );
}
