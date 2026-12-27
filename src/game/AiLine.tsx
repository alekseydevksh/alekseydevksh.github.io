'use client';
import { useEffect, useMemo, useRef, type Ref } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Character, heroLook } from './Character';
import { Block } from './shapes';
import { useCity } from './store';
import { signTexture } from './textures';

const STATIONS = ['DESIGN', 'CODE', 'TESTS', 'REVIEW'];
const STEP = 2.5;
const at = (i: number) => (i - 1.5) * STEP;
const RUN = 9;

/** The way of working as a machine: three robots on a belt, and a person at the end of it. */
export function AiLine({ y, trim }: { y: number; trim: string }) {
  const night = useCity((s) => s.night);
  const shipped = useCity((s) => s.shipped);
  const parts = useRef<Group>(null);
  const robots = useRef<Group>(null);
  const stamp = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    let review = 0;
    parts.current!.children.forEach((part, i) => {
      const x = -5 + (((t / RUN + i / 4) % 1) * 10);
      part.position.x = x;
      // The part gains a layer at every station: frame, body, button.
      part.children.forEach((layer, l) => { layer.visible = x > at(l) - 0.2; });
      review = Math.max(review, 1 - Math.abs(x - at(3)) / 0.7);
    });
    robots.current!.children.forEach((r, i) => {
      r.position.y = shipped ? Math.abs(Math.sin(t * 4 + i)) * 0.35 : 0;
      r.rotation.y = Math.sin(t * 0.9 + i * 2) * 0.25;
    });
    stamp.current!.position.y = 1.25 - Math.max(0, review) * 0.45;
  });
  return (
    <group position={[0, y + 0.22, 0]}>
      <Block size={[10.4, 0.5, 1.2]} position={[0, 0.25, 1.5]} color="#2b3038" />
      <Block size={[10.4, 0.08, 0.96]} position={[0, 0.53, 1.5]} color="#59616d" />
      <group ref={parts} position={[0, 0.58, 1.5]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <Block size={[0.95, 0.12, 0.75]} r={0.03} position={[0, 0.06, 0]} color="#62c7ee" />
            <Block size={[0.95, 0.4, 0.75]} r={0.05} position={[0, 0.3, 0]} color="#fffaf0" />
            <Block size={[0.6, 0.16, 0.2]} r={0.05} position={[0, 0.56, 0.18]} color={trim} />
          </group>
        ))}
      </group>
      <group ref={robots}>
        {[0, 1, 2].map((i) => <group key={i} position={[at(i), 0, 0]}><RobotBody trim={trim} working offset={i} /></group>)}
      </group>
      <group position={[at(3), 0, 0]} scale={1.25}><Character look={heroLook(night)} /></group>
      <group ref={stamp} position={[at(3) + 0.75, 1.25, 1.5]}>
        <Block size={[0.6, 0.25, 0.6]} position={[0, 0.6, 0]} color="#57a866" />
        <Block size={[0.16, 0.6, 0.16]} position={[0, 0.95, 0]} color="#2b3038" />
      </group>
      {STATIONS.map((text, i) => <Label key={text} text={text} x={at(i)} colour={i === 3 ? '#2f7a4f' : trim} />)}
    </group>
  );
}

function Label({ text, x, colour }: { text: string; x: number; colour: string }) {
  const texture = useMemo(() => signTexture(text, colour, 512), [text, colour]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={[x, 0.36, 2.2]} rotation-x={-0.3}>
      <planeGeometry args={[2.1, 2.1 * 0.3125]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

/** A small friendly robot. `working` lets its arms move over the belt. */
export function RobotBody({ trim, working = false, offset = 0, ref }: { trim: string; working?: boolean; offset?: number; ref?: Ref<Group> }) {
  const arms = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * (working ? 5 : 3) + offset;
    arms.current!.children.forEach((arm, i) => {
      arm.rotation.x = working ? -1.15 + Math.sin(t + i * Math.PI) * 0.35 : Math.sin(t + i * Math.PI) * 0.5;
    });
  });
  return (
    <group ref={ref}>
      {[-0.28, 0.28].map((x) => <Block key={x} size={[0.3, 0.5, 0.4]} position={[x, 0.25, 0]} color="#4c535d" />)}
      <Block size={[1.05, 0.9, 0.7]} r={0.14} position={[0, 0.92, 0]} color="#e6e9ec" />
      <Block size={[0.5, 0.32, 0.05]} position={[0, 0.95, 0.35]} color={trim} />
      <group position={[0, 1.72, 0]}>
        <Block size={[0.95, 0.64, 0.68]} r={0.15} color="#e6e9ec" />
        <Block size={[0.72, 0.32, 0.06]} position={[0, 0, 0.33]} color="#1d2229" />
        {[-0.18, 0.18].map((x) => <mesh key={x} position={[x, 0, 0.37]}><circleGeometry args={[0.085, 16]} /><meshBasicMaterial color="#7ff0d0" /></mesh>)}
        <Block size={[0.06, 0.3, 0.06]} position={[0, 0.44, 0]} color="#4c535d" />
        <mesh position={[0, 0.66, 0]}><sphereGeometry args={[0.11, 12, 10]} /><meshStandardMaterial color={trim} /></mesh>
      </group>
      <group ref={arms}>
        {[-0.66, 0.66].map((x) => <group key={x} position={[x, 1.25, 0]}><Block size={[0.24, 0.8, 0.28]} r={0.1} position={[0, -0.35, 0]} color="#c8cdd3" /></group>)}
      </group>
    </group>
  );
}
