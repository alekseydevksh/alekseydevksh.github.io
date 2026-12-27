'use client';
import { useEffect, useState } from 'react';
import { useCity } from '@/game/store';

const line = [
  { name: 'Design', does: 'An agent reads the Figma design and its tokens.' },
  { name: 'Code', does: 'It writes the component, following our own AI skills.' },
  { name: 'Tests', does: 'Unit, visual and accessibility checks run on their own.' },
  { name: 'Review', does: '' },
];
const REVIEW = 3;
const STEP_MS = 1300;

/** Average days to deliver one component. */
const days = [
  { when: 'At first', text: '5–6', value: 5.5 },
  { when: 'With a design system', text: '2–3', value: 2.5 },
  { when: 'With AI on top', text: '1–1.5', value: 1.25 },
];

export function AiLab() {
  const { shipped, set } = useCity();
  const [step, setStep] = useState(shipped ? REVIEW : -1);
  const [state, setState] = useState<'draft' | 'missed' | 'fixed' | 'shipped'>(shipped ? 'shipped' : 'draft');
  const running = step >= 0 && step < REVIEW;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, step]);

  const text = step < 0 ? 'A new design has arrived: a card with a button.'
    : running ? line[step].does
    : { draft: 'The checks are green. Now it is your turn: would you ship it?', missed: 'Look again: the button is crooked and hard to read. A person has to see that.', fixed: 'The agent fixed it after your review.', shipped: 'Shipped. The agents were fast, and you made it right.' }[state];
  const again = () => { setStep(-1); setState('draft'); set({ shipped: false }); };

  return (
    <div className="bench">
      <ol className="line">
        {line.map((s, i) => <li key={s.name} className={i < step || state === 'shipped' ? 'done' : i === step ? 'now' : ''}>{s.name}<span>{i === REVIEW ? 'you' : 'agent'}</span></li>)}
      </ol>
      <p aria-live="polite">{text}</p>
      {step === REVIEW && (
        <div className={state === 'draft' || state === 'missed' ? 'sample broken' : 'sample'}>Weekend in the mountains <span>Book a room</span></div>
      )}
      <div className="row">
        {step < 0 && <button className="sign" onClick={() => setStep(0)}>Start the line</button>}
        {step === REVIEW && (state === 'draft' || state === 'missed') && (
          <>
            <button className="sign" onClick={() => setState('missed')}>Ship it</button>
            <button className="sign quiet" onClick={() => setState('fixed')}>Send it back</button>
          </>
        )}
        {step === REVIEW && state === 'fixed' && <button className="sign" onClick={() => { setState('shipped'); set({ shipped: true }); }}>Ship it</button>}
        {state === 'shipped' && <button className="sign quiet" onClick={again}>Build another</button>}
      </div>
      <div className="days">
        <strong>Days to deliver one component</strong>
        {days.map((d) => <p key={d.when}><span>{d.when}</span><i style={{ width: `${(d.value / 5.5) * 100}%` }} /><b>{d.text}</b></p>)}
      </div>
    </div>
  );
}
