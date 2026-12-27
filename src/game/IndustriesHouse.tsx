'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { industries } from '@/content/places';
import { Block } from './shapes';
import { live, useCity } from './store';
import { boardTexture, signTexture } from './textures';
import { isBehind, type BuildingData } from './world';

const LOBBY = 3.5;
const BOARD = { w: 2.5, h: 1.72 };

/** A front full of billboards, one per industry, so nobody has to open the door to read them. */
export function IndustriesBody({ b, trim }: { b: BuildingData; trim: string }) {
  const upper = useRef<Group>(null);
  useFrame((_, dt) => {
    // Fold down while the player walks the street behind, like the booking tower.
    const g = upper.current!;
    g.scale.y = MathUtils.damp(g.scale.y, isBehind(live.pos, b) ? 0.001 : 1, 7, dt);
    g.visible = g.scale.y > 0.02;
  });
  const night = useCity((s) => s.night);
  const wall = b.h - LOBBY;
  return (
    <>
      <Block size={[b.w, LOBBY, b.d]} r={0.1} position={[0, LOBBY / 2, 0]} color={b.wall} />
      {[-3.6, 3.6].map((x) => <Block key={x} size={[2.6, 1.6, 0.12]} position={[x, 1.25, b.d / 2]}><meshStandardMaterial color={night ? '#ffd58a' : '#6d8ea6'} emissive="#ffb340" emissiveIntensity={night ? 1.1 : 0} /></Block>)}
      <Block size={[b.w + 0.3, 0.2, b.d + 0.3]} position={[0, LOBBY, 0]} color={trim} />
      <group ref={upper} position={[0, LOBBY, 0]}>
        <Block size={[b.w, wall, b.d]} r={0.1} position={[0, wall / 2, 0]} color="#39414d" />
        <Block size={[b.w + 0.3, 0.35, b.d + 0.3]} position={[0, wall, 0]} color={trim} />
        {industries.map((_, i) => <Billboard key={i} index={i} z={b.d / 2 + 0.1} />)}
        <More z={b.d / 2 + 0.1} />
      </group>
    </>
  );
}

const spot = (i: number) => [((i % 4) - 1.5) * 2.65, 4.85 - Math.floor(i / 4) * 1.87] as const;

function Billboard({ index, z }: { index: number; z: number }) {
  const { name, icon, colour } = industries[index];
  const chosen = useCity((s) => s.industry === index);
  const texture = useMemo(() => boardTexture(name, icon, colour), [name, icon, colour]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ref = useRef<Group>(null);
  const [x, y] = spot(index);
  useFrame(({ clock }, dt) => {
    // One board after another steps forward, and the chosen one stays there.
    const turn = Math.floor(clock.elapsedTime / 1.6) % industries.length === index;
    const k = chosen ? 1 : turn && useCity.getState().industry === null ? 0.45 : 0;
    const g = ref.current!;
    g.position.z = MathUtils.damp(g.position.z, z + k * 1.1, 6, dt);
    g.scale.setScalar(MathUtils.damp(g.scale.x, 1 + k * 0.12, 6, dt));
  });
  return (
    <group ref={ref} position={[x, y, z]}>
      <Block size={[BOARD.w, BOARD.h, 0.16]} position={[0, 0, 0]} color="#fffaf0" />
      <mesh position={[0, 0, 0.09]}><planeGeometry args={[BOARD.w - 0.12, BOARD.h - 0.12]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

/** The yellow of the buttons, so the free board looks like an invitation and not like the sign below. */
const FREE = '#ffc93c';

/** The twelfth board is free. */
function More({ z }: { z: number }) {
  const texture = useMemo(() => signTexture('YOURS NEXT?', FREE, 512, '#22272f'), []);
  useEffect(() => () => texture.dispose(), [texture]);
  const [x, y] = spot(11);
  return (
    <group position={[x, y, z]}>
      <Block size={[BOARD.w, BOARD.h, 0.16]} color="#fffaf0" />
      <mesh position={[0, 0, 0.085]}><planeGeometry args={[BOARD.w - 0.12, BOARD.h - 0.12]} /><meshBasicMaterial color={FREE} toneMapped={false} /></mesh>
      <mesh position={[0, 0, 0.09]}><planeGeometry args={[BOARD.w - 0.2, (BOARD.w - 0.2) * 0.3125]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}
