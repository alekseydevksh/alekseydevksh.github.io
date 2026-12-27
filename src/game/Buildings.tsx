'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';
import { companies, places } from '@/content/places';
import { Block, Copies, type Item } from './shapes';
import { useCity } from './store';
import { CompanyBody } from './CompanyHouse';
import { IndustriesBody } from './IndustriesHouse';
import { Roof } from './Landmarks';
import { inkSignTexture, signTexture } from './textures';
import { buildings, roofShows, type BuildingData } from './world';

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
      {b.place in companies ? <CompanyBody b={b} trim={trim} />
        : b.id === 'industries' ? <IndustriesBody b={b} trim={trim} />
        : <Body b={b} trim={trim} />}
      <Block size={[1.7, 2.2, 0.16]} position={[0, 1.1, front]} color="#2b3038" />
      <Block size={[1.36, 1.9, 0.12]} position={[0, 0.98, front + 0.06]} color={trim} />
      <Block size={[2.1, 0.14, 1]} r={0.04} position={[0, 0.03, front + 0.45]} color="#8d8a86" />
      <Sign text={sign} color={trim} width={Math.min(b.w - 1.4, 6.4)} y={2.75} z={front + 0.16} />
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
      <Block size={[b.w - 0.5, 0.1, b.d - 0.5]} position={[0, b.h + 0.21, 0]} color="#7fa85a" />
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
    case 'arcade':
      return <Joystick y={b.h + 0.2} trim={trim} />;
    case 'tattoo':
      return <InkSign y={b.h + 0.2} z={front - 1.4} trim={trim} />;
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
        <group position={[2.3, 0, front + 0.75]}>
          <Block size={[0.85, 1.3, 0.75]} r={0.2} position={[0, 0.75, 0]} color={trim} />
          <Block size={[0.55, 0.09, 0.05]} r={0.02} position={[0, 1.08, 0.37]} color="#2b3038" />
        </group>
      );
    default:
      return null;
  }
}
