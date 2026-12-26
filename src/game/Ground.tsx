'use client';
import { useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import type { Group } from 'three';
import { Block, Copies, type Item } from './shapes';
import { live, useCity } from './store';
import { POND, ROADS_Z, ROAD_HALF, WALK_HALF, backdropTrees, benches, buildings, lamps, trees } from './world';

const LENGTH = 190;
const CENTRE_Z = 12;

export function Ground() {
  const night = useCity((s) => s.night);

  const walkTo = (e: ThreeEvent<MouseEvent>) => {
    // A drag is not a request to walk somewhere.
    if (e.delta > 8 || !useCity.getState().started) return;
    live.target = { x: e.point.x, z: e.point.z };
  };

  const dashes = useMemo<Item[]>(() => {
    const items: Item[] = [];
    for (let x = -90; x <= 90; x += 3) {
      if (Math.abs(x) > WALK_HALF) ROADS_Z.forEach((z) => items.push({ at: [x, 0.055, z], scale: [1.4, 0.02, 0.14] }));
    }
    for (let z = -60; z <= 105; z += 3) {
      if (ROADS_Z.every((r) => Math.abs(z - r) > WALK_HALF)) items.push({ at: [0, 0.055, z], scale: [0.14, 0.02, 1.4] });
    }
    return items;
  }, []);

  const crossings = useMemo<Item[]>(
    () =>
      ROADS_Z.flatMap((z) =>
        [-4.4, 4.4].flatMap((off) =>
          [-2.4, -1.44, -0.48, 0.48, 1.44, 2.4].flatMap((n): Item[] => [
            { at: [n, 0.056, z + off], scale: [0.5, 0.02, 1.7] },
            { at: [off, 0.056, z + n], scale: [1.7, 0.02, 0.5] },
          ]),
        ),
      ),
    [],
  );

  // Four pavement strips per street, split where the north–south road goes through.
  const pavements = useMemo<Item[]>(() => {
    const items: Item[] = [];
    const w = WALK_HALF - ROAD_HALF;
    const mid = (WALK_HALF + ROAD_HALF) / 2;
    const run = LENGTH / 2 - ROAD_HALF;
    for (const z of ROADS_Z) {
      for (const side of [-1, 1]) {
        for (const end of [-1, 1]) items.push({ at: [end * (ROAD_HALF + run / 2), 0.05, z + side * mid], scale: [run, 0.14, w] });
      }
    }
    // Along the north–south road: before the first street, between streets, after the last one.
    const edges = [ROADS_Z[0] - 66, ...ROADS_Z, ROADS_Z[ROADS_Z.length - 1] + 66];
    for (let i = 0; i < edges.length - 1; i++) {
      const from = edges[i] + (i ? WALK_HALF : 0);
      const to = edges[i + 1] - (i < edges.length - 2 ? WALK_HALF : 0);
      for (const side of [-1, 1]) items.push({ at: [side * mid, 0.05, (from + to) / 2], scale: [w, 0.14, to - from] });
    }
    return items;
  }, []);

  return (
    <group onClick={walkTo}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, CENTRE_Z]} receiveShadow>
        <planeGeometry args={[LENGTH, LENGTH]} />
        <meshStandardMaterial color={night ? '#47683f' : '#8fb861'} roughness={1} />
      </mesh>
      {ROADS_Z.map((z) => (
        <mesh key={z} rotation-x={-Math.PI / 2} position={[0, 0.03, z]} receiveShadow>
          <planeGeometry args={[LENGTH, ROAD_HALF * 2]} />
          <meshStandardMaterial color="#62656f" roughness={0.95} />
        </mesh>
      ))}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.035, CENTRE_Z]} receiveShadow>
        <planeGeometry args={[ROAD_HALF * 2, LENGTH]} />
        <meshStandardMaterial color="#62656f" roughness={0.95} />
      </mesh>
      <Copies items={pavements} shadow={false}><boxGeometry /><meshStandardMaterial color="#cbc5ba" roughness={0.95} /></Copies>
      <Copies items={dashes} shadow={false}><boxGeometry /><meshStandardMaterial color="#e9e5da" /></Copies>
      <Copies items={crossings} shadow={false}><boxGeometry /><meshStandardMaterial color="#e9e5da" /></Copies>
      {/* paved forecourts, so buildings meet the street */}
      {buildings.map((b) => (
        <mesh key={b.id} rotation-x={-Math.PI / 2} position={[b.x, 0.02, b.z]} receiveShadow>
          <planeGeometry args={[b.w + 1.6, b.d + 1.6]} />
          <meshStandardMaterial color="#b7b0a4" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/** Real light is expensive, so six lights move to whichever lamps are closest to the player. */
function LampLight() {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const near = [...lamps].sort(
      (a, b) => Math.hypot(a.x - live.pos.x, a.z - live.pos.z) - Math.hypot(b.x - live.pos.x, b.z - live.pos.z),
    );
    ref.current!.children.forEach((light, i) => light.position.set(near[i].x, 3.6, near[i].z + 0.6));
  });
  return (
    <group ref={ref}>
      {Array.from({ length: 6 }, (_, i) => <pointLight key={i} color="#ffbf66" intensity={26} distance={13} />)}
    </group>
  );
}

export function Scenery() {
  const night = useCity((s) => s.night);
  const all = useMemo(() => [...trees, ...backdropTrees], []);
  const size = (i: number) => 0.85 + ((i * 37) % 10) / 25;
  const trunks = useMemo<Item[]>(() => all.map((t, i) => ({ at: [t.x, 0.9, t.z], scale: size(i) })), [all]);
  const crowns = useMemo<Item[]>(
    () =>
      all.flatMap((t, i): Item[] => {
        const s = size(i);
        return [
          { at: [t.x, 2.5 * s, t.z], scale: [1.5 * s, 1.4 * s, 1.5 * s], turn: i },
          { at: [t.x + 0.5 * s, 3.4 * s, t.z - 0.2], scale: [1.05 * s, 1 * s, 1.05 * s], turn: i * 2 },
        ];
      }),
    [all],
  );
  const posts = useMemo<Item[]>(() => lamps.map((l) => ({ at: [l.x, 1.7, l.z], scale: [0.14, 3.4, 0.14] })), []);
  const bulbs = useMemo<Item[]>(() => lamps.map((l) => ({ at: [l.x, 3.5, l.z], scale: 0.27 })), []);
  const hedges = useMemo<Item[]>(
    () => [17.45, 28, 31].map((x) => ({ at: [x, 0.5, -38.4], scale: [2.4, 1, 0.9] })),
    [],
  );
  return (
    <>
      <Copies items={trunks}><cylinderGeometry args={[0.16, 0.24, 1.8, 8]} /><meshStandardMaterial color="#7a5638" /></Copies>
      <Copies items={crowns}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#5a9150" flatShading roughness={1} /></Copies>
      <Copies items={hedges}><boxGeometry /><meshStandardMaterial color="#4c8047" roughness={1} /></Copies>
      <Copies items={posts}><boxGeometry /><meshStandardMaterial color="#3b414b" /></Copies>
      <Copies items={bulbs} shadow={false}>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color="#fff3d2" emissive="#ffc35c" emissiveIntensity={night ? 2.4 : 0} />
      </Copies>
      {night && <LampLight />}
      <group position={[POND.x, 0, POND.z]}>
        <Block size={[POND.w, 0.3, POND.d]} r={0.14} position={[0, 0.1, 0]} color="#bdb6a8" />
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.27, 0]}>
          <planeGeometry args={[POND.w - 0.7, POND.d - 0.7]} />
          <meshStandardMaterial color="#5cb3cf" roughness={0.15} />
        </mesh>
      </group>
      {benches.map((b) => (
        <group key={b.x} position={[b.x, 0, b.z]}>
          <Block size={[b.w, 0.14, b.d]} position={[0, 0.5, 0]} color="#a9713f" />
          <Block size={[b.w, 0.5, 0.12]} position={[0, 0.85, 0.3]} color="#a9713f" />
          {[-0.8, 0.8].map((x) => <Block key={x} size={[0.14, 0.5, 0.5]} position={[x, 0.25, 0]} color="#3b414b" />)}
        </group>
      ))}
    </>
  );
}
