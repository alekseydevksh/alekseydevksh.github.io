'use client';
import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { platformTabs } from '@/content/places';
import { FLOORS, tokens, useCity } from '@/game/store';

export function PlatformFloors() {
  const [active, setActive] = useState(0);
  const tab = platformTabs[active];
  const move = (e: KeyboardEvent<HTMLButtonElement>) => {
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    const next = (active + by + platformTabs.length) % platformTabs.length;
    setActive(next);
    (e.currentTarget.parentElement!.children[next] as HTMLElement).focus();
  };
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Parts of the project">
        {platformTabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={i === active} aria-controls="floor-panel" tabIndex={i === active ? 0 : -1} onKeyDown={move} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <div id="floor-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="panel">
        <p>{tab.lead}</p>
        {tab.id === 'migration' && <Migration />}
        {tab.id === 'system' && <TokenPicker />}
        <ul>{tab.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </>
  );
}

function Migration() {
  const { floors, migrate } = useCity();
  const done = floors.filter(Boolean).length;
  return (
    <div>
      <div className="floors">
        {floors.map((moved, i) => ({ moved, i })).reverse().map(({ moved, i }) => (
          <button key={i} className={moved ? 'floor new' : 'floor'} aria-pressed={moved} onClick={() => migrate(i)}>
            Floor {i + 1}<span>{moved ? 'Next.js' : 'FreeMarker'}</span>
          </button>
        ))}
      </div>
      <p className="status" aria-live="polite">
        {done === FLOORS ? 'All floors moved. You can switch the old stack off.' : `${done} of ${FLOORS} floors moved`}
      </p>
    </div>
  );
}

function TokenPicker() {
  const { accent, setAccent } = useCity();
  return (
    <div className="tokens" role="group" aria-label="City colour">
      {tokens.map((t) => (
        <button key={t.name} aria-pressed={accent === t.value} style={{ '--swatch': t.value } as CSSProperties} onClick={() => setAccent(t.value)}>
          {t.name}
        </button>
      ))}
    </div>
  );
}
