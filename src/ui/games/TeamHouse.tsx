'use client';
import { useState } from 'react';
import { mentoring } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function TeamHouse() {
  const { mentored, set } = useCity();
  const [step, setStep] = useState(mentored ? mentoring.length : 0);
  const [wrong, setWrong] = useState(false);
  const now = mentoring[step];
  const good = () => {
    setWrong(false);
    setStep(step + 1);
    if (step + 1 === mentoring.length) set({ mentored: true });
  };
  const answers = now && [
    <button key="good" className="sign quiet" onClick={good}>{now.good}</button>,
    <button key="bad" className="sign quiet" onClick={() => setWrong(true)}>{now.bad}</button>,
  ];
  return (
    <div className="bench">
      <div className="steps" aria-hidden>{mentoring.map((m, i) => <i key={m.ask} className={i < step ? 'done' : ''} />)}</div>
      <p aria-live="polite">{!now ? 'They work with clients on their own now. Look how high they stand.' : wrong ? now.wrong : now.ask}</p>
      {/* The right answer is not always the first one. */}
      <div className="row">{answers ? (step % 2 ? answers : answers.reverse()) : <button className="sign quiet" onClick={() => { setStep(0); set({ mentored: false }); }}>Meet the next juniors</button>}</div>
    </div>
  );
}
