'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { FIRST_HEADLINE } from './puzzles';
import { Block } from './shapes';
import { useCity } from './store';
import { phoneTexture } from './textures';

const DARK = '#2b3038';

/** Three juniors: they climb to the top step once they are mentored. */
export function Juniors({ y, trim }: { y: number; trim: string }) {
  const mentored = useCity((s) => s.mentored);
  const ref = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    ref.current!.children.forEach((g, i) => {
      const start = 0.5 + i * 0.45;
      const height = mentored ? 1.9 : start;
      const jump = mentored ? Math.abs(Math.sin(clock.elapsedTime * 3 + i * 0.9)) * 0.25 : 0;
      g.children[0].scale.y = MathUtils.damp(g.children[0].scale.y, height, 4, dt);
      g.children[0].position.y = g.children[0].scale.y / 2;
      g.children[1].position.y = g.children[0].scale.y + jump;
    });
  });
  return (
    <group ref={ref} position={[0, y + 0.2, 0.9]}>
      {['#3b7f9e', '#e3c04a', '#4c9a72'].map((shirt, i) => (
        <group key={shirt} position={[(i - 1) * 1.7, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 0.25, 0]} scale={[1, 0.5, 1]}><boxGeometry args={[1.6, 1, 1.6]} /><meshStandardMaterial color={trim} /></mesh>
          <group position={[0, 0.5, 0]}>
            {[-0.17, 0.17].map((x) => <Block key={x} size={[0.28, 0.6, 0.32]} position={[x, 0.3, 0]} color={DARK} />)}
            <Block size={[0.78, 0.75, 0.46]} r={0.12} position={[0, 0.95, 0]} color={shirt} />
            <Block size={[0.72, 0.66, 0.66]} r={0.14} position={[0, 1.66, 0]} color={['#e2ab84', '#8a5a3c', '#f3cfae'][i]} />
            <Block size={[0.78, 0.28, 0.72]} r={0.1} position={[0, 1.97, -0.03]} color={['#2c1b14', '#1a1412', '#b8542a'][i]} />
            {[-0.16, 0.16].map((x) => <Block key={x} size={[0.09, 0.13, 0.03]} r={0.01} position={[x, 1.66, 0.34]} color={DARK} />)}
          </group>
        </group>
      ))}
    </group>
  );
}

/** The same board as inside, large enough to read from the street. */
export function TaskBoard({ y, trim }: { y: number; trim: string }) {
  const tickets = useCity((s) => s.tickets);
  const cards = useRef<Group>(null);
  useFrame((_, dt) => {
    cards.current!.children.forEach((card, i) => {
      card.position.x = MathUtils.damp(card.position.x, (tickets[i] - 1) * 1.6, 7, dt);
    });
  });
  return (
    <group position={[0, y + 0.2, 0.8]} rotation-x={-0.16}>
      {[-1.9, 1.9].map((x) => <Block key={x} size={[0.2, 1, 0.2]} position={[x, 0.4, -0.05]} color={DARK} />)}
      <Block size={[5.1, 3.1, 0.24]} position={[0, 2.1, 0]} color={DARK} />
      {[-1, 0, 1].map((c) => (
        <group key={c} position={[c * 1.6, 2.1, 0.13]}>
          <Block size={[1.5, 2.8, 0.06]} r={0.03} color="#e8ecef" />
          <Block size={[1.5, 0.34, 0.08]} r={0.03} position={[0, 1.23, 0.01]} color={trim} />
        </group>
      ))}
      <group ref={cards}>
        {tickets.map((column, i) => (
          <Block key={i} size={[1.2, 0.42, 0.12]} r={0.04} position={[-1.6, 2.85 - i * 0.56, 0.24]} color={column === 2 ? '#57a866' : ['#ffc93c', '#e9824a', '#62c7ee', '#e0708f'][i]} />
        ))}
      </group>
    </group>
  );
}

/** Shows what was published in the admin panel. */
export function Phone({ y, trim }: { y: number; trim: string }) {
  const headline = useCity((s) => s.headline);
  const texture = useMemo(() => phoneTexture(headline ?? FIRST_HEADLINE, trim), [headline, trim]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ref = useRef<Group>(null);
  const buzz = useRef(0);
  useEffect(() => { if (headline) buzz.current = 1; }, [headline]);
  useFrame(({ clock }, dt) => {
    buzz.current = Math.max(0, buzz.current - dt);
    ref.current!.rotation.z = Math.sin(clock.elapsedTime * 50) * 0.05 * buzz.current;
  });
  return (
    <group position={[0, y + 0.2, 0.9]} rotation-x={-0.18}>
      <Block size={[2.6, 0.3, 1.1]} position={[0, 0.14, 0]} color={trim} />
      <group ref={ref} position={[0, 0.25, 0]}>
        <Block size={[2.35, 4, 0.3]} r={0.14} position={[0, 2, 0]} color={DARK} />
        <mesh position={[0, 2, 0.16]}><planeGeometry args={[2.05, 3.59]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
      </group>
    </group>
  );
}

const MIXED = ['#b8452f', '#5b6bc0', '#e8a71c', '#7a4fb0'];

/** Four small stores that finally look like one family. */
export function StoreRow({ y, trim }: { y: number; trim: string }) {
  const shared = useCity((s) => s.storeButton);
  const ref = useRef<Group>(null);
  const pop = useRef(0);
  useEffect(() => { if (shared) pop.current = 1; }, [shared]);
  useFrame((_, dt) => {
    pop.current = Math.max(0, pop.current - dt * 1.6);
    ref.current!.children.forEach((g, i) => {
      g.scale.y = MathUtils.damp(g.scale.y, shared ? 1 : [1.25, 0.8, 1.1, 0.7][i], 6, dt);
      g.position.y = Math.sin(pop.current * Math.PI) * 0.4;
    });
  });
  return (
    <group ref={ref} position={[0, y + 0.22, 0.9]}>
      {MIXED.map((own, i) => {
        const colour = shared ? trim : own;
        return (
          <group key={own} position={[(i - 1.5) * 2, 0, 0]}>
            <Block size={[1.6, 1.7, 1.5]} position={[0, 0.85, 0]} color="#fffaf0" />
            <Block size={[1.75, 0.28, 1.65]} position={[0, 1.75, 0]} color={colour} />
            <Block size={[1.7, 0.1, 0.7]} position={[0, 1.2, 0.95]} rotation-x={0.35} color={colour} />
            <Block size={[0.5, 0.85, 0.06]} position={[-0.35, 0.43, 0.76]} color={colour} />
            <Block size={[0.6, 0.5, 0.06]} position={[0.35, 0.6, 0.76]} color="#6d8ea6" />
          </group>
        );
      })}
    </group>
  );
}
