'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { projects } from '@/content/places';
import { Block, Copies, type Item } from './shapes';
import { live, useCity } from './store';
import { signTexture } from './textures';
import { LOBBY, isBehind, type BuildingData } from './world';

const FLOOR = 1.8;

/** The booking platform: old floors turn into new ones while the tower stays in use. */
export function Tower({ w, d, b, trim }: { w: number; d: number; b: BuildingData; trim: string }) {
  const floors = useCity((s) => s.floors);
  const top = floors.length * FLOOR;
  const size = useMemo(() => ({ w, d }), [w, d]);
  const sign = useMemo(() => signTexture(projects.platform.sign!, trim), [trim]);
  useEffect(() => () => sign.dispose(), [sign]);
  const upper = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = upper.current!;
    g.scale.y = MathUtils.damp(g.scale.y, isBehind(live.pos, b) ? 0.001 : 1, 7, dt);
    g.visible = g.scale.y > 0.02;
  });
  return (
    <>
      <group position={[1.9, 2.75, d / 2 + 0.16]}>
        <Block size={[6.2, 1.14, 0.18]} color="#fffaf0" />
        <mesh position={[0, 0, 0.1]}><planeGeometry args={[6, 0.94]} /><meshBasicMaterial map={sign} toneMapped={false} /></mesh>
      </group>
      <group ref={upper} position={[0, LOBBY, 0]}>
        {floors.map((done, i) => (
          <Floor key={i} index={i} done={done} b={size} trim={trim} y={0.12 + (i + 0.5) * FLOOR} />
        ))}
        <Block size={[w + 0.1, 0.3, d + 0.1]} position={[0, top + 0.15, 0]} color="#5a5f68" />
        <Crane y={top + 0.3} trim={trim} />
      </group>
    </>
  );
}

function Floor({ index, done, b, trim, y }: { index: number; done: boolean; b: { w: number; d: number }; trim: string; y: number }) {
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
