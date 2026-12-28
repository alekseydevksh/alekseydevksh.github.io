'use client';
import { useState } from 'react';
import { WEEKS, features, planMvp, type FeatureId } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function School() {
  const { launched, set } = useCity();
  const [picked, setPicked] = useState<FeatureId[]>([]);
  const [verdict, setVerdict] = useState('');
  const plan = planMvp(picked);
  const toggle = (id: FeatureId) => {
    setVerdict('');
    setPicked((p) => (p.includes(id) ? p.filter((f) => f !== id) : [...p, id]));
  };
  const launch = () => {
    setVerdict(plan.verdict);
    if (plan.ok) set({ launched: true });
  };
  return (
    <div className="bench">
      <div className="picks" role="group" aria-label="Features">
        {features.map((f) => (
          <button key={f.id} aria-pressed={picked.includes(f.id)} onClick={() => toggle(f.id)}>
            {f.name}<span>{f.weeks} {f.weeks === 1 ? 'week' : 'weeks'}</span>
          </button>
        ))}
      </div>
      <div className={plan.weeks > WEEKS ? 'budget over' : 'budget'} aria-hidden>
        <i style={{ width: `${Math.min(100, (plan.weeks / WEEKS) * 100)}%` }} />
      </div>
      <p aria-live="polite"><strong>{plan.weeks} of {WEEKS} weeks.</strong> {verdict || (launched ? 'Your platform is live. Try another plan.' : 'The weeks per feature are invented. The 4-month deadline was real.')}</p>
      <div className="row"><button className="sign" onClick={launch}>Launch</button></div>
    </div>
  );
}
