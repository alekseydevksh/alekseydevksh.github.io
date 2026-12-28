'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group, type Sprite } from 'three';
import { RobotBody } from './AiLine';
import { Character, type Look } from './Character';
import { Block } from './shapes';
import { loudnessAt, play, speak } from './sound';
import { KISS_MS, kissing, live, useCity } from './store';
import { bubbleTexture, heartTexture } from './textures';
import { POND } from './world';

const EDGE = 60;

function Car({ z, dir, start, color }: { z: number; dir: 1 | -1; start: number; color: string }) {
  const ref = useRef<Group>(null);
  const speed = useRef(6);
  const waiting = useRef(0);
  useFrame((_, dt) => {
    const car = ref.current!;
    // Cars brake for the player instead of driving through, and honk after a while.
    const ahead = (live.pos.x - car.position.x) * dir;
    const blocked = Math.abs(live.pos.z - z) < 1.9 && ahead > -2 && ahead < 6.5;
    speed.current = MathUtils.damp(speed.current, blocked ? 0 : 6, blocked ? 9 : 2, dt);
    waiting.current = blocked ? waiting.current + dt : 0;
    if (waiting.current > 1) {
      waiting.current = -3;
      play('horn', loudnessAt(car.position.x, z));
    }
    car.position.x += dir * speed.current * Math.min(dt, 0.05);
    if (car.position.x * dir > EDGE) car.position.x = -EDGE * dir;
  });
  return (
    <group ref={ref} position={[start, 0, z]} rotation-y={dir > 0 ? 0 : Math.PI}>
      <Block size={[3.3, 0.8, 1.6]} r={0.22} position={[0, 0.75, 0]} color={color} />
      <Block size={[1.8, 0.7, 1.4]} r={0.2} position={[-0.2, 1.4, 0]} color={color} />
      <Block size={[1.86, 0.42, 1.2]} r={0.05} position={[-0.2, 1.42, 0]} color="#35424d" />
      <Block size={[1.4, 0.42, 1.44]} r={0.05} position={[-0.2, 1.42, 0]} color="#35424d" />
      {[-1, 1].flatMap((x) => [-0.75, 0.75].map((wz) => (
        <mesh key={`${x}${wz}`} castShadow position={[x, 0.38, wz]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.38, 0.38, 0.26, 18]} />
          <meshStandardMaterial color="#23272d" />
        </mesh>
      )))}
      {[-0.5, 0.5].map((lz) => <Block key={lz} size={[0.08, 0.2, 0.3]} r={0.03} position={[1.64, 0.85, lz]} color="#fff3d2" />)}
    </group>
  );
}

const people: { look: Look; robot?: boolean; z: number; from: number; to: number; pace: number; pitch: number; lines: string[] }[] = [
  { look: { skin: '#c98d62', hair: '#2c1b14', shirt: '#3b7f9e', trousers: '#4a4038', shoes: '#eee6d8' }, z: 4.6, from: -31, to: -7, pace: 1.7, pitch: 57,
    lines: ['Nice glasses! Is that leopard?', 'Every company has its own building here.', 'That education platform launched in 4 months!'] },
  { look: { skin: '#f0c39d', hair: '#b8542a', shirt: '#e3c04a', trousers: '#39506b', shoes: '#6b3b2a' }, z: -3.7, from: 30, to: 7, pace: 1.4, pitch: 69,
    lines: ['My snake only eats TypeScript.', 'Have you fixed the pipes yet?', 'My first review had only three comments!'] },
  { look: { skin: '#8a5a3c', hair: '#1a1412', shirt: '#b6507a', trousers: '#2e3238', shoes: '#eee6d8' }, z: 28.4, from: 30, to: -30, pace: 1.6, pitch: 66,
    lines: ['That tower? 200 components moved to Next.js!', 'Eleven industries on one wall. Which one is yours?', 'Kick the ball, it is in the park.'] },
  { look: { skin: '#e2ab84', hair: '#d8b25a', shirt: '#4c9a72', trousers: '#5a4636', shoes: '#22272f' }, z: 46.6, from: -30, to: -7, pace: 1.5, pitch: 60,
    lines: ['I broke one app in the shop. The rest kept working!', 'One hour is sixty minutes. I checked.', 'One text, and it is on the web and the phone!'] },
  { look: { skin: '#f3cfae', hair: '#f3ecdc', shirt: '#1b1d21', trousers: '#33404d', shoes: '#eee6d8', bob: true }, z: 46.8, from: 30, to: 7, pace: 1.8, pitch: 71,
    lines: ['46 countries! Where to next?', 'Is that a swallow on your arm?', 'Race you to the gym!'] },
  { look: { skin: '#d9a27a', hair: '#3a2a20', shirt: '#d2622c', trousers: '#3b4552', shoes: '#eee6d8' }, z: -3.7, from: -31, to: -7, pace: 1.5, pitch: 62,
    lines: ['Thirty web apps on one roof!', 'Somebody finished all the tasks.', 'I love the smell of fresh components.'] },
  { look: { skin: '#f0c39d', hair: '#b8542a', shirt: '#e3c04a', trousers: '#39506b', shoes: '#6b3b2a' }, robot: true, z: 20.9, from: -30, to: -20, pace: 1.3, pitch: 80,
    lines: ['Beep. I write the code, a human reviews it.', 'My button was crooked. He noticed.', 'Tests are green. Ship it? Please?'] },
];
const TALK_MS = 3600;
const PAUSE_MS = 9000;

function Person({ look, robot, z, from, to, pace, pitch, lines }: (typeof people)[number]) {
  const ref = useRef<Group>(null);
  const goal = useRef(to);
  const speed = useRef(pace);
  const lastTalk = useRef(-PAUSE_MS);
  const said = useRef(0);
  const [line, setLine] = useState<string | null>(null);
  const [heart, setHeart] = useState(false);
  useEffect(() => {
    if (!look.bob) return;
    const key = (e: KeyboardEvent) => {
      const { started, open, tour, ride } = useCity.getState();
      const at = ref.current!.position;
      if (e.code !== 'KeyL' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !started || open || tour !== null || kissing()) return;
      if (Math.hypot(live.pos.x - at.x, live.pos.z - z) > 2.8) return;
      if (ride !== null) {
        Object.assign(live.rides[ride], { x: live.pos.x, z: live.pos.z + 1 });
        useCity.setState({ ride: null });
      }
      // Side by side for the camera, so both faces are in the picture.
      const side = live.pos.x < at.x ? -1 : 1;
      live.kiss = { at: performance.now(), to: { x: at.x + side * 1.02, z }, heading: (-side * Math.PI) / 2 };
      lastTalk.current = performance.now() - TALK_MS;
      play('bell');
      setHeart(true);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [look, z]);
  useFrame((_, dt) => {
    const g = ref.current!;
    const dx = live.pos.x - g.position.x;
    const dz = live.pos.z - z;
    const now = performance.now();
    const { started, open } = useCity.getState();
    const together = Boolean(look.bob) && kissing();
    if (heart && !together) setHeart(false);
    if (started && !open && !together && Math.hypot(dx, dz) < 2.6 && now - lastTalk.current > PAUSE_MS) {
      lastTalk.current = now;
      const text = live.speed > 7 ? 'Whoa, slow down!' : lines[said.current++ % lines.length];
      setLine(text);
      speak(text, pitch);
    }
    const talking = now - lastTalk.current < TALK_MS;
    if (!talking && line) setLine(null);

    const dir = Math.sign(goal.current - g.position.x);
    const blocked = Math.abs(dz) < 1 && dx * dir > 0 && dx * dir < 1.5;
    speed.current = blocked || talking || together ? 0 : pace;
    g.position.x += dir * speed.current * Math.min(dt, 0.05);
    const facing = talking || together ? Math.atan2(dx, dz) : (dir * Math.PI) / 2;
    const turn = MathUtils.euclideanModulo(facing - g.rotation.y + Math.PI, Math.PI * 2) - Math.PI;
    g.rotation.y += turn * (1 - Math.exp(-7 * dt));
    if (Math.abs(goal.current - g.position.x) < 0.1) goal.current = goal.current === to ? from : to;
  });
  return (
    <group ref={ref} position={[from, 0.12, z]}>
      {robot ? <RobotBody trim="#7a4fb0" /> : <Character look={look} speed={() => speed.current * 1.6} wave={() => performance.now() - lastTalk.current < 1300} hug={look.bob ? kissing : undefined} />}
      {heart && <Heart />}
      {line && <Bubble text={line} />}
    </group>
  );
}

function Heart() {
  const ref = useRef<Sprite>(null);
  const texture = useMemo(heartTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(() => {
    const heart = ref.current!;
    const at = live.kiss ? (performance.now() - live.kiss.at) / KISS_MS : 1;
    const grow = MathUtils.clamp((at - 0.14) / 0.12, 0, 1);
    const beat = 1 + Math.sin(at * 28) * 0.06;
    heart.scale.setScalar(Math.max(0.001, grow * (1.35 + Math.sin(grow * Math.PI) * 0.4) * beat));
    // Between the two heads, whichever side the player stands on.
    heart.position.y = 2.65 + at * 0.6;
    heart.material.opacity = MathUtils.clamp((1 - at) / 0.15, 0, 1);
  });
  // The parent turns towards the player, so half a step forward is the middle.
  return (
    <sprite ref={ref} position={[0, 2.65, 0.51]} scale={0.001} renderOrder={6}>
      <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}

function Bubble({ text }: { text: string }) {
  const { texture, ratio } = useMemo(() => bubbleTexture(text), [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite position={[0, 2.95, 0]} scale={[1.15 * ratio, 1.15, 1]} renderOrder={5}>
      <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}

/** Two ducks on the pond. They have opinions about visitors. */
function Ducks() {
  const ref = useRef<Group>(null);
  const last = useRef(0);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.35;
    ref.current!.children.forEach((duck, i) => {
      const a = t + i * 2.4;
      duck.position.set(Math.cos(a) * 2.5, 0.3 + Math.sin(clock.elapsedTime * 3 + i) * 0.02, Math.sin(a) * 1.05);
      duck.rotation.y = Math.atan2(-Math.sin(a) * 2.5, Math.cos(a) * 1.05);
    });
    const near = loudnessAt(POND.x, POND.z);
    if (near > 0.6 && clock.elapsedTime - last.current > 5 && useCity.getState().started) {
      last.current = clock.elapsedTime;
      play('quack', near);
    }
  });
  return (
    <group ref={ref} position={[POND.x, 0, POND.z]}>
      {['#fffaf0', '#8a6a48'].map((c) => (
        <group key={c}>
          <Block size={[0.42, 0.3, 0.68]} r={0.14} position={[0, 0.12, 0]} color={c} />
          <Block size={[0.28, 0.3, 0.28]} r={0.12} position={[0, 0.42, 0.26]} color={c === '#fffaf0' ? c : '#2f7a4f'} />
          <Block size={[0.15, 0.07, 0.18]} r={0.03} position={[0, 0.4, 0.47]} color="#f0a52e" />
        </group>
      ))}
    </group>
  );
}

export function Traffic() {
  return (
    <>
      <Car z={1.5} dir={1} start={-22} color="#e4a62b" />
      <Car z={-1.5} dir={-1} start={16} color="#4d9a78" />
      <Car z={25.5} dir={1} start={-34} color="#d8dde0" />
      <Car z={48.5} dir={-1} start={30} color="#c65a4a" />
      {people.map((p) => <Person key={p.pitch} {...p} />)}
      <Ducks />
    </>
  );
}
