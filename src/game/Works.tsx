'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Block, Copies, type Item } from './shapes';
import { useCity } from './store';
import { signTexture } from './textures';
import { YARD, backdropChimneys, chimneys, containers } from './world';

/** The left half of the city: chimneys, containers and factory halls between the green. All projects live here. */
export function Works() {
  const night = useCity((s) => s.night);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[YARD.x, 0.02, YARD.z]} receiveShadow>
        <planeGeometry args={[YARD.w, YARD.d]} />
        <meshStandardMaterial color={night ? '#5d5f63' : '#aeaa9f'} roughness={1} />
      </mesh>
      {chimneys.map((c) => <Chimney key={c.x} {...c} />)}
      {backdropChimneys.map((c) => <Chimney key={c.x} {...c} smoking />)}
      {containers.map((c) => (
        <group key={c.x} position={[c.x, 0, c.z]}>
          {c.labels.map((text, i) => <Container key={text} text={text} colour={c.colours[i]} w={c.w} d={c.d} y={i * 2.25} x={i * 0.35 - 0.2} />)}
        </group>
      ))}
      <Halls />
    </>
  );
}

function Chimney({ x, z, h, r, smoking = false }: { x: number; z: number; h: number; r: number; smoking?: boolean }) {
  const smoke = useRef<Group>(null);
  useFrame(({ clock }) => {
    smoke.current?.children.forEach((puff, i) => {
      const t = (clock.elapsedTime * 0.14 + i / 4 + x * 0.1 + 10) % 1;
      puff.position.set(t * t * 3.4, h + 0.3 + t * 4, 0);
      puff.scale.setScalar(r * (0.5 + t) * Math.min(1, (1 - t) * 4) + 0.001);
    });
  });
  return (
    <group position={[x, 0, z]}>
      <mesh castShadow receiveShadow position={[0, h / 2, 0]}><cylinderGeometry args={[r * 0.68, r, h, 20]} /><meshStandardMaterial color="#a9583f" roughness={0.95} /></mesh>
      {[0.78, 0.9].map((k) => (
        <mesh key={k} position={[0, h * k, 0]}><cylinderGeometry args={[r * (1.02 - k * 0.32), r * (1.05 - k * 0.32), h * 0.06, 20]} /><meshStandardMaterial color="#efe7d8" /></mesh>
      ))}
      <mesh castShadow position={[0, h, 0]}><cylinderGeometry args={[r * 0.78, r * 0.78, 0.3, 20]} /><meshStandardMaterial color="#5a4038" /></mesh>
      {smoking && (
        <group ref={smoke}>
          {[0, 1, 2, 3].map((i) => <mesh key={i}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#f3f1ec" transparent opacity={0.72} flatShading /></mesh>)}
        </group>
      )}
    </group>
  );
}

function Container({ text, colour, w, d, x, y }: { text: string; colour: string; w: number; d: number; x: number; y: number }) {
  const texture = useMemo(() => signTexture(text, colour), [text, colour]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ribs = useMemo<Item[]>(() => Array.from({ length: 15 }, (_, i) => ({ at: [(i - 7) * 0.4, 0, 0], scale: [0.12, 1.9, d + 0.1] })), [d]);
  return (
    <group position={[x, y + 1.12, 0]}>
      <Block size={[w, 2.2, d]} r={0.05} color={colour} />
      <Copies items={ribs}><boxGeometry /><meshStandardMaterial color={colour} roughness={0.7} /></Copies>
      <mesh position={[0, 0, d / 2 + 0.08]}><planeGeometry args={[5, 0.78]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

/** Saw-tooth factory halls behind the last street. */
function Halls() {
  const night = useCity((s) => s.night);
  const roofs = useMemo<Item[]>(() => Array.from({ length: 12 }, (_, i) => ({ at: [-50 + i * 3.4, 3.4, -28], scale: [2.4, 2.4, 9], turn: 0 })), []);
  return (
    <>
      <Block size={[42, 3.6, 9]} position={[-31, 1.8, -28]} color="#8f6a5a" />
      <Copies items={roofs}><boxGeometry /><meshStandardMaterial color="#6f7780" /></Copies>
      <Copies items={roofs.map((r) => ({ at: [r.at[0], 3.7, -23.4], scale: [1.8, 1.1, 0.1] }))} shadow={false}>
        <boxGeometry /><meshStandardMaterial color={night ? '#ffd58a' : '#a9c6d2'} emissive="#ffb340" emissiveIntensity={night ? 1 : 0} />
      </Copies>
    </>
  );
}
