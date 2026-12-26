'use client';
import { useEffect, useRef, useState } from 'react';
import { exercises, type Exercise } from '@/game/lifts';
import { play } from '@/game/sound';
import { live, useCity } from '@/game/store';

const SET = 5;
const MAX_PLATES = 4;

export function GymPanel() {
  const { exercise, plates, setExercise, setPlates, close } = useCity();
  const [reps, setReps] = useState(0);
  const [message, setMessage] = useState('Press when the marker is in the green.');
  const marker = useRef<HTMLSpanElement>(null);
  const lift = useRef<HTMLButtonElement>(null);
  const position = useRef(0);
  // Every plate makes the green zone narrower.
  const zone = 0.34 - plates * 0.045;

  useEffect(() => {
    lift.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); live.rep = null; };
  }, [close]);

  useEffect(() => {
    let frame = 0;
    const speed = 0.75 + plates * 0.13;
    const run = (now: number) => {
      if (!live.rep) position.current = (Math.sin((now / 1000) * speed * Math.PI) + 1) / 2;
      if (marker.current) marker.current.style.left = `${position.current * 100}%`;
      frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [plates]);

  const go = () => {
    if (live.rep) return;
    const good = Math.abs(position.current - 0.5) <= zone / 2;
    live.rep = { at: performance.now(), good };
    play(good ? 'thud' : 'close');
    if (!good) return setMessage('No rep. Wait for the green.');
    const next = reps + 1;
    setReps(next % SET);
    if (next < SET) return setMessage('Good rep.');
    if (plates < MAX_PLATES) {
      // Load the bar only after it is back on the floor.
      setTimeout(() => setPlates(plates + 1), exercises[exercise].ms);
      setMessage('Set done. It gets heavier now.');
    } else setMessage('Heaviest set done. Now 1 km of running. Just kidding.');
  };

  const choose = (next: Exercise) => {
    live.rep = null;
    setExercise(next);
    setPlates(1);
    setReps(0);
    setMessage('Press when the marker is in the green.');
    lift.current?.focus();
  };

  return (
    <section className="gym" aria-label="Gym">
      <button className="sign quiet gym-exit" onClick={close}>Back to the city</button>
      <div className="gym-panel">
        <div className="tabs" role="group" aria-label="Exercise">
          {(Object.keys(exercises) as Exercise[]).map((k) => (
            <button key={k} aria-pressed={k === exercise} onClick={() => choose(k)}>{exercises[k].label}</button>
          ))}
        </div>
        <div className="gym-body">
          <div className="meter" aria-hidden>
            <i style={{ width: `${zone * 100}%` }} />
            <span ref={marker} />
          </div>
          <div className="gym-row">
            <p aria-live="polite"><strong>{reps} of {SET} reps</strong><br />{message}</p>
            <button ref={lift} className="sign" onClick={go}>Lift</button>
          </div>
        </div>
      </div>
    </section>
  );
}
