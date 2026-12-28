'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Block } from './shapes';
import { live, useCity } from './store';
import { rides, type RideKind } from './world';

export function Rides() {
  return rides.map((r, i) => <Ride key={i} index={i} kind={r.kind} />);
}

function Ride({ index, kind }: { index: number; kind: RideKind }) {
  const ref = useRef<Group>(null);
  const near = useCity((s) => s.nearRide === index);
  useFrame(({ clock }) => {
    const g = ref.current!;
    const at = live.rides[index];
    // Read now: a value from the last render would drag the board along for one more frame after getting off.
    const ridden = useCity.getState().ride === index;
    if (ridden) {
      at.x = live.pos.x;
      at.z = live.pos.z;
      at.turn = live.turn;
    }
    g.position.set(at.x, ridden ? live.height : near ? 0.2 + Math.sin(clock.elapsedTime * 6) * 0.05 : 0.12, at.z);
    g.rotation.y = at.turn;
  });
  return (
    <group ref={ref}>
      {kind === 'skateboard' ? <Skateboard /> : <Scooter />}
      {near && (
        <mesh position={[0, 0.06, 0]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.95, 1.08, 36]} />
          <meshBasicMaterial color="#fffaf0" />
        </mesh>
      )}
    </group>
  );
}

function Wheel({ at, r }: { at: [number, number, number]; r: number }) {
  return (
    <mesh castShadow position={at} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[r, r, 0.09, 16]} />
      <meshStandardMaterial color="#fff3d2" />
    </mesh>
  );
}

function Skateboard() {
  return (
    <>
      <Block size={[0.46, 0.07, 1.15]} r={0.03} position={[0, 0.2, 0]} color="#e0457b" />
      <Block size={[0.42, 0.02, 1.05]} r={0.01} position={[0, 0.24, 0]} color="#22272f" />
      {[-1, 1].map((s) => <Block key={s} size={[0.46, 0.07, 0.34]} r={0.03} position={[0, 0.26, s * 0.7]} rotation-x={s * -0.4} color="#e0457b" />)}
      {[-1, 1].flatMap((x) => [-0.42, 0.42].map((z) => <Wheel key={`${x}${z}`} at={[x * 0.17, 0.09, z]} r={0.09} />))}
    </>
  );
}

function Scooter() {
  return (
    <>
      <Block size={[0.36, 0.08, 1.05]} r={0.03} position={[0, 0.18, -0.05]} color="#1f9a8a" />
      <Block size={[0.09, 1.15, 0.09]} r={0.03} position={[0, 0.72, 0.56]} rotation-x={-0.12} color="#c9d0d6" />
      <Block size={[0.86, 0.09, 0.09]} r={0.04} position={[0, 1.28, 0.49]} color="#22272f" />
      <Wheel at={[0, 0.13, 0.64]} r={0.14} />
      <Wheel at={[0, 0.13, -0.58]} r={0.14} />
    </>
  );
}
