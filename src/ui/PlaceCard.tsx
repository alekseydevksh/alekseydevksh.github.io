'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import { links, places, type PlaceId } from '@/content/places';
import { useCity } from '@/game/store';
import { buildings } from '@/game/world';
import { Bank } from './games/Bank';
import { Cafe } from './games/Cafe';
import { HelpDesk } from './games/HelpDesk';
import { Market } from './games/Market';
import { OneHour } from './games/OneHour';
import { Pension } from './games/Pension';
import { School } from './games/School';
import { Shops } from './games/Shops';
import { SpeedLab } from './games/SpeedLab';
import { Stores } from './games/Stores';
import { TeamHouse } from './games/TeamHouse';
import { Underground } from './games/Underground';
import { PlatformFloors } from './PlatformFloors';
import { SnakeGame } from './SnakeGame';
import { Studio } from './Studio';

/** The outlines of every country are heavy, so they load with the card. */
const Travel = dynamic(() => import('./games/Travel').then((m) => m.Travel), { ssr: false });

const games: Partial<Record<PlaceId, ComponentType>> = {
  platform: PlatformFloors,
  workshop: Review,
  arcade: SnakeGame,
  tattoo: Studio,
  market: Market,
  underground: Underground,
  school: School,
  bank: Bank,
  shops: Shops,
  control: SpeedLab,
  travel: Travel,
  everhour: OneHour,
  cafe: Cafe,
  team: TeamHouse,
  helpdesk: HelpDesk,
  pension: Pension,
  stores: Stores,
};
/** These cards already say everything themselves. */
const OWN_FACTS: PlaceId[] = ['platform', 'tattoo', 'travel'];

export function PlaceCard({ id }: { id: PlaceId }) {
  const { accent, close } = useCity();
  const ref = useRef<HTMLDialogElement>(null);
  const place = places[id];
  const Game = games[id];
  const own = buildings.find((b) => b.place === id)!.trim;

  // A native modal dialog gives us the focus trap, Escape and focus return for free.
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={id === 'platform' ? 'card aside' : 'card'}
      aria-labelledby="place-title"
      style={{ '--accent': accent ?? own } as CSSProperties}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === ref.current && close()}
    >
      <header>
        {place.sign}
        <button onClick={close}>Close</button>
      </header>
      <div className="card-body">
        <h2 id="place-title">{place.title}</h2>
        <p>{place.lead}</p>
        {Game && <Game />}
        {!OWN_FACTS.includes(id) && place.points.length > 0 && <ul>{place.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        {place.links && (
          <p className="more">{place.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.text}</a>)}</p>
        )}
        {id === 'post' && (
          <ul className="contacts">
            {links.map((l) => <li key={l.label}><span>{l.label}</span><a href={l.href}>{l.text}</a></li>)}
          </ul>
        )}
      </div>
    </dialog>
  );
}

function Review() {
  const [stage, setStage] = useState<'idle' | 'draft' | 'missed' | 'fixed' | 'shipped'>('idle');
  const text = {
    idle: 'The robot is waiting for a blueprint: one card with a button.',
    draft: 'First draft. Would you ship it?',
    missed: 'Look again: the button is crooked and nobody can read it.',
    fixed: 'Second draft, after your review.',
    shipped: 'Shipped. The robot was fast, and you made it right.',
  }[stage];
  return (
    <div className="bench">
      <p aria-live="polite">{text}</p>
      {stage !== 'idle' && (
        <div className={stage === 'draft' || stage === 'missed' ? 'sample broken' : 'sample'}>
          Weekend in the mountains <span>Book a room</span>
        </div>
      )}
      <div className="row">
        {stage === 'idle' && <button className="sign" onClick={() => setStage('draft')}>Hand over the blueprint</button>}
        {(stage === 'draft' || stage === 'missed') && (
          <>
            <button className="sign" onClick={() => setStage('fixed')}>Send it back</button>
            <button className="sign quiet" onClick={() => setStage('missed')}>Ship it</button>
          </>
        )}
        {stage === 'fixed' && <button className="sign" onClick={() => setStage('shipped')}>Ship it</button>}
        {stage === 'shipped' && <button className="sign quiet" onClick={() => setStage('idle')}>Build another</button>}
      </div>
    </div>
  );
}
