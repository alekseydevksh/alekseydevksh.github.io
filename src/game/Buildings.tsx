'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group, type Mesh } from 'three';
import { places } from '@/content/places';
import { Block, Copies, type Item } from './shapes';
import { live, useCity } from './store';
import { MarketBody, Roof } from './Landmarks';
import { inkSignTexture, signTexture } from './textures';
import { buildings, isBehind, roofShows, type BuildingData } from './world';

export function Buildings() {
  return buildings.map((b) => <Building key={b.id} b={b} />);
}

function Building({ b }: { b: BuildingData }) {
  const accent = useCity((s) => s.accent);
  const trim = accent ?? b.trim;
  const front = b.d / 2;
  const sign = places[b.place].sign;
  return (
    <group position={[b.x, 0, b.z]}>
      {b.id === 'platform' ? <PlatformBody b={b} trim={trim} />
        : b.id === 'market' ? <MarketBody b={b} trim={trim} />
        : <Body b={b} trim={trim} />}
      {b.id !== 'market' && (
        <>
          <Block size={[1.7, 2.2, 0.16]} position={[0, 1.1, front]} color="#2b3038" />
          <Block size={[1.36, 1.9, 0.12]} position={[0, 0.98, front + 0.06]} color={trim} />
          <Block size={[2.1, 0.14, 1]} r={0.04} position={[0, 0.03, front + 0.45]} color="#8d8a86" />
        </>
      )}
      {/* The café has an awning over the door, so its sign sits higher. */}
      <Sign text={sign} color={trim} width={Math.min(b.w - 1.4, 6.4)} y={b.id === 'market' ? 3.7 : b.id === 'cafe' ? 3.15 : 2.75} z={front + 0.16} />
      <DoorMarker z={front + 1.1} done={b.place} />
      <Extras b={b} trim={trim} />
      <Roof b={b} trim={trim} />
    </group>
  );
}

function Body({ b, trim }: { b: BuildingData; trim: string }) {
  const windows = useMemo(() => {
    const items: Item[] = [];
    const front = b.d / 2 + 0.02;
    const count = Math.floor((b.w - 1) / 1.9);
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 1.9;
      if (Math.abs(x) > 1.4) items.push({ at: [x, 1.3, front], scale: [1.2, 1.3, 0.1] });
      for (let y = 4.1; y < b.h - 0.6; y += 1.9) items.push({ at: [x, y, front], scale: [1.05, 1.05, 0.1] });
    }
    return items;
  }, [b]);
  return (
    <>
      <Block size={[b.w, b.h, b.d]} r={0.12} position={[0, b.h / 2, 0]} color={b.wall} />
      <Block size={[b.w + 0.3, 0.45, b.d + 0.3]} position={[0, b.h, 0]} color={trim} />
      <Block size={[b.w - 0.5, 0.1, b.d - 0.5]} position={[0, b.h + 0.21, 0]} color="#5a5f68" />
      {!roofShows.includes(b.place) && <Block size={[1.4, 0.8, 1.2]} position={[-b.w / 4, b.h + 0.6, -0.8]} color="#8b919a" />}
      <Windows items={windows} />
    </>
  );
}

function Windows({ items }: { items: Item[] }) {
  const night = useCity((s) => s.night);
  if (!items.length) return null;
  return (
    <Copies items={items} shadow={false}>
      <boxGeometry />
      <meshStandardMaterial
        color={night ? '#ffd58a' : '#6d8ea6'}
        emissive="#ffb340"
        emissiveIntensity={night ? 1.1 : 0}
        roughness={0.3}
      />
    </Copies>
  );
}

function Sign({ text, color, width, y, z }: { text: string; color: string; width: number; y: number; z: number }) {
  const texture = useMemo(() => signTexture(text, color), [text, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group position={[0, y, z]}>
      <Block size={[width + 0.2, width * 0.156 + 0.2, 0.18]} color="#2b3038" />
      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[width, width * 0.156]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A floating pin over doors that open. It turns quiet after the first visit. */
function DoorMarker({ z, done }: { z: number; done: BuildingData['place'] }) {
  const visited = useCity((s) => s.visited.includes(done));
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    ref.current!.position.y = 0.17 + (Math.sin(clock.elapsedTime * 2.4) + 1) * 0.02;
    ref.current!.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2.4) * 0.06);
  });
  return (
    <mesh ref={ref} position={[0, 0.17, z + 0.5]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.75, 0.95, 36]} />
      <meshBasicMaterial color={visited ? '#ffffff' : '#ffc93c'} transparent opacity={visited ? 0.45 : 1} />
    </mesh>
  );
}

const LOBBY = 3.5;
const FLOOR = 1.8;

/** The latest project: old floors turn into new ones while the tower stays in use. */
function PlatformBody({ b, trim }: { b: BuildingData; trim: string }) {
  const floors = useCity((s) => s.floors);
  const top = LOBBY + floors.length * FLOOR;
  const upper = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = upper.current!;
    g.scale.y = MathUtils.damp(g.scale.y, isBehind(live.pos, b) ? 0.001 : 1, 7, dt);
    g.visible = g.scale.y > 0.02;
  });
  return (
    <>
      <Block size={[b.w, LOBBY, b.d]} r={0.1} position={[0, LOBBY / 2, 0]} color="#e9e2d2" />
      {[-4.4, 4.4].map((x) => (
        <Block key={x} size={[2.6, 2, 0.12]} position={[x, 1.4, b.d / 2]} color="#6d8ea6" />
      ))}
      <Block size={[b.w + 0.3, 0.24, b.d + 0.3]} position={[0, LOBBY, 0]} color={trim} />
      <group ref={upper} position={[0, LOBBY, 0]}>
        {floors.map((done, i) => (
          <Floor key={i} index={i} done={done} b={b} trim={trim} y={0.12 + (i + 0.5) * FLOOR} />
        ))}
        <Block size={[b.w + 0.1, 0.3, b.d + 0.1]} position={[0, top - LOBBY + 0.15, 0]} color="#5a5f68" />
        <Crane y={top - LOBBY + 0.3} trim={trim} />
      </group>
    </>
  );
}

function Floor({ index, done, b, trim, y }: { index: number; done: boolean; b: BuildingData; trim: string; y: number }) {
  const ref = useRef<Group>(null);
  const night = useCity((s) => s.night);
  const pop = useRef(0);
  const before = useRef(done);
  useEffect(() => {
    if (done && !before.current) pop.current = 1;
    before.current = done;
  }, [done]);
  useFrame((_, dt) => {
    pop.current = Math.max(0, pop.current - dt * 1.6);
    const k = Math.sin(pop.current * Math.PI) * 0.09;
    ref.current!.scale.set(1 + k, 1, 1 + k);
  });
  const windows = useMemo<Item[]>(() => {
    const z = b.d / 2 - (done ? 0 : 0.3) + 0.03;
    // Old floors: small windows that never quite line up. New floors: one grid.
    return done
      ? [-4.8, -2.4, 0, 2.4, 4.8].map((x) => ({ at: [x, 0.05, z], scale: [2.15, 1.15, 0.1] }))
      : [-4.7, -2.6, -0.4, 1.9, 4.4].map((x, i) => ({
          at: [x + ((index * 7 + i * 3) % 5) * 0.12, ((index + i) % 3) * 0.12 - 0.1, z],
          scale: [0.8 + ((index + i * 2) % 3) * 0.16, 0.85, 0.1],
        }));
  }, [b.d, done, index]);
  return (
    <group ref={ref} position={[0, y, 0]}>
      {done ? (
        <>
          <Block size={[b.w, FLOOR, b.d]} r={0.05} color="#eef2f3" />
          <Block size={[b.w + 0.16, 0.2, b.d + 0.16]} r={0.05} position={[0, -FLOOR / 2 + 0.14, 0]} color={trim} />
        </>
      ) : (
        <Block size={[b.w - 0.6, FLOOR, b.d - 0.6]} r={0.05} color={index % 2 ? '#a98763' : '#b5946f'} />
      )}
      <Copies key={String(done)} items={windows} shadow={false}>
        <boxGeometry />
        <meshStandardMaterial
          color={night ? '#ffd58a' : done ? '#7fb6d4' : '#5b6570'}
          emissive="#ffb340"
          emissiveIntensity={night ? (done ? 1.1 : 0.45) : 0}
          roughness={0.25}
        />
      </Copies>
    </group>
  );
}

function Crane({ y, trim }: { y: number; trim: string }) {
  const hook = useRef<Group>(null);
  const jib = useRef<Group>(null);
  useFrame(({ clock }) => {
    jib.current!.rotation.y = -0.4 + Math.sin(clock.elapsedTime * 0.3) * 0.5;
    hook.current!.position.y = -1.5 + Math.sin(clock.elapsedTime * 0.5) * 0.4;
  });
  return (
    <group position={[4, y, -1.4]} scale={0.8}>
      <Block size={[0.6, 4.4, 0.6]} position={[0, 2.2, 0]} color="#e2b13c" />
      <group ref={jib} position={[0, 4.4, 0]}>
        <Block size={[8.4, 0.4, 0.4]} position={[-2.4, 0, 0]} color="#e2b13c" />
        <Block size={[1, 0.9, 0.8]} position={[1.7, -0.3, 0]} color="#5a5f68" />
        <Block size={[0.9, 0.9, 0.9]} position={[0, 0.3, 0]} color={trim} />
        <group position={[-5.6, 0, 0]}>
          <group ref={hook}>
            <Block size={[0.05, 3, 0.05]} position={[0, 0.9, 0]} color="#2b3038" />
            <Block size={[1.5, 0.8, 1.2]} r={0.12} position={[0, -0.8, 0]} color={trim} />
          </group>
        </group>
      </group>
    </group>
  );
}

/** A joystick on the roof, tilting as if somebody is playing downstairs. */
function Joystick({ y, trim }: { y: number; trim: string }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    ref.current!.rotation.set(Math.sin(t * 1.7) * 0.22, 0, Math.sin(t * 2.3) * 0.28);
  });
  return (
    <group position={[0, y, 0.6]}>
      <Block size={[3.8, 0.7, 2.6]} r={0.2} position={[0, 0.4, 0]} color="#2b3038" />
      <group ref={ref} position={[-0.7, 0.7, 0]}>
        <Block size={[0.24, 1.6, 0.24]} position={[0, 0.8, 0]} color="#d5dae0" />
        <mesh castShadow position={[0, 1.75, 0]}><sphereGeometry args={[0.52, 24, 18]} /><meshStandardMaterial color={trim} roughness={0.35} /></mesh>
      </group>
      {[0.7, 1.35].map((x, i) => (
        <mesh key={x} castShadow position={[x, 0.82, i ? -0.35 : 0.35]}>
          <cylinderGeometry args={[0.28, 0.28, 0.2, 20]} />
          <meshStandardMaterial color={i ? '#ffc93c' : '#fffaf0'} />
        </mesh>
      ))}
    </group>
  );
}

function InkSign({ y, z, trim }: { y: number; z: number; trim: string }) {
  const texture = useMemo(() => inkSignTexture('swallow', trim), [trim]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group position={[0, y, z]} rotation-x={-0.18}>
      <Block size={[2.9, 2.9, 0.25]} position={[0, 1.45, 0]} color="#2b3038" />
      <mesh position={[0, 1.45, 0.14]}><planeGeometry args={[2.6, 2.6]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

function Extras({ b, trim }: { b: BuildingData; trim: string }) {
  const front = b.d / 2;
  switch (b.id) {
    case 'platform':
      return null;
    case 'arcade':
      return <Joystick y={b.h + 0.2} trim={trim} />;
    case 'tattoo':
      return <InkSign y={b.h + 0.2} z={front - 1.4} trim={trim} />;
    case 'workshop':
      return <Robot x={3.9} y={b.h + 0.25} z={1.2} trim={trim} />;
    case 'gym':
      return (
        <group position={[0, b.h + 1.1, 1]}>
          <Block size={[5.6, 0.18, 0.18]} color="#d5dae0" />
          {[-2.5, -2.1, 2.1, 2.5].map((x) => (
            <mesh key={x} castShadow position={[x, 0, 0]} rotation-z={Math.PI / 2}>
              <cylinderGeometry args={Math.abs(x) > 2.3 ? [0.62, 0.62, 0.26, 24] : [0.9, 0.9, 0.3, 24]} />
              <meshStandardMaterial color={Math.abs(x) > 2.3 ? '#2b3038' : trim} />
            </mesh>
          ))}
        </group>
      );
    case 'station':
      return (
        <group position={[0, b.h, front - 1.2]}>
          <Block size={[3, 2.6, 2]} position={[0, 1.3, 0]} color={b.wall} />
          <Block size={[3.4, 0.35, 2.4]} position={[0, 2.7, 0]} color={trim} />
          <mesh position={[0, 1.45, 1.03]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
            <meshStandardMaterial color="#fffaf0" />
          </mesh>
          <Block size={[0.09, 0.55, 0.05]} r={0.02} position={[0, 1.68, 1.1]} color="#2b3038" />
          <Block size={[0.45, 0.09, 0.05]} r={0.02} position={[0.18, 1.45, 1.1]} color="#2b3038" />
        </group>
      );
    case 'post':
      return (
        <group position={[2.9, 0, front + 0.75]}>
          <Block size={[0.85, 1.3, 0.75]} r={0.2} position={[0, 0.75, 0]} color={trim} />
          <Block size={[0.55, 0.09, 0.05]} r={0.02} position={[0, 1.08, 0.37]} color="#2b3038" />
        </group>
      );
    case 'cafe':
      return (
        <group position={[0, 2.25, front + 0.6]} rotation-x={0.28}>
          <Block size={[b.w - 1, 0.12, 1.4]} color={trim} />
        </group>
      );
    default:
      return null;
  }
}

function Robot({ x, y, z, trim }: { x: number; y: number; z: number; trim: string }) {
  const arm = useRef<Group>(null);
  const head = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    arm.current!.rotation.z = 2.5 + Math.sin(t * 3.2) * 0.35;
    head.current!.rotation.y = Math.sin(t * 0.8) * 0.4;
  });
  return (
    <group position={[x, y, z]} scale={1.35}>
      {[-0.35, 0.35].map((lx) => <Block key={lx} size={[0.36, 0.6, 0.45]} position={[lx, 0.3, 0]} color="#4c535d" />)}
      <Block size={[1.3, 1.1, 0.85]} r={0.14} position={[0, 1.1, 0]} color="#e6e9ec" />
      <Block size={[0.6, 0.4, 0.05]} position={[0, 1.15, 0.43]} color={trim} />
      <group ref={head} position={[0, 2.05, 0]}>
        <Block size={[1.05, 0.72, 0.75]} r={0.16} color="#e6e9ec" />
        <Block size={[0.8, 0.36, 0.06]} position={[0, 0, 0.37]} color="#1d2229" />
        {[-0.2, 0.2].map((ex) => (
          <mesh key={ex} position={[ex, 0, 0.42]}><circleGeometry args={[0.09, 16]} /><meshBasicMaterial color="#7ff0d0" /></mesh>
        ))}
        <Block size={[0.06, 0.35, 0.06]} position={[0, 0.5, 0]} color="#4c535d" />
        <mesh position={[0, 0.74, 0]}><sphereGeometry args={[0.12, 12, 10]} /><meshStandardMaterial color={trim} /></mesh>
      </group>
      <Block size={[0.3, 0.95, 0.35]} r={0.1} position={[-0.85, 1.05, 0]} color="#c8cdd3" />
      <group ref={arm} position={[0.72, 1.5, 0]}>
        <Block size={[0.3, 0.95, 0.35]} r={0.1} position={[0, -0.42, 0]} color="#c8cdd3" />
      </group>
    </group>
  );
}
