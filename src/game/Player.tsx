'use client';
import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, PerspectiveCamera, Vector3, type DirectionalLight, type Group } from 'three';
import { Character, heroLook } from './Character';
import { GYM } from './Gym';
import { companies, type CompanyId } from '@/content/places';
import { play, rollWheels } from './sound';
import { kissing, live, useCity } from './store';
import { PODIUM, ROAD_HALF, ROADS_Z, TOWER, buildings, doorNear, rides, roofShows, step } from './world';

const SPEED = 5.4;
const RIDE_SPEED = { skateboard: 2, scooter: 2.2 };
const axis = (neg: string[], pos: string[]) =>
  Number(pos.some((k) => live.keys.has(k))) - Number(neg.some((k) => live.keys.has(k)));

function useKeyboard() {
  useEffect(() => {
    // Physical key codes, so WASD also works on a Cyrillic layout.
    const down = (e: KeyboardEvent) => {
      const { started, open, tour, moving, enter, hop, endTour } = useCity.getState();
      if (!started || open || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === 'KeyE') return moving ? undefined : enter();
      if (e.code === 'KeyF' && !e.repeat) return hop();
      if (e.code.startsWith('Arrow')) e.preventDefault();
      // Whoever wants to walk takes over from the tour.
      if (tour !== null && /^(Arrow|Key[WASD]$)/.test(e.code)) endTour();
      live.keys.add(e.code);
    };
    const up = (e: KeyboardEvent) => live.keys.delete(e.code);
    const reset = () => live.keys.clear();
    addEventListener('keydown', down);
    addEventListener('keyup', up);
    addEventListener('blur', reset);
    return () => {
      removeEventListener('keydown', down);
      removeEventListener('keyup', up);
      removeEventListener('blur', reset);
    };
  }, []);
}

export function Player() {
  useKeyboard();
  const ref = useRef<Group>(null);
  const night = useCity((s) => s.night);
  const inked = useCity((s) => s.inked);
  const ride = useCity((s) => (s.ride === null ? undefined : rides[s.ride].kind));
  const walked = useRef(0);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const { started, open, ride, moving: touring, arrive, setNear, setNearRide } = useCity.getState();
    let x = 0;
    let z = 0;
    let ease = 1;
    if (started && !open) {
      x = axis(['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight']) + live.stick.x;
      z = axis(['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown']) + live.stick.z;
      if (touring && live.way.length) {
        live.target = null;
        x = live.way[0].x - live.pos.x;
        z = live.way[0].z - live.pos.z;
        const left = Math.hypot(x, z);
        const last = live.way.length === 1;
        if (last) ease = MathUtils.clamp(left / 2.5, 0.2, 1);
        if (left < (last ? 0.25 : 0.7)) live.way.shift();
        if (!live.way.length) { x = z = 0; live.velocity = { x: 0, z: 0 }; live.heading = 0; arrive(); }
      } else if (x || z) live.target = null;
      else if (live.target) {
        x = live.target.x - live.pos.x;
        z = live.target.z - live.pos.z;
        if (Math.hypot(x, z) < 0.15) { live.target = null; x = z = 0; }
      }
    } else {
      live.target = null;
      live.keys.clear();
    }
    const held = kissing() && !open ? live.kiss : null;
    if (held) {
      x = z = 0;
      live.target = null;
      live.velocity = { x: 0, z: 0 };
      live.heading = held.heading;
      live.pos = { x: MathUtils.damp(live.pos.x, held.to.x, 9, dt), z: MathUtils.damp(live.pos.z, held.to.z, 9, dt) };
    }
    const length = Math.hypot(x, z);
    const power = touring ? ease : live.target ? 1 : Math.min(length, 1);
    const kind = ride === null ? null : rides[ride].kind;
    const top = SPEED * power * (kind ? RIDE_SPEED[kind] : 1);
    // Wheels gather speed and glide on, feet start and stop at once.
    const v = live.velocity;
    const grip = !kind ? 60 : live.target || touring ? 9 : 3.6;
    v.x = MathUtils.damp(v.x, length > 0.05 ? (x / length) * top : 0, grip, dt);
    v.z = MathUtils.damp(v.z, length > 0.05 ? (z / length) * top : 0, grip, dt);
    const speed = Math.hypot(v.x, v.z);
    live.speed = 0;
    if (speed > 0.15) {
      // Small steps, so nothing is skipped at full speed.
      const parts = Math.ceil((speed * dt) / 0.12);
      const before = live.pos;
      for (let i = 0; i < parts; i++) live.pos = step(live.pos, (v.x * dt) / parts, (v.z * dt) / parts);
      const moved = Math.hypot(live.pos.x - before.x, live.pos.z - before.z);
      if (moved < speed * dt * 0.2) { live.target = null; v.x = v.z = 0; } // ran into a wall
      live.speed = speed;
      if (length > 0.05) live.heading = Math.atan2(x, z);
      if (!kind && (walked.current += moved) > 1.15) { walked.current = 0; play('step'); }
    }
    rollWheels(kind ? live.speed / (SPEED * 2) : 0);
    let closest: number | null = null;
    if (started && ride === null) {
      let best = 1.7;
      live.rides.forEach((r, i) => {
        const gap = Math.hypot(r.x - live.pos.x, r.z - live.pos.z);
        if (gap < best) { best = gap; closest = i; }
      });
    }
    // On the tour the player takes the first board on the way, and doors stay quiet until the stop.
    if (touring && closest !== null && live.way.length) useCity.setState({ ride: closest });
    setNearRide(useCity.getState().tour !== null ? null : closest);
    setNear(started && !useCity.getState().moving ? doorNear(live.pos) : null);

    const g = ref.current!;
    const onRoad = Math.abs(live.pos.x) < ROAD_HALF || ROADS_Z.some((r) => Math.abs(live.pos.z - r) < ROAD_HALF);
    g.position.set(live.pos.x, MathUtils.damp(g.position.y, onRoad ? 0.05 : 0.12, 14, dt), live.pos.z);
    const turn = MathUtils.euclideanModulo(live.heading - g.rotation.y + Math.PI, Math.PI * 2) - Math.PI;
    g.rotation.y += turn * (1 - Math.exp(-(kind ? 7 : 14) * dt));
    live.turn = g.rotation.y;
    live.height = g.position.y;
  });

  return (
    <group ref={ref} position={[live.pos.x, 0.12, live.pos.z]}>
      <Character
        inked={inked}
        ride={ride}
        speed={() => live.speed}
        hug={kissing}
        look={heroLook(night)}
      />
    </group>
  );
}

const wantedPos = new Vector3();
const wantedLook = new Vector3();

/** Close-up on the start screen, then a tilted view from above that follows the player. */
export function CameraRig() {
  const look = useRef(new Vector3(live.pos.x, 1.2, live.pos.z));
  const ready = useRef(false);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  useFrame(({ size }, dt) => {
    const { started, open, near, picked, tour } = useCity.getState();
    const { x, z } = live.pos;
    const portrait = size.width < size.height;
    if (open === 'gym') {
      wantedPos.set(GYM.x + (portrait ? 0.6 : 1.9), 2, GYM.z + (portrait ? 8.6 : 6.8));
      wantedLook.set(GYM.x, portrait ? 0.35 : 0.98, GYM.z);
    } else if (started && near && near in companies) {
      // Step back to read the billboards and see the roof. With the card open, look at the part it talks about.
      const k = portrait ? 1.3 : 1;
      const home = buildings.find((b) => b.place === near)!;
      const big = near === 'productive';
      const project = open ? picked[near as CompanyId] ?? companies[near as CompanyId].projects[0] : null;
      const tower = project === 'platform';
      const part = big && open ? (tower ? TOWER.x : PODIUM.x) : 0;
      const aside = open && size.width > 1000 ? 5 : 0;
      const under = open && portrait ? 6 : 0;
      const at = (open ? home.x + part : (x + home.x) / 2) + aside;
      const far = tower ? 25 : big && !open ? 26 : 21;
      wantedPos.set(at, 13.5 * k, z + far * k);
      wantedLook.set(at, (tower ? 6.4 : 4.9) - under, z - 4);
    } else if (started && near === 'industries') {
      // All eleven billboards in one look.
      const k = portrait ? 1.3 : 1;
      wantedPos.set(x, 12 * k, z + 19 * k);
      wantedLook.set(x, 4.2, z - 3);
    } else if (started && near && roofShows.includes(near)) {
      // These places show their results on the roof, so look a little higher.
      const k = portrait ? 1.25 : 1;
      wantedPos.set(x, 13.4 * k, z + 18.5 * k);
      wantedLook.set(x, 2.6, z - 2);
    } else if (started) {
      const k = portrait ? 1.25 : 1.14;
      wantedPos.set(x, 15.5 * k, z + 14.5 * k);
      wantedLook.set(x, 0.8, z - 0.6);
    } else if (portrait) {
      wantedPos.set(x + 0.4, 1.6, z + 7);
      wantedLook.set(x, 0.1, z);
    } else {
      wantedPos.set(x - 0.6, 1.75, z + 5);
      wantedLook.set(x - 1.15, 1.05, z);
    }
    if (tour !== null && !open) {
      // The text of the tour covers the bottom of the screen, so the player stands higher.
      wantedPos.y += 1.5;
      wantedPos.z += 3;
      const company = near !== null && near in companies; // the longest texts
      wantedLook.y -= portrait ? (company ? 8.5 : 6.2) : company ? 5 : 3.2;
    }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const jump = camera.position.distanceTo(wantedPos) > 60; // in or out of the gym
    const ease = !ready.current || jump || (calm && camera.position.distanceTo(wantedPos) > 3) ? 1 : 1 - Math.exp(-4.2 * Math.min(dt, 0.05));
    ready.current = true;
    camera.position.lerp(wantedPos, ease);
    look.current.lerp(wantedLook, ease);
    camera.lookAt(look.current);
  });
  return null;
}

export function Sun() {
  const night = useCity((s) => s.night);
  const ref = useRef<DirectionalLight>(null);
  useFrame(() => {
    // The shadow area follows the player, which keeps shadows sharp on a small map.
    const sun = ref.current!;
    const at = useCity.getState().open === 'gym' ? GYM : live.pos;
    sun.position.set(at.x - 14, 26, at.z + 12);
    sun.target.position.set(at.x, 0, at.z - 3);
    sun.target.updateMatrixWorld();
  });
  return (
    <>
      <hemisphereLight args={night ? ['#7f95d6', '#3a4058', 1.6] : ['#eaf3ff', '#d3c3a6', 2.2]} />
      <directionalLight
        ref={ref}
        castShadow
        color={night ? '#9db4ff' : '#fff0d6'}
        intensity={night ? 0.75 : 2.6}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-24, 24, 22, -22, 1, 80]} />
      </directionalLight>
    </>
  );
}
