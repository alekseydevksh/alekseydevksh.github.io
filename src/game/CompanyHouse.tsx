'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { companies, projects, type CompanyId, type ProjectId } from '@/content/places';
import { AiLine } from './AiLine';
import { Bags, Coins, Cups, Hourglass, MarketBody, Pencil, Screens } from './Landmarks';
import { Block } from './shapes';
import { useCity } from './store';
import { brickTexture, counterTexture, plateTexture } from './textures';
import { Tower } from './Tower';
import { Phone, StoreRow, TaskBoard } from './WorkRoofs';
import { LOBBY, PODIUM, TOWER, type BuildingData } from './world';

/** How long one project stays on the roof before the next one comes up. */
const TURN = 7;

/** One building per company: a counter and a plate per project on the front, one project at a time on the roof. */
export function CompanyBody({ b, trim }: { b: BuildingData; trim: string }) {
  const id = b.place as CompanyId;
  const company = companies[id];
  // The booking platform is the tower itself, so it needs neither a plate nor a turn on the roof.
  const shown = useMemo(() => company.projects.filter((p) => p !== 'platform'), [company]);
  const current = useTurn(id, shown);
  const part = id === 'productive' ? PODIUM : { x: 0, w: b.w };
  const front = b.d / 2;
  return (
    <>
      <Block size={[b.w, LOBBY, b.d]} r={0.1} position={[0, LOBBY / 2, 0]} color={b.wall} />
      <Bricks w={b.w} h={LOBBY} y={LOBBY / 2} z={front} wall={b.wall} />
      <LobbyWindows b={b} />
      <Block size={[b.w + 0.3, 0.2, b.d + 0.3]} position={[0, LOBBY, 0]} color={trim} />
      <group position={[part.x, 0, 0]}>
        <Block size={[part.w, b.h - LOBBY, b.d]} r={0.1} position={[0, (LOBBY + b.h) / 2, 0]} color="#39414d" />
        <Block size={[part.w + 0.3, 0.4, b.d + 0.3]} position={[0, b.h, 0]} color={trim} />
        <Block size={[part.w - 0.5, 0.1, b.d - 0.5]} position={[0, b.h + 0.19, 0]} color="#7fa85a" />
        <Front id={id} items={shown} current={current} w={part.w} y={(LOBBY + b.h) / 2 + 0.02} z={front} trim={trim} />
        <Stage key={current} id={current} y={b.h} inTheWay={id === 'freelance' ? 'productive' : null} />
      </group>
      {id === 'productive' && (
        <group position={[TOWER.x, 0, 0]}><Tower w={TOWER.w} d={b.d} b={b} trim={trim} /></group>
      )}
    </>
  );
}

/** The project picked in the card stays on the roof. Otherwise they take turns. */
function useTurn(id: CompanyId, items: ProjectId[]) {
  const [current, setCurrent] = useState(items[0]);
  const waited = useRef(0);
  useFrame((_, dt) => {
    const { open, picked } = useCity.getState();
    const choice = picked[id] ?? items[0];
    if (open === id) {
      waited.current = 0;
      if (items.includes(choice) && choice !== current) setCurrent(choice);
    } else if ((waited.current += Math.min(dt, 0.1)) > TURN) {
      waited.current = 0;
      setCurrent(items[(items.indexOf(current) + 1) % items.length]);
    }
  });
  return current;
}

/** `inTheWay`: the camera stands behind this roof when the player is at that door, so the roof clears. */
function Stage({ id, y, inTheWay }: { id: ProjectId; y: number; inTheWay: CompanyId | null }) {
  const accent = useCity((s) => s.accent);
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current!;
    const clear = inTheWay !== null && useCity.getState().near === inTheWay;
    g.scale.setScalar(MathUtils.damp(g.scale.x, clear ? 0.001 : 1, 7, Math.min(dt, 0.05)));
    g.visible = g.scale.x > 0.02;
  });
  return <group ref={ref} position={[0, y, 0]} scale={0.01}><Model id={id} trim={accent ?? projects[id].colour} /></group>;
}

const MARKET = { w: 10.4, d: 6, h: 3.4 };

function Model({ id, trim }: { id: ProjectId; trim: string }) {
  switch (id) {
    case 'workshop': return <AiLine y={0} trim={trim} />;
    case 'school': return <Pencil y={0} trim={trim} />;
    case 'helpdesk': return <TaskBoard y={0} trim={trim} />;
    case 'stores': return <StoreRow y={0} trim={trim} />;
    case 'bank': return <Coins y={0} />;
    case 'pension': return <Phone y={0} trim={trim} />;
    case 'bigshop': return <Bags y={0} trim={trim} label="200K+" />;
    case 'shops': return <Cups y={0} />;
    case 'webapps': return <Screens y={0} columns={8} rows={4} count={30} />;
    case 'everhour': return <Hourglass y={0} trim={trim} />;
    case 'small': return <Bags y={0} trim={trim} />;
    case 'market': return <group position={[0, 0.2, 0]} scale={0.9}><MarketBody b={MARKET} trim={trim} /></group>;
    case 'code': return <Screens y={0} columns={3} rows={1} count={3} />;
    default: return null;
  }
}

/** The billboards: how many projects there were, and the names of those you can open. */
function Front({ id, items, current, w, y, z, trim }: { id: CompanyId; items: ProjectId[]; current: ProjectId; w: number; y: number; z: number; trim: string }) {
  const { number, text } = companies[id].count;
  const texture = useMemo(() => counterTexture(number, text, trim), [number, text, trim]);
  useEffect(() => () => texture.dispose(), [texture]);
  const columns = items.length > 2 ? 2 : 1;
  const room = (w - 4.4) / columns;
  const plate = Math.min(room - 0.25, 4);
  const rows = Math.ceil(items.length / columns);
  return (
    <group position={[0, y, z]}>
      <group position={[-w / 2 + 2.1, 0, 0.1]}>
        <Block size={[3.6, 2.7, 0.2]} color="#fffaf0" />
        <mesh position={[0, 0, 0.11]}><planeGeometry args={[3.4, 2.5]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
      </group>
      {items.map((p, i) => (
        <Plate
          key={p} id={p} w={plate} on={p === current}
          x={-w / 2 + 4.2 + room * ((i % columns) + 0.5) - 0.12}
          y={((rows - 1) / 2 - Math.floor(i / columns)) * 1.4}
        />
      ))}
    </group>
  );
}

function Plate({ id, w, x, y, on }: { id: ProjectId; w: number; x: number; y: number; on: boolean }) {
  const accent = useCity((s) => s.accent);
  const colour = accent ?? projects[id].colour;
  const texture = useMemo(() => plateTexture(projects[id].name, colour), [id, colour]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current!;
    g.position.z = MathUtils.damp(g.position.z, on ? 0.55 : 0.1, 6, dt);
    g.scale.setScalar(MathUtils.damp(g.scale.x, on ? 1.06 : 1, 6, dt));
  });
  return (
    <group ref={ref} position={[x, y, 0.1]}>
      <Block size={[w, w * 0.3125 + 0.1, 0.16]} color="#fffaf0" />
      <mesh position={[0, 0, 0.09]}><planeGeometry args={[w - 0.12, (w - 0.12) * 0.3125]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

function LobbyWindows({ b }: { b: BuildingData }) {
  const night = useCity((s) => s.night);
  const at = useMemo(() => {
    const free = b.w / 2 - 2;
    const n = Math.floor(free / 2.4);
    return Array.from({ length: n }, (_, i) => 1.9 + ((i + 0.5) * free) / n - 0.1).flatMap((x) => [-x, x]);
  }, [b]);
  return at.map((x) => (
    <Block key={x} size={[1.7, 1.4, 0.12]} position={[x, 1.2, b.d / 2 + 0.02]}>
      <meshStandardMaterial color={night ? '#ffd58a' : '#6d8ea6'} emissive="#ffb340" emissiveIntensity={night ? 1.1 : 0} roughness={0.3} />
    </Block>
  ));
}

/** A brick front between steel beams. */
function Bricks({ w, h, y, z, wall }: { w: number; h: number; y: number; z: number; wall: string }) {
  const texture = useMemo(() => brickTexture(wall, w / 2.4, h / 2.4), [wall, w, h]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <>
      <mesh position={[0, y, z + 0.015]} receiveShadow><planeGeometry args={[w - 0.2, h - 0.1]} /><meshStandardMaterial map={texture} roughness={0.95} /></mesh>
      {[-1, 1].map((x) => <Block key={x} size={[0.34, h, 0.34]} r={0.03} position={[x * (w / 2 - 0.1), y, z]} color="#4c535d" />)}
    </>
  );
}
