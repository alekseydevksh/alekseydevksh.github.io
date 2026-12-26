'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { GOOD_LOAD, fixes, loadTime } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function SpeedLab() {
  const { fixed, toggleFix } = useCity();
  const seconds = loadTime(fixed);
  const [run, setRun] = useState(0);
  const has = (id: (typeof fixes)[number]['id']) => fixed.includes(id);
  const all = fixed.length === fixes.length;
  return (
    <div className="bench">
      <Preview key={`${seconds}-${run}`} seconds={seconds} contrast={has('contrast')} alt={has('alt')} />
      <div className="picks" role="group" aria-label="Fixes">
        {fixes.map((f) => (
          <button key={f.id} aria-pressed={has(f.id)} onClick={() => toggleFix(f.id)}>{f.name}</button>
        ))}
      </div>
      <p aria-live="polite">
        <strong>Loads in {seconds.toFixed(1)} s.</strong>{' '}
        {all ? 'Fast, readable, and it makes sense without a screen.' : seconds < GOOD_LOAD ? 'Fast enough. Can everybody use it?' : 'Too slow: good is under 2.5 s.'} The timings here are a simulation.
      </p>
      <div className="row"><button className="sign quiet" onClick={() => setRun(run + 1)}>Load it again</button></div>
    </div>
  );
}

function Preview({ seconds, contrast, alt }: { seconds: number; contrast: boolean; alt: boolean }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), seconds * 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return (
    <div className="preview" style={{ '--load': `${seconds}s` } as CSSProperties}>
      <i className="loading" aria-hidden />
      {ready ? (
        <svg viewBox="0 0 120 70" role="img" aria-label={alt ? 'A cabin by a lake at sunrise' : 'image 4071'}>
          <path d="M0 0H120V70H0Z" fill="#f6c795" /><circle cx="88" cy="34" r="11" fill="#fff0cf" />
          <path d="M0 44L30 18L58 44L80 28L120 46V52H0Z" fill="#6d7f9b" /><path d="M0 50H120V70H0Z" fill="#5a9fb8" />
          <path d="M22 38L36 28L50 38V52H22Z" fill="#7a4a30" /><path d="M32 42H40V52H32Z" fill="#ffd58a" />
        </svg>
      ) : <div className="blank" />}
      <div className={contrast ? 'copy' : 'copy faint'}>
        {ready ? <><b>Lake cabin</b><span>Two nights, sauna included</span></> : <><em /><em /></>}
        <small>Screen reader: “{ready ? (alt ? 'A cabin by a lake at sunrise' : 'image 4071') : 'loading'}”</small>
      </div>
    </div>
  );
}
