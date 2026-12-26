'use client';
import { useEffect, useRef, useState } from 'react';
import { judgeHour, minutesAt } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function OneHour() {
  const set = useCity((s) => s.set);
  const [started, setStarted] = useState<number | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);
  const hand = useRef<SVGGElement>(null);

  useEffect(() => {
    if (started === null) return;
    let frame = 0;
    const move = () => {
      const now = minutesAt(performance.now() - started);
      hand.current!.setAttribute('transform', `rotate(${now * 6} 50 50)`);
      // The last part has to be felt, not seen.
      hand.current!.style.opacity = now > 40 ? '0' : '1';
      frame = requestAnimationFrame(move);
    };
    move();
    return () => cancelAnimationFrame(frame);
  }, [started]);

  const press = () => {
    if (started === null) {
      setMinutes(null);
      return setStarted(performance.now());
    }
    const result = minutesAt(performance.now() - started);
    setStarted(null);
    setMinutes(result);
    hand.current!.setAttribute('transform', `rotate(${result * 6} 50 50)`);
    hand.current!.style.opacity = '1';
    if (judgeHour(result).ok) set({ tracked: true });
  };

  return (
    <div className="bench hour">
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="#fff" stroke="#22272f" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 9V15" stroke="#22272f" strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30} 50 50)`} />)}
        <g ref={hand}><path d="M50 56V18" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" /></g>
        <circle cx="50" cy="50" r="4" fill="#22272f" />
      </svg>
      <div>
        <p aria-live="polite">
          {started !== null ? 'The hand hides after 40 minutes. Keep counting.' : minutes === null ? 'One hour lasts six seconds here.' : <><strong>{Math.round(minutes)} minutes.</strong> {judgeHour(minutes).text}</>}
        </p>
        <button className="sign" onClick={press}>{started !== null ? 'Stop' : minutes === null ? 'Start the clock' : 'Try again'}</button>
      </div>
    </div>
  );
}
