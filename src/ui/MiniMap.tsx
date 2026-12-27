'use client';
import { useEffect, useRef, useState } from 'react';
import { districts, placeOrder, places } from '@/content/places';
import { live, useCity } from '@/game/store';
import { POND, ROADS_Z, ROAD_HALF, WALK_HALF, YARD, buildings, containers, districtAreas, districtAt, doors, trees } from '@/game/world';

const CITY = { x: -35.4, z: -22.7, w: 70.8, h: 82 };
/** The small map shows the part around the player, the large one shows everything. */
const NEAR = { w: 46, h: 36 };
const EDGE = 1.9;
const spots = doors.map((d) => ({ ...d, z: d.z + 0.4 }));

export function MiniMap() {
  const { visited, accent } = useCity();
  const [large, setLarge] = useState(false);
  const [here, setHere] = useState(() => districtAt(live.pos));
  const me = useRef<SVGGElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const boards = useRef<(SVGRectElement | null)[]>([]);
  const pins = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const follow = () => {
      const angle = 180 - (live.heading * 180) / Math.PI;
      me.current?.setAttribute('transform', `translate(${live.pos.x} ${live.pos.z}) rotate(${angle})`);
      const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
      const view = large ? CITY : {
        ...NEAR,
        x: clamp(live.pos.x - NEAR.w / 2, CITY.x, CITY.x + CITY.w - NEAR.w),
        z: clamp(live.pos.z - NEAR.h / 2, CITY.z, CITY.z + CITY.h - NEAR.h),
      };
      svg.current?.setAttribute('viewBox', `${view.x} ${view.z} ${view.w} ${view.h}`);
      // Places outside the small map wait at its edge, so there is always somewhere to go.
      spots.forEach((s, i) => {
        pins.current[i]?.setAttribute('cx', String(clamp(s.x, view.x + EDGE, view.x + view.w - EDGE)));
        pins.current[i]?.setAttribute('cy', String(clamp(s.z, view.z + EDGE, view.z + view.h - EDGE)));
      });
      live.rides.forEach((r, i) => boards.current[i]?.setAttribute('transform', `translate(${r.x} ${r.z}) rotate(-25)`));
      setHere(districtAt(live.pos));
      frame = requestAnimationFrame(follow);
    };
    follow();
    const key = (e: KeyboardEvent) => {
      if (e.code === 'KeyM' && !useCity.getState().open) setLarge((v) => !v);
    };
    addEventListener('keydown', key);
    return () => { cancelAnimationFrame(frame); removeEventListener('keydown', key); };
  }, [large]);

  const count = `${visited.length} of ${placeOrder.length} places visited`;
  return (
    <button
      className={large ? 'map large' : 'map'}
      aria-label={`City map, ${count}. ${large ? 'Make it smaller' : 'Make it larger'}`}
      aria-expanded={large}
      onClick={(e) => { setLarge(!large); e.currentTarget.blur(); }}
    >
      <svg ref={svg} viewBox={large ? `${CITY.x} ${CITY.z} ${CITY.w} ${CITY.h}` : `0 0 ${NEAR.w} ${NEAR.h}`} aria-hidden>
        <rect x={CITY.x} y={CITY.z} width={CITY.w} height={CITY.h} fill="#9cc274" />
        <rect x={YARD.x - YARD.w / 2} y={YARD.z - YARD.d / 2} width={YARD.w} height={YARD.d} fill="#bab5a9" />
        {[WALK_HALF, ROAD_HALF].map((half) => (
          <g key={half} fill={half === ROAD_HALF ? '#6b6e78' : '#ddd5c5'}>
            {ROADS_Z.map((z) => <rect key={z} x={CITY.x} y={z - half} width={CITY.w} height={half * 2} />)}
            <rect x={-half} y={CITY.z} width={half * 2} height={CITY.h} />
          </g>
        ))}
        <rect x={POND.x - POND.w / 2} y={POND.z - POND.d / 2} width={POND.w} height={POND.d} rx="1" fill="#5cb3cf" />
        {trees.map((t) => <circle key={`${t.x}${t.z}`} cx={t.x} cy={t.z} r="1.2" fill="#5a9150" />)}
        {containers.map((c) => <rect key={c.x} x={c.x - c.w / 2} y={c.z - c.d / 2} width={c.w} height={c.d} rx="0.3" fill={c.colours[1]} />)}
        {large && districts.map((d) => {
          const a = districtAreas[d.id];
          const top = a.z - a.d / 2;
          return (
            <g key={d.id} fill={d.colour}>
              <rect x={a.x - a.w / 2} y={top} width={a.w} height={a.d} rx="1.4" fill="#fffaf0" fillOpacity="0.72" />
              <rect x={a.x - a.w / 2} y={top} width={a.w} height={a.d} rx="1.4" fillOpacity="0.25" stroke={d.colour} strokeWidth="0.6" />
              <text x={a.x} y={top + 3.4} className="district-name">{d.name}</text>
              <text x={a.x} y={top + 5.5} className="district-text">{d.text}</text>
            </g>
          );
        })}
        {buildings.map((b) => (
          <g key={b.id}>
            <rect x={b.x - b.w / 2} y={b.z - b.d / 2} width={b.w} height={b.d} rx="0.7" fill={accent ?? b.trim} stroke="#22272f" strokeWidth="0.5" />
            <text x={b.x} y={b.z + 0.9} className="map-name">{places[b.place].map}</text>
          </g>
        ))}
        {spots.map((s, i) => (
          <circle key={s.place} ref={(el) => { pins.current[i] = el; }} cx={s.x} cy={s.z} r="1.2" strokeWidth="0.5" stroke="#22272f" fill={visited.includes(s.place) ? '#fffaf0' : '#ffc93c'} />
        ))}
        {live.rides.map((r, i) => (
          <rect key={i} ref={(el) => { boards.current[i] = el; }} x="-1.1" y="-0.42" width="2.2" height="0.84" rx="0.42" strokeWidth="0.35" stroke="#22272f" fill={r.kind === 'skateboard' ? '#e0457b' : '#2fc0ad'} />
        ))}
        <g ref={me}><path d="M0 -2.7L2 2.1L0 1.1L-2 2.1Z" fill="#fff" stroke="#22272f" strokeWidth="0.7" strokeLinejoin="round" /></g>
      </svg>
      <span>{large ? count : <><b>{districts.find((d) => d.id === here)!.name}</b>{visited.length} of {placeOrder.length}</>}</span>
    </button>
  );
}
