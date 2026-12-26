'use client';
import { useMemo, useState } from 'react';
import { flow, startPipes, type PipeShape } from '@/game/puzzles';
import { useCity } from '@/game/store';

const paths: Record<PipeShape, string> = { I: 'M50 0V100', L: 'M50 0V50H100', X: 'M50 0V100M0 50H100' };

export function Underground() {
  const { piped, set } = useCity();
  const [pipes, setPipes] = useState(startPipes);
  const { wet, solved } = useMemo(() => flow(pipes), [pipes]);

  const turn = (at: number) => {
    // Turns keep counting up, so the pipe always rotates forwards.
    const next = pipes.map((p, i) => (i === at ? { ...p, turns: p.turns + 1 } : p));
    setPipes(next);
    if (flow(next).solved) set({ piped: true });
  };
  return (
    <div className="bench">
      <div className="pipes-row">
        <span className="end wet">Data</span>
        <div className="pipes">
          {pipes.map((p, i) =>
            p.name ? (
              <div key={i} className={wet[i] ? 'pipe node wet' : 'pipe node'}>{p.name}</div>
            ) : (
              <button key={i} className={wet[i] ? 'pipe wet' : 'pipe'} disabled={solved} onClick={() => turn(i)}
                aria-label={`Row ${Math.floor(i / 4) + 1}, column ${(i % 4) + 1}, ${p.shape === 'I' ? 'straight' : 'corner'} pipe, ${wet[i] ? 'has data' : 'dry'}. Turn`}>
                <svg viewBox="0 0 100 100" aria-hidden style={{ rotate: `${p.turns * 90}deg` }}><path d={paths[p.shape]} /></svg>
              </button>
            ),
          )}
        </div>
        <span className={solved ? 'end out wet' : 'end out'}>Screen</span>
      </div>
      <p aria-live="polite">
        {solved ? 'Data is on the screen. The pipes on the roof are running too.' : piped ? 'You solved it before. Once more?' : 'Tap a pipe to turn it. Go through all three named stops.'}
      </p>
      {solved && <div className="row"><button className="sign quiet" onClick={() => setPipes(startPipes)}>Mix the pipes again</button></div>}
    </div>
  );
}
