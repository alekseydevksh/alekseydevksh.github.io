'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Character, heroLook } from './Character';
import { exercises, poseAt, type Pose } from './lifts';
import { Block, Copies, type Item } from './shapes';
import { live, useCity } from './store';
import { signTexture } from './textures';

/** The gym interior is far outside the city; the camera jumps there when the door opens. */
export const GYM = { x: 300, z: 0 };
const PLATE_COLOURS = ['#c9382e', '#2f5fd0', '#e8b21c', '#2f8a55'];

function currentPose(): Pose {
  const { exercise } = useCity.getState();
  const { rep } = live;
  if (!rep) return poseAt(exercise, 0);
  const progress = (performance.now() - rep.at) / exercises[exercise].ms;
  if (progress >= 1) live.rep = null;
  return poseAt(exercise, progress, rep.good);
}

export function Gym() {
  const { night, inked, accent, exercise, plates } = useCity();
  const trim = accent ?? '#4d8a2e';
  const held = useRef<Group>(null);
  const look = useMemo(() => ({ ...heroLook(night), singlet: true }), [night]);
  const banner = useMemo(() => signTexture('FINISH THE SET', trim), [trim]);
  const boards = useMemo<Item[]>(() => [-6, -3, 0, 3, 6].map((x) => ({ at: [x, 0.012, 0.5], scale: [0.04, 0.02, 9] })), []);

  useFrame(() => {
    const pose = currentPose();
    held.current!.position.set(0, pose.y, pose.z);
    // The bell hangs from the hands and swings out with the arms.
    held.current!.rotation.x = exercise === 'swing' ? -Math.max(0, pose.y - 0.5) * 1.7 : 0;
  });

  return (
    <group position={[GYM.x, 0, GYM.z]}>
      <Block size={[24, 0.2, 16]} position={[0, -0.1, 2]} color="#4c525c" />
      <Copies items={boards} shadow={false}><boxGeometry /><meshStandardMaterial color="#3d434c" /></Copies>
      <Block size={[24, 8, 0.4]} position={[0, 4, -3.4]} color="#c9ced3" />
      <Block size={[24, 1.1, 0.44]} position={[0, 0.55, -3.38]} color="#7f8893" />
      <mesh position={[0, 3.2, -3.15]}><planeGeometry args={[6.6, 1.03]} /><meshBasicMaterial map={banner} toneMapped={false} /></mesh>
      <pointLight position={[0, 5, 4]} intensity={night ? 55 : 14} color="#ffe2b8" />
      <Block size={[4.2, 0.08, 2.6]} r={0.02} position={[0, 0.03, 0.2]} color="#a9713f" />

      <Rack />
      <Bells trim={trim} />

      <group position={[0, 0.07, -0.1]}>
        <Character look={look} pose={currentPose} inked={inked} />
        <group ref={held}>
          {exercise === 'swing' ? <Kettlebell trim={trim} scale={0.7 + plates * 0.12} /> : <Barbell plates={plates} />}
        </group>
      </group>
    </group>
  );
}

function Barbell({ plates }: { plates: number }) {
  return (
    <>
      <mesh castShadow rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.028, 0.028, 2.9, 12]} />
        <meshStandardMaterial color="#d5dae0" metalness={0.4} roughness={0.35} />
      </mesh>
      {Array.from({ length: plates }, (_, i) =>
        [-1, 1].map((s) => (
          <mesh key={`${i}${s}`} castShadow position={[s * (1.02 + i * 0.105), 0, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.42, 0.42, 0.09, 32]} />
            <meshStandardMaterial color={PLATE_COLOURS[i % PLATE_COLOURS.length]} roughness={0.6} />
          </mesh>
        )),
      )}
    </>
  );
}

function Kettlebell({ trim, scale }: { trim: string; scale: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow position={[0, -0.03, 0]}><torusGeometry args={[0.12, 0.028, 10, 24]} /><meshStandardMaterial color="#2b3038" /></mesh>
      <mesh castShadow position={[0, -0.27, 0]}><sphereGeometry args={[0.2, 24, 18]} /><meshStandardMaterial color="#2b3038" roughness={0.5} /></mesh>
      <mesh position={[0, -0.27, 0]}><cylinderGeometry args={[0.203, 0.203, 0.09, 28]} /><meshStandardMaterial color={trim} /></mesh>
    </group>
  );
}

function Rack() {
  return (
    <group position={[-4.2, 0, -2]}>
      {[-0.9, 0.9].map((x) => <Block key={x} size={[0.14, 2.8, 0.14]} position={[x, 1.4, 0]} color="#2b3038" />)}
      <Block size={[1.94, 0.14, 0.14]} position={[0, 2.75, 0]} color="#2b3038" />
      {[0.55, 1.5].map((y, row) =>
        [-0.5, 0, 0.5].map((x, i) => (
          <mesh key={`${y}${x}`} castShadow position={[x, y, 0.1]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.38, 0.38, 0.12, 28]} />
            <meshStandardMaterial color={PLATE_COLOURS[(i + row) % 4]} roughness={0.6} />
          </mesh>
        )),
      )}
    </group>
  );
}

function Bells({ trim }: { trim: string }) {
  return (
    <group position={[4.2, 0, -2]}>
      <Block size={[3, 0.12, 0.7]} position={[0, 0.75, 0]} color="#2b3038" />
      {[-1.3, 1.3].map((x) => <Block key={x} size={[0.12, 0.75, 0.6]} position={[x, 0.37, 0]} color="#2b3038" />)}
      {[-1, 0, 1].map((x, i) => (
        <group key={x} position={[x, 1.24 + i * 0.03, 0]}><Kettlebell trim={trim} scale={0.85 + i * 0.12} /></group>
      ))}
    </group>
  );
}
