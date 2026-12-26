import type { Metadata } from 'next';
import Link from 'next/link';
import { districts, industries, links, person, places, skills } from '@/content/places';

export const metadata: Metadata = { title: `${person.name}, classic version` };

const work = districts
  .filter((d) => d.id !== 'hobbies')
  .map((d) => ({ ...d, name: d.id === 'hello' ? 'About' : d.name, places: d.places.filter((id) => places[id].points.length > 0) }));

export default function Classic() {
  return (
    <main className="classic">
      <Link className="text-link" href="/">Go to the city</Link>
      <h1>{person.name}</h1>
      <p className="classic-role">{person.role}, {person.location}</p>
      <p>{person.summary}</p>
      {work.map((d) => (
        <section key={d.id}>
          <h2>{d.name}</h2>
          {d.places.map((id) => (
            <div key={id}>
              <h3>{id === 'platform' ? places[id].lead : places[id].title}</h3>
              <ul>{places[id].points.map((p) => <li key={p}>{p}</li>)}</ul>
              {places[id].links && <p className="more">{places[id].links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}</p>}
            </div>
          ))}
        </section>
      ))}
      <section>
        <h2>Industries</h2>
        <ul>{industries.map((i) => <li key={i.name}><strong>{i.name}</strong> ({i.where}). {i.text}</li>)}</ul>
      </section>
      <section>
        <h2>Stack</h2>
        <p>{skills.map((s) => s.name).join(', ')}</p>
      </section>
      <section>
        <h2>Hobbies</h2>
        <ul>{[...places.gym.points, ...places.tattoo.points, ...places.travel.points].map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
      <section>
        <h2>Contact</h2>
        <ul className="contacts">
          {links.map((l) => <li key={l.label}><span>{l.label}</span> <a href={l.href}>{l.text}</a></li>)}
        </ul>
      </section>
    </main>
  );
}
