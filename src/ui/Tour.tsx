'use client';
import { CV_FILE, person, tour as stops } from '@/content/places';
import { useCity } from '@/game/store';

/** The short way for people with little time: six places, a few numbers and sentences each. */
export function Tour() {
  const { tour, moving, nextStop, endTour, enter } = useCity();
  if (tour === null) return null;
  const stop = stops[tour];
  const last = tour === stops.length - 1;
  return (
    <section className="tour plate" aria-label="Tour">
      <div className="tour-steps" aria-hidden>{stops.map((s, i) => <i key={s.place} className={i <= tour ? 'done' : ''} />)}</div>
      <div aria-live="polite">
        <h2>{stop.title}</h2>
        {stop.facts && (
          <ul className="facts">{stop.facts.map(([number, text]) => <li key={text}><b>{number}</b> {text}</li>)}</ul>
        )}
        <p>{stop.text}</p>
      </div>
      <div className="row">
        {last ? (
          <>
            <a className="sign small" href={`mailto:${person.email}`}>Write to me</a>
            <a className="sign quiet small" href={CV_FILE} target="_blank" rel="noreferrer">Download my CV</a>
          </>
        ) : (
          <>
            <button className="sign small" aria-disabled={moving} onClick={() => !moving && nextStop()}>{moving ? 'On the way' : 'Next stop'}</button>
            <button className="sign quiet small" aria-disabled={moving} onClick={() => !moving && enter()}>Look inside</button>
          </>
        )}
        <button className="plain" onClick={endTour}>{last ? 'Explore the city' : 'End the tour'}</button>
      </div>
    </section>
  );
}
