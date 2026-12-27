'use client';
import { Canvas } from '@react-three/fiber';
import { Ball } from './Ball';
import { Buildings } from './Buildings';
import { Gym } from './Gym';
import { Greens } from './Greens';
import { Ground, Scenery } from './Ground';
import { CameraRig, Player, Sun } from './Player';
import { Rides } from './Rides';
import { useCity } from './store';
import { Traffic } from './Traffic';
import { Works } from './Works';

export default function Scene() {
  const night = useCity((s) => s.night);
  const inGym = useCity((s) => s.open === 'gym');
  const sky = night ? '#1c2540' : '#bfe0ee';
  return (
    <Canvas flat shadows="percentage" dpr={[1, 2]} camera={{ fov: 36, near: 0.1, far: 140 }}>
      <color attach="background" args={[sky]} />
      <fog attach="fog" args={[sky, 34, 78]} />
      <Sun />
      <Ground />
      <Scenery />
      <Greens />
      <Works />
      <Buildings />
      <Traffic />
      <Ball />
      {inGym && <Gym />}
      <Player />
      {/* After the player, or a ridden board would trail one frame behind and twitch. */}
      <Rides />
      <CameraRig />
    </Canvas>
  );
}
