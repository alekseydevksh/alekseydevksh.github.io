'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { landTexture } from './globe';
import { Block, Copies, type Item } from './shapes';
import { FIX_COUNT, useCity } from './store';
import { signTexture } from './textures';
import { Juniors } from './WorkRoofs';
import type { BuildingData } from './world';

const GOLD = '#e8b12a';
const DARK = '#2b3038';

/** The market has no walls: a frame (the shell) and three stalls (the remotes). */
export function MarketBody({ b, trim }: { b: { w: number; d: number; h: number }; trim: string }) {
  const broken = useCity((s) => s.broken);
  const posts = useMemo<Item[]>(
    () => [-1, 1].flatMap((x) => [-1, 1].map((z): Item => ({ at: [x * (b.w / 2 - 0.15), b.h / 2, z * (b.d / 2 - 0.15)], scale: [0.26, b.h, 0.26] }))),
    [b],
  );
  return (
    <>
      <Block size={[b.w, 0.16, b.d]} r={0.04} position={[0, 0.06, 0]} color="#c9a877" />
      <Copies items={posts}><boxGeometry /><meshStandardMaterial color="#7a5638" /></Copies>
      {[-1, 1].map((z) => <Block key={z} size={[b.w, 0.26, 0.26]} position={[0, b.h, z * (b.d / 2 - 0.15)]} color="#7a5638" />)}
      {broken.map((down, i) => <Stall key={i} x={(i - 1) * 3.3} down={down} trim={trim} goods={i} />)}
    </>
  );
}

const goods = [
  ['#e9e2d2', '#3b7f9e', '#e9e2d2'],
  ['#cf3f35', '#e8a71c', '#5a9b45'],
  ['#8a5fb0', '#d9738f', '#4d9a9a'],
];

function Stall({ x, down, trim, goods: kind }: { x: number; down: boolean; trim: string; goods: number }) {
  const roof = useRef<Group>(null);
  const smoke = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    const r = roof.current!;
    r.rotation.z = MathUtils.damp(r.rotation.z, down ? 0.42 : 0, 7, dt);
    r.position.y = MathUtils.damp(r.position.y, down ? 1.75 : 2.35, 7, dt);
    smoke.current?.children.forEach((puff, i) => {
      const t = (clock.elapsedTime * 0.45 + i / 3) % 1;
      puff.position.set(Math.sin(t * 5 + i) * 0.25, 2 + t * 2.4, 0.4);
      puff.scale.setScalar(0.25 + t * 0.5);
    });
  });
  const stripes = useMemo<Item[]>(() => [-1.05, -0.35, 0.35, 1.05].map((sx) => ({ at: [sx, 0.02, 0], scale: [0.36, 0.13, 2.5] })), []);
  return (
    <group position={[x, 0, 0.5]}>
      <Block size={[2.7, 1, 1.3]} position={[0, 0.6, 0.4]} color="#a9713f" />
      {goods[kind].map((colour, i) => (
        <Block key={i} size={[0.74, 0.34, 0.9]} position={[(i - 1) * 0.86, 1.22, 0.4]} color={down ? '#77736c' : colour} />
      ))}
      <group ref={roof} position={[0, 2.35, 0.2]}>
        <group rotation-x={0.24}>
          <Block size={[2.85, 0.11, 2.5]} r={0.04} color={down ? '#8b8880' : '#fffaf0'} />
          <Copies items={stripes}><boxGeometry /><meshStandardMaterial color={down ? '#6d6a64' : trim} /></Copies>
        </group>
      </group>
      {down && (
        <group ref={smoke}>
          {[0, 1, 2].map((i) => (
            <mesh key={i}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#8d9096" transparent opacity={0.75} flatShading /></mesh>
          ))}
        </group>
      )}
    </group>
  );
}

/** What sits on the roofs and reacts to the games inside. */
export function Roof({ b, trim }: { b: BuildingData; trim: string }) {
  switch (b.id) {
    case 'underground': return <Pipes y={b.h} trim={trim} />;
    case 'travel': return <Globe y={b.h} trim={trim} />;
    case 'control': return <Gauge y={b.h} trim={trim} />;
    case 'team': return <Juniors y={b.h} trim={trim} />;
    default: return null;
  }
}

export function Pencil({ y, trim }: { y: number; trim: string }) {
  const launched = useCity((s) => s.launched);
  const ref = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    const g = ref.current!;
    // The pencil stands up and writes in the air once the school is open.
    const wobble = launched ? Math.sin(clock.elapsedTime * 3) * 0.12 : 0;
    g.rotation.z = MathUtils.damp(g.rotation.z, (launched ? 0.35 : Math.PI / 2 - 0.12) + wobble, 5, dt);
    g.position.y = MathUtils.damp(g.position.y, y + (launched ? 2.7 : 0.75), 5, dt);
  });
  return (
    <group ref={ref} position={[0, y + 0.75, 0.6]} rotation-z={Math.PI / 2 - 0.12}>
      <mesh castShadow><cylinderGeometry args={[0.42, 0.42, 3.4, 6]} /><meshStandardMaterial color="#f0bb2e" flatShading /></mesh>
      <mesh castShadow position={[0, -2.1, 0]} rotation-x={Math.PI}><coneGeometry args={[0.42, 0.8, 6]} /><meshStandardMaterial color="#ecc9a0" flatShading /></mesh>
      <mesh position={[0, -2.4, 0]} rotation-x={Math.PI}><coneGeometry args={[0.14, 0.28, 6]} /><meshStandardMaterial color={DARK} /></mesh>
      <mesh castShadow position={[0, 1.95, 0]}><cylinderGeometry args={[0.42, 0.42, 0.5, 16]} /><meshStandardMaterial color={trim} /></mesh>
    </group>
  );
}

export function Coins({ y }: { y: number }) {
  const released = useCity((s) => s.released);
  const coins = useRef<Group>(null);
  const grown = useRef(0);
  useFrame((_, dt) => {
    grown.current = MathUtils.damp(grown.current, released ? 1 : 0, 3, dt);
    // Ten coins before, fifteen after: 50% more.
    coins.current!.children.forEach((coin, i) => {
      const k = i < 10 ? 1 : MathUtils.clamp(grown.current * 5.3 - (i - 10), 0, 1);
      coin.scale.setScalar(Math.max(k, 0.001));
      coin.position.y = 0.12 + i * 0.22 + (1 - k) * 1.5;
    });
  });
  return (
    <group ref={coins} position={[0, y + 0.25, 0.4]}>
      {Array.from({ length: 15 }, (_, i) => (
        <mesh key={i} castShadow position={[0, 0.12 + i * 0.22, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.19, 28]} />
          <meshStandardMaterial color={i % 2 ? GOLD : '#f4c74e'} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

export function Cups({ y }: { y: number }) {
  return (
    <>
      <Cup x={-1.4} y={y + 0.25} colour={GOLD} scale={1.3} />
      <Cup x={1.6} y={y + 0.25} colour="#b87333" scale={1} />
    </>
  );
}

function Cup({ x, y, colour, scale }: { x: number; y: number; colour: string; scale: number }) {
  const metal = <meshStandardMaterial color={colour} roughness={0.35} />;
  return (
    <group position={[x, y, 0.8]} scale={scale}>
      <Block size={[1.1, 0.4, 1.1]} position={[0, 0.2, 0]} color={DARK} />
      <mesh castShadow position={[0, 0.7, 0]}><cylinderGeometry args={[0.12, 0.3, 0.65, 18]} />{metal}</mesh>
      <mesh castShadow position={[0, 1.55, 0]}><cylinderGeometry args={[0.72, 0.28, 1.15, 26]} />{metal}</mesh>
      {[-0.72, 0.72].map((h) => <mesh key={h} castShadow position={[h, 1.65, 0]}><torusGeometry args={[0.3, 0.075, 10, 22]} />{metal}</mesh>)}
    </group>
  );
}

function Pipes({ y, trim }: { y: number; trim: string }) {
  const piped = useCity((s) => s.piped);
  const drops = useRef<Group>(null);
  useFrame(({ clock }) => {
    drops.current?.children.forEach((d, i) => {
      const t = (clock.elapsedTime * 0.6 + i / 4) % 1;
      d.position.set(-1.9 + t * 3.8, 2.02, 0.8);
    });
  });
  const colour = piped ? trim : '#8b919a';
  return (
    <group position={[0, y, 0]}>
      {[-1.9, 1.9].map((x) => (
        <group key={x} position={[x, 0, 0.8]}>
          <mesh castShadow position={[0, 1, 0]}><cylinderGeometry args={[0.3, 0.3, 2, 18]} /><meshStandardMaterial color={colour} /></mesh>
          <mesh castShadow position={[0, 0.5, 0]}><cylinderGeometry args={[0.42, 0.42, 0.26, 18]} /><meshStandardMaterial color={DARK} /></mesh>
          <mesh castShadow position={[0, 2, 0]}><sphereGeometry args={[0.36, 18, 14]} /><meshStandardMaterial color={colour} /></mesh>
        </group>
      ))}
      <mesh castShadow position={[0, 2, 0.8]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.3, 0.3, 3.8, 18]} />
        <meshStandardMaterial color={colour} transparent={piped} opacity={piped ? 0.4 : 1} />
      </mesh>
      {piped && (
        <group ref={drops}>
          {[0, 1, 2, 3].map((i) => <mesh key={i}><sphereGeometry args={[0.2, 14, 10]} /><meshBasicMaterial color="#e9fbff" /></mesh>)}
        </group>
      )}
    </group>
  );
}

function Gauge({ y, trim }: { y: number; trim: string }) {
  const needle = useRef<Group>(null);
  const done = useCity((s) => s.fixed.length / FIX_COUNT);
  useFrame(({ clock }, dt) => {
    const goal = 1.15 - done * 1.85 + Math.sin(clock.elapsedTime * 9) * 0.02;
    needle.current!.rotation.z = MathUtils.damp(needle.current!.rotation.z, goal, 4, dt);
  });
  return (
    <group position={[0, y + 1.9, 0.8]} rotation-x={-0.2}>
      <mesh castShadow rotation-x={Math.PI / 2}><cylinderGeometry args={[1.7, 1.7, 0.34, 40]} /><meshStandardMaterial color={DARK} /></mesh>
      <mesh position={[0, 0, 0.18]}><circleGeometry args={[1.5, 40]} /><meshStandardMaterial color="#fffaf0" /></mesh>
      {/* slow, better, good */}
      {['#cf4a2c', '#e8a71c', '#2f9a5d'].map((c, i) => (
        <mesh key={c} position={[0, 0, 0.19]}>
          <ringGeometry args={[1.05, 1.38, 20, 1, Math.PI * (0.9 - i * 0.29) - 0.25 * 0.9, Math.PI * 0.27]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      <group ref={needle} position={[0, 0, 0.24]} rotation-z={1.15}>
        <Block size={[0.13, 1.15, 0.06]} r={0.03} position={[0, 0.5, 0]} color={DARK} />
      </group>
      <mesh position={[0, 0, 0.27]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.2, 0.2, 0.1, 18]} /><meshStandardMaterial color={trim} /></mesh>
    </group>
  );
}

/** Countries turn gold as they get stamped inside. A plane never stops circling. */
function Globe({ y, trim }: { y: number; trim: string }) {
  const stamped = useCity((s) => s.stamped);
  const texture = useMemo(() => landTexture(stamped), [stamped]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ball = useRef<Group>(null);
  const orbit = useRef<Group>(null);
  useFrame((_, dt) => {
    ball.current!.rotation.y += dt * 0.25;
    orbit.current!.rotation.y += dt * 0.8;
  });
  return (
    <group position={[0, y + 0.25, 0.4]}>
      <Block size={[1.8, 0.35, 1.8]} position={[0, 0.17, 0]} color={DARK} />
      <group position={[0, 2.15, 0]} rotation-z={-0.35}>
        <group ref={ball}>
          <mesh castShadow><sphereGeometry args={[1.65, 48, 32]} /><meshStandardMaterial map={texture} roughness={0.7} /></mesh>
        </group>
        <mesh rotation-y={Math.PI / 2} castShadow><torusGeometry args={[1.85, 0.07, 10, 48, Math.PI]} /><meshStandardMaterial color={DARK} /></mesh>
      </group>
      <group ref={orbit} position={[0, 2.5, 0]} rotation-x={0.25}>
        <group position={[2.6, 0, 0]}>
          <Block size={[0.34, 0.34, 1.5]} r={0.16} color="#fffaf0" />
          <Block size={[1.7, 0.08, 0.4]} r={0.04} position={[0, 0, 0.05]} color={trim} />
          <Block size={[0.7, 0.07, 0.24]} r={0.03} position={[0, 0.06, 0.62]} color={trim} />
          <Block size={[0.07, 0.42, 0.28]} r={0.03} position={[0, 0.25, 0.62]} color={trim} />
        </group>
      </group>
    </group>
  );
}

/** Sand runs for a minute, then the glass turns over. A well tracked hour turns the sand gold. */
export function Hourglass({ y, trim }: { y: number; trim: string }) {
  const tracked = useCity((s) => s.tracked);
  const glass = useRef<Group>(null);
  const upper = useRef<Group>(null);
  const lower = useRef<Group>(null);
  useFrame(({ clock }) => {
    const run = 20;
    const t = clock.elapsedTime % run;
    const turn = Math.min(t / 1.2, 1);
    const left = 1 - Math.max(0, (t - 1.2) / (run - 1.2));
    glass.current!.rotation.z = (1 - turn) * (1 - turn) * Math.PI;
    upper.current!.scale.setScalar(Math.max(left, 0.05));
    lower.current!.scale.set(1, Math.max(1 - left, 0.05), 1);
  });
  const sand = <meshStandardMaterial color={tracked ? GOLD : '#e6c795'} />;
  const clear = <meshStandardMaterial color="#d8eef4" transparent opacity={0.4} roughness={0.1} depthWrite={false} />;
  return (
    <group position={[0, y + 2.15, 0.6]}>
      <group ref={glass}>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh castShadow position={[0, s * 1.72, 0]}><cylinderGeometry args={[1.2, 1.2, 0.24, 28]} /><meshStandardMaterial color={trim} /></mesh>
            <mesh position={[0, s * 0.8, 0]}><cylinderGeometry args={s > 0 ? [0.95, 0.12, 1.6, 28] : [0.12, 0.95, 1.6, 28]} />{clear}</mesh>
          </group>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={i} castShadow position={[Math.sin(i * 2.1) * 1.05, 0, Math.cos(i * 2.1) * 1.05]}><cylinderGeometry args={[0.07, 0.07, 3.3, 8]} /><meshStandardMaterial color={DARK} /></mesh>
        ))}
        <group ref={upper}><mesh position={[0, 0.65, 0]}><cylinderGeometry args={[0.7, 0.06, 1.2, 24]} />{sand}</mesh></group>
        <group ref={lower} position={[0, -1.58, 0]}><mesh position={[0, 0.45, 0]}><coneGeometry args={[0.8, 0.9, 24]} />{sand}</mesh></group>
      </group>
    </group>
  );
}

/** Shopping bags: one huge bag with a number on it, or a row of three small ones. */
export function Bags({ y, trim, label }: { y: number; trim: string; label?: string }) {
  const texture = useMemo(() => signTexture(label ?? 'SHOP', trim, 512), [label, trim]);
  useEffect(() => () => texture.dispose(), [texture]);
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    ref.current!.children.forEach((bag, i) => { bag.rotation.z = Math.sin(clock.elapsedTime * 1.6 + i) * 0.03; });
  });
  return (
    <group ref={ref} position={[0, y + 0.22, 0.8]}>
      {(label ? [0] : [-2.7, 0, 2.7]).map((x) => (
        <group key={x} position={[x, 0, 0]} scale={label ? 1.5 : 0.95}>
          <Block size={[2, 2, 1]} r={0.05} position={[0, 1, 0]} color={trim} />
          <mesh castShadow position={[0, 2, 0]}><torusGeometry args={[0.45, 0.07, 10, 24, Math.PI]} /><meshStandardMaterial color={DARK} /></mesh>
          <mesh position={[0, 1, 0.51]}><planeGeometry args={[1.8, 0.56]} /><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
        </group>
      ))}
    </group>
  );
}

const PAGES = ['#3b7f9e', '#a8437a', '#2f7a5a', '#c0621a', '#7a4fb0', '#b8452f'];

/** One small browser window per application. */
export function Screens({ y, columns, rows, count }: { y: number; columns: number; rows: number; count: number }) {
  const size = columns > 4 ? 1.15 : 2.7;
  const cells = useMemo(() => Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns);
    const inRow = Math.min(columns, count - row * columns);
    return { x: ((i % columns) - (inRow - 1) / 2) * size * 1.08, y: (rows - 1 - row + 0.5) * size * 0.78 };
  }), [columns, rows, count, size]);
  const layer = (dx: number, dy: number, w: number, h: number, z: number): Item[] =>
    cells.map((c) => ({ at: [c.x + dx * size, c.y + dy * size, z], scale: [w * size, h * size, 0.1] }));
  return (
    <group position={[0, y + 0.4, 0.8]} rotation-x={-0.14}>
      <Copies items={layer(0, 0, 1, 0.7, 0)}><boxGeometry /><meshStandardMaterial color="#fffaf0" /></Copies>
      <Copies items={layer(0, 0.29, 1, 0.13, 0.03)} shadow={false}><boxGeometry /><meshStandardMaterial color={DARK} /></Copies>
      {PAGES.map((colour, k) => {
        const own = layer(-0.2, -0.05, 0.42, 0.36, 0.03).filter((_, i) => i % PAGES.length === k);
        return own.length > 0 && <Copies key={colour} items={own} shadow={false}><boxGeometry /><meshStandardMaterial color={colour} /></Copies>;
      })}
      <Copies items={[...layer(0.24, 0.07, 0.34, 0.06, 0.03), ...layer(0.24, -0.07, 0.34, 0.06, 0.03)]} shadow={false}><boxGeometry /><meshStandardMaterial color="#b9b3a6" /></Copies>
    </group>
  );
}
