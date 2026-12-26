'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3, type Mesh } from 'three';
import { loudnessAt, play } from './sound';
import { live } from './store';
import { hits } from './world';

const R = 0.3;
const axis = new Vector3();

/** A football in the park. Run into it. */
export function Ball() {
  const ref = useRef<Mesh>(null);
  const at = useRef({ x: 15.5, z: 34 });
  const speed = useRef({ x: 0, z: 0 });
  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const p = at.current;
    const v = speed.current;
    const dx = p.x - live.pos.x;
    const dz = p.z - live.pos.z;
    const gap = Math.hypot(dx, dz) || 1;
    if (gap < 0.75 && live.speed > 0.5) {
      const power = live.speed * 1.7;
      if (Math.hypot(v.x, v.z) < power * 0.6) play('kick');
      v.x = (dx / gap) * power;
      v.z = (dz / gap) * power;
    }
    const total = Math.hypot(v.x, v.z);
    if (total < 0.02) return;
    const parts = Math.ceil((total * dt) / 0.12);
    for (let i = 0; i < parts; i++) {
      for (const k of ['x', 'z'] as const) {
        const next = { ...p, [k]: p[k] + (v[k] * dt) / parts };
        if (hits(next, R)) {
          v[k] *= -0.7;
          if (total > 2) play('step', loudnessAt(p.x, p.z) * 2);
        } else p[k] = next[k];
      }
    }
    const drag = Math.exp(-0.9 * dt);
    v.x *= drag;
    v.z *= drag;
    const ball = ref.current!;
    ball.position.set(p.x, R + 0.1 + Math.abs(Math.sin(total * 0.9)) * Math.min(total * 0.03, 0.3), p.z);
    ball.rotateOnWorldAxis(axis.set(v.z, 0, -v.x).normalize(), (total * dt) / R);
  });
  return (
    <mesh ref={ref} castShadow position={[15.5, R + 0.1, 34]}>
      <icosahedronGeometry args={[R, 1]} />
      <meshStandardMaterial color="#fffaf0" flatShading />
      {[[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map((n) => (
        <mesh key={n.join()} position={[n[0] * R * 0.86, n[1] * R * 0.86, n[2] * R * 0.86]}>
          <sphereGeometry args={[0.09, 8, 6]} /><meshStandardMaterial color="#22272f" />
        </mesh>
      ))}
    </mesh>
  );
}
