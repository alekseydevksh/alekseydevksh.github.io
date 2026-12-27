'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, type ComponentType, type CSSProperties } from 'react';
import { companies, links, places, projects, type CompanyId, type PlaceId, type ProjectId } from '@/content/places';
import { useCity } from '@/game/store';
import { buildings } from '@/game/world';
import { AiLab } from './games/AiLab';
import { Bank } from './games/Bank';
import { HelpDesk } from './games/HelpDesk';
import { Industries } from './games/Industries';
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

const games: Partial<Record<PlaceId | ProjectId, ComponentType>> = {
  arcade: SnakeGame,
  tattoo: Studio,
  underground: Underground,
  control: SpeedLab,
  travel: Travel,
  industries: Industries,
  team: TeamHouse,
  platform: PlatformFloors,
  workshop: AiLab,
  school: School,
  helpdesk: HelpDesk,
  stores: Stores,
  bank: Bank,
  pension: Pension,
  shops: Shops,
  everhour: OneHour,
  market: Market,
};
/** These cards already say everything themselves. */
const OWN_FACTS: (PlaceId | ProjectId)[] = ['platform', 'tattoo', 'travel'];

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
      className={id in companies ? 'card aside' : 'card'}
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
        <hgroup>
          <h2 id="place-title">{place.title}</h2>
          {place.role && <p>{place.role}</p>}
        </hgroup>
        <p>{place.lead}</p>
        {id in companies ? <Projects of={id as CompanyId} /> : (
          <>
            {Game && <Game />}
            {!OWN_FACTS.includes(id) && <Facts points={place.points} links={place.links} />}
          </>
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

/** The same plates as on the building. The chosen project also takes the roof. */
function Projects({ of }: { of: CompanyId }) {
  const { accent, picked, pick } = useCity();
  const list = companies[of].projects;
  const id = picked[of] ?? list[0];
  const project = projects[id];
  const Game = games[id];
  const choose = (p: ProjectId, plates: HTMLElement) => {
    pick(of, p);
    // On a small screen the text is below the fold, so bring the plates to the top.
    if (innerWidth <= 1000) plates.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  return (
    <>
      <div className="projects" role="group" aria-label="Projects">
        {list.map((p) => (
          <button key={p} aria-pressed={p === id} style={{ '--board': accent ?? projects[p].colour } as CSSProperties} onClick={(e) => choose(p, e.currentTarget.parentElement!)}>{projects[p].name}</button>
        ))}
      </div>
      <section key={id} className="project" aria-labelledby="project-title" style={{ '--accent': accent ?? project.colour } as CSSProperties}>
        <hgroup>
          <h3 id="project-title">{project.title}</h3>
          {project.role && <p>{project.role}</p>}
        </hgroup>
        <p>{project.lead}</p>
        {Game && <Game />}
        <Facts points={OWN_FACTS.includes(id) ? [] : project.points} links={project.links} stack={project.stack} />
      </section>
    </>
  );
}

function Facts({ points, links: more, stack }: { points: string[]; links?: { text: string; href: string }[]; stack?: string[] }) {
  return (
    <>
      {points.length > 0 && <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>}
      {stack && <ul className="built" aria-label="Built with">{stack.map((s) => <li key={s}>{s}</li>)}</ul>}
      {more && <p className="more">{more.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.text}</a>)}</p>}
    </>
  );
}
