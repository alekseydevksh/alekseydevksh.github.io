'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Component, useCallback, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { industries, person, places } from '@/content/places';
import { startSound } from '@/game/sound';
import { useCity } from '@/game/store';
import { rides } from '@/game/world';
import { GymPanel } from './GymPanel';
import { Controls, controlsWanted, isTouch } from './Controls';
import { Question, Shirt, Speaker } from './icons';
import { MiniMap } from './MiniMap';
import { PlaceCard } from './PlaceCard';
import { Stick } from './Stick';
import { Tour } from './Tour';

const Scene = dynamic(() => import('@/game/Scene'), { ssr: false });

/** Without WebGL the start screen still works and leads to the classic version. */
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function City() {
  const { started, near, ride, nearRide, open, night, muted, accent, tour, start, startTour, enter, hop, toggleNight, toggleSound } = useCity();
  const [state, setState] = useState<'loading' | 'ready' | 'unsupported'>('loading');
  const [moved, setMoved] = useState(false);
  const [help, setHelp] = useState(false);
  const toggleHelp = useCallback(() => setHelp((shown) => {
    try { localStorage.setItem('controls', shown ? 'hidden' : 'shown'); } catch { /* private mode */ }
    return !shown;
  }), []);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    if (!canvas.getContext('webgl2')) return setState('unsupported');
    // Building signs are drawn on canvas, so the font has to be there first.
    document.fonts.load('800 100px "Bricolage Grotesque Variable"').finally(() => setState('ready'));
  }, []);

  useEffect(() => {
    if (!started) return;
    const done = () => setMoved(true);
    const timer = setTimeout(done, 7000);
    addEventListener('keydown', done);
    return () => { clearTimeout(timer); removeEventListener('keydown', done); };
  }, [started]);

  const style = accent ? ({ '--accent': accent } as CSSProperties) : undefined;
  return (
    <main className={tour === null ? 'city' : 'city touring'} style={style}>
      {state === 'ready' && (
        <SceneBoundary onFail={() => setState('unsupported')}><Scene /></SceneBoundary>
      )}
      {!started ? (
        <div className="start">
          <div>
            <h1>{person.name}</h1>
            <p><strong>{person.role}, {person.location}</strong></p>
            <p>{state === 'unsupported' ? 'The city needs WebGL, which this browser does not offer.' : `${person.summary} I turned my work into a small city.`}</p>
            <ul className="known" aria-label="Industries I have worked in">
              {industries.slice(0, 5).map((i) => <li key={i.name} style={{ '--board': i.colour } as CSSProperties}>{i.name}</li>)}
              <li>and {industries.length - 5} more</li>
            </ul>
            <div className="actions">
              {state !== 'unsupported' && (
                <button className="sign" onClick={() => { startSound(); start(); setHelp(controlsWanted()); }} disabled={state === 'loading'}>Walk into the city</button>
              )}
              {state !== 'unsupported' && (
                <button className="sign quiet" onClick={() => { startSound(); startTour(); }} disabled={state === 'loading'}>One-minute tour</button>
              )}
              <Link className="text-link" href="/classic">Read the classic CV version</Link>
            </div>
          </div>
        </div>
      ) : open === 'gym' ? (
        <GymPanel />
      ) : (
        <>
          <div className="hud-top">
            <div className="plate">
              <strong>{person.name}</strong>
              <Link className="text-link" href="/classic">Classic CV version</Link>
            </div>
            <div className="switches">
              <button className="sign quiet" aria-label={help ? 'Hide the controls' : 'Show the controls'} aria-expanded={help} onClick={(e) => { toggleHelp(); e.currentTarget.blur(); }}>
                <Question />
              </button>
              <button className="sign quiet" aria-label={night ? 'Switch to day' : 'Switch to night'} onClick={(e) => { toggleNight(); e.currentTarget.blur(); }}>
                <Shirt black={night} />
              </button>
              <button className="sign quiet" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={(e) => { toggleSound(); e.currentTarget.blur(); }}>
                <Speaker off={muted} />
              </button>
            </div>
          </div>
          <MiniMap />
          <Controls shown={help && !open && tour === null} onToggle={toggleHelp} />
          {tour === null ? <Stick /> : !open && <Tour />}
          {tour !== null ? null : !open && (near || ride !== null || nearRide !== null) ? (
            <div className="prompt">
              {(ride !== null || nearRide !== null) && (
                <button className="sign quiet" onClick={hop}>
                  {ride !== null ? `Leave the ${rides[ride].kind}` : `Ride the ${rides[nearRide!].kind}`}<kbd>F</kbd>
                </button>
              )}
              {near && <button className="sign" onClick={enter}>Open {places[near].name ?? places[near].sign.toLowerCase()}<kbd>E</kbd></button>}
            </div>
          ) : (
            !moved && !help && <p className="plate hint">{isTouch() ? 'Walk with the joystick, or tap where you want to go' : 'Walk with WASD, or press H to see all the keys'}</p>
          )}
          {open && <PlaceCard key={open} id={open} />}
        </>
      )}
    </main>
  );
}
