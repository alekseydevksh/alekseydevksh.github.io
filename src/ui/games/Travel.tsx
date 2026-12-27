'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { countries, notes, pinOf, project, visited, type Region } from '@/content/travel';
import { useCity } from '@/game/store';

type View = 'world' | Region;
const views: Record<View, { label: string; box: [number, number, number, number] }> = {
  world: { label: 'World', box: [-130, -130, 320, 213] },
  europe: { label: 'Europe', box: [-32, -101, 92, 64] },
  asia: { label: 'Asia and Australia', box: [30, -66, 158, 118] },
  africa: { label: 'Africa', box: [-5, -40, 76, 55] },
};
const TINY = ['Malta', 'Luxembourg', 'Hong Kong', 'Singapore', 'San Marino', 'Vatican'];
const WARSAW = project([21, 52.2]);

const shapes = countries.map((c) => ({
  name: c.name,
  pin: project(pinOf(c)),
  path: c.rings.map((ring) => `M${ring.map((p) => project(p).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`).join(''),
}));
const mine = shapes.filter((s) => s.name in visited).sort((a, b) => a.name.localeCompare(b.name));

/** A flight bends up a little, more on longer trips. */
function route([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const bend = Math.hypot(x2 - x1, y2 - y1) * 0.22;
  return `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - bend} ${x2} ${y2}`;
}

export function Travel() {
  const { stamped, stamp } = useCity();
  const [view, setView] = useState<View>('world');
  const [trip, setTrip] = useState<{ from: [number, number]; to: (typeof mine)[number] } | null>(null);
  const [landed, setLanded] = useState(true);
  const line = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const box = views[view].box;
  const unit = box[2] / 100;

  const fly = (name: string) => {
    const to = mine.find((c) => c.name === name)!;
    if (trip?.to === to) return;
    setTrip({ from: trip ? trip.to.pin : WARSAW, to });
    setLanded(false);
  };

  useEffect(() => {
    if (!trip) return;
    const path = line.current!;
    const length = path.getTotalLength();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const time = still ? 1 : 600 + Math.min(length * 9, 1200);
    const start = performance.now();
    let frame = 0;
    const move = (now: number) => {
      const t = Math.min(Math.max((now - start) / time, 0), 1);
      const at = path.getPointAtLength(length * t);
      const back = path.getPointAtLength(Math.max(length * t - 0.5, 0));
      const ahead = path.getPointAtLength(Math.min(length * t + 0.5, length));
      const angle = (Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI + 90;
      plane.current?.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${angle})`);
      path.style.strokeDasharray = `${length * t} ${length}`;
      if (t < 1) frame = requestAnimationFrame(move);
      else { setLanded(true); stamp(trip.to.name); }
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [trip, stamp]);

  const list = mine.filter((c) => view === 'world' || visited[c.name] === view);
  return (
    <div className="bench travel">
      <div className="tabs" role="group" aria-label="Part of the map">
        {(Object.keys(views) as View[]).map((v) => (
          <button key={v} aria-pressed={v === view} onClick={() => setView(v)}>{views[v].label}</button>
        ))}
      </div>
      <svg className="atlas" viewBox={box.join(' ')} preserveAspectRatio="xMidYMid slice" aria-hidden>
        {shapes.map((c) => (
          <path key={c.name} d={c.path} className={stamped.includes(c.name) ? 'been stamped' : c.name in visited ? 'been' : undefined}
            onClick={c.name in visited ? () => fly(c.name) : undefined}>
            <title>{c.name}</title>
          </path>
        ))}
        {/* Too small to see or hit on their own. */}
        {mine.filter((c) => TINY.includes(c.name)).map((c) => (
          <circle key={c.name} className={stamped.includes(c.name) ? 'been stamped' : 'been'} cx={c.pin[0]} cy={c.pin[1]} r={unit} onClick={() => fly(c.name)} />
        ))}
        {trip && <path ref={line} className="route" style={{ strokeWidth: unit * 0.55 }} d={route(trip.from, trip.to.pin)} />}
        {trip && (
          <g ref={plane} transform={`translate(${trip.from.join(' ')})`}>
            <path className="plane" transform={`scale(${unit})`} d="M0 -4L0.8 -1L4 1V2L0.8 1.2L0.5 3L1.6 3.9V4.6L0 4.2L-1.6 4.6V3.9L-0.5 3L-0.8 1.2L-4 2V1L-0.8 -1Z" />
          </g>
        )}
      </svg>
      <p aria-live="polite">
        {!trip ? `${mine.length} countries on the map. Pick one and fly there.`
          : landed ? <><strong>{trip.to.name}.</strong> {notes[trip.to.name] ?? `Stamp number ${stamped.indexOf(trip.to.name) + 1}.`}</>
          : `Flying to ${trip.to.name}`}
      </p>
      <div className="stamps" role="group" aria-label="Countries">
        {list.map((c) => (
          <button key={c.name} className={stamped.includes(c.name) ? 'done' : undefined} onClick={() => fly(c.name)}
            aria-label={stamped.includes(c.name) ? `${c.name}, stamped` : c.name}>{c.name}</button>
        ))}
      </div>
    </div>
  );
}
