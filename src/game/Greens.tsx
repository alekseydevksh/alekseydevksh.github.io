'use client';
import { useMemo } from 'react';
import { Block, Copies, type Item } from './shapes';
import { bushes, buildings, flowerBeds, planters } from './world';

const PETALS = ['#e8718f', '#ffc93c', '#fffaf0', '#a27bd0'];
/** The same numbers on every visit, so the city never changes between two renders. */
const noise = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };

/** Bushes, flower beds, planters at the doors and small gardens on the roofs. */
export function Greens() {
  const leaves = useMemo<Item[]>(() => [
    ...bushes.flatMap((b, i): Item[] => [
      { at: [b.x, 0.42, b.z], scale: [0.95, 0.72, 0.8], turn: i },
      { at: [b.x + 0.75, 0.32, b.z + 0.2], scale: [0.62, 0.5, 0.6], turn: i * 2 },
    ]),
    ...planters.flatMap((p, i) => [-0.45, 0, 0.45].map((dx, k): Item => ({ at: [p.x + dx, 0.62, p.z], scale: [0.32, 0.3 + noise(i * 3 + k) * 0.14, 0.27], turn: i + k }))),
    // Gardens stand at the back of a roof, behind whatever is shown there.
    ...buildings.filter((b) => b.id !== 'industries').flatMap((b, i): Item[] => {
      const w = b.id === 'productive' ? 12.2 : b.w;
      const x = b.id === 'productive' ? b.x - 6.6 : b.x;
      return [-1, 1].map((s) => ({ at: [x + s * (w / 2 - 1), b.h + 0.5, b.z - b.d / 2 + 0.95], scale: [0.75, 0.55, 0.55], turn: i + s }));
    }),
  ], []);
  const flowers = useMemo(() => {
    const spots: Item[] = flowerBeds.flatMap((bed, b) => Array.from({ length: 26 }, (_, i): Item => {
      const a = noise(b * 100 + i) * Math.PI * 2;
      const r = Math.sqrt(noise(b * 100 + i + 50));
      return { at: [bed.x + Math.cos(a) * r * bed.w / 2, 0.24 + noise(i + b) * 0.12, bed.z + Math.sin(a) * r * bed.d / 2], scale: 0.1 + noise(i * 7 + b) * 0.05 };
    }));
    planters.forEach((p, i) => [-0.55, -0.2, 0.2, 0.55].forEach((dx, k) => spots.push({ at: [p.x + dx, 0.86 + noise(i + k) * 0.08, p.z + 0.12], scale: 0.09 })));
    return PETALS.map((_, c) => spots.filter((_, i) => i % PETALS.length === c));
  }, []);
  const beds = useMemo<Item[]>(() => flowerBeds.map((b) => ({ at: [b.x, 0.05, b.z], scale: [b.w / 2 + 0.2, 0.16, b.d / 2 + 0.2] })), []);
  return (
    <>
      <Copies items={leaves}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#4f8a49" flatShading roughness={1} /></Copies>
      <Copies items={beds} shadow={false}><sphereGeometry args={[1, 20, 8]} /><meshStandardMaterial color="#5f9a4c" roughness={1} /></Copies>
      {flowers.map((items, i) => <Copies key={PETALS[i]} items={items} shadow={false}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color={PETALS[i]} /></Copies>)}
      {planters.map((p) => <Block key={`${p.x}${p.z}`} size={[p.w, 0.5, p.d]} position={[p.x, 0.3, p.z]} color="#8a6246" />)}
    </>
  );
}
