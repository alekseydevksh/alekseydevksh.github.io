'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Component, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { person, places } from '@/content/places';
import { startSound } from '@/game/sound';
import { useCity } from '@/game/store';
import { rides } from '@/game/world';
import { GymPanel } from './GymPanel';
import { Shirt, Speaker } from './icons';
import { MiniMap } from './MiniMap';
import { PlaceCard } from './PlaceCard';
import { Stick } from './Stick';

const Scene = dynamic(() => import('@/game/Scene'), { ssr: false });

/** Without WebGL the start screen still works and leads to the classic version. */
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function City() {
  const { started, near, ride, nearRide, open, night, muted, accent, start, enter, hop, toggleNight, toggleSound } = useCity();
  const [state, setState] = useState<'loading' | 'ready' | 'unsupported'>('loading');
  const [moved, setMoved] = useState(false);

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
    <main className="city" style={style}>
      {state === 'ready' && (
        <SceneBoundary onFail={() => setState('unsupported')}><Scene /></SceneBoundary>
      )}
      {!started ? (
        <div className="start">
          <div>
            <h1>{person.name}</h1>
            <p><strong>{person.role}, {person.location}</strong></p>
            <p>{state === 'unsupported' ? 'The city needs WebGL, which this browser does not offer.' : 'I turned my work into a small city. Walk around and open the doors.'}</p>
            <div className="actions">
              {state !== 'unsupported' && (
                <button className="sign" onClick={() => { startSound(); start(); }} disabled={state === 'loading'}>Walk into the city</button>
              )}
              <Link className="text-link" href="/classic">Read the classic version</Link>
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
              <Link className="text-link" href="/classic">Classic version</Link>
            </div>
            <div className="switches">
              <button className="sign quiet" aria-label={night ? 'Switch to day' : 'Switch to night'} onClick={(e) => { toggleNight(); e.currentTarget.blur(); }}>
                <Shirt black={night} />
              </button>
              <button className="sign quiet" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={(e) => { toggleSound(); e.currentTarget.blur(); }}>
                <Speaker off={muted} />
              </button>
            </div>
          </div>
          <MiniMap />
          <Stick />
          {!open && (near || ride !== null || nearRide !== null) ? (
            <div className="prompt">
              {(ride !== null || nearRide !== null) && (
                <button className="sign quiet" onClick={hop}>
                  {ride !== null ? `Leave the ${rides[ride].kind}` : `Ride the ${rides[nearRide!].kind}`}<kbd>F</kbd>
                </button>
              )}
              {near && <button className="sign" onClick={enter}>Open {places[near].name ?? places[near].sign.toLowerCase()}<kbd>E</kbd></button>}
            </div>
          ) : (
            !moved && <p className="plate hint">Walk with WASD, the arrow keys, or tap where you want to go. Press M for the map</p>
          )}
          {open && <PlaceCard key={open} id={open} />}
        </>
      )}
    </main>
  );
}
