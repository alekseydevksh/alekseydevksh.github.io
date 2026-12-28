'use client';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Path, Shape, Vector3, type Group } from 'three';
import type { InkId } from '@/content/ink';
import type { Pose } from './lifts';
import type { RideKind } from './world';
import { Block } from './shapes';
import { fineLineTexture, leopardTexture, tattooTexture } from './textures';

export interface Look {
  skin: string;
  hair: string;
  shirt: string;
  trousers: string;
  shoes: string;
  /** Aliaksei's own details: bun, beard, leopard glasses and tattoos. */
  hero?: boolean;
  /** A straight bob with a fringe, a nose ring and tattooed forearms. */
  bob?: boolean;
  /** Wrestling singlet for the gym, in leopard to match the glasses. */
  singlet?: boolean;
}

export const heroLook = (night: boolean): Look => ({
  skin: '#e8b692',
  hair: '#3a281f',
  shirt: night ? '#1b1d21' : '#f7f5ef',
  trousers: '#262a33',
  shoes: '#15171a',
  hero: true,
});

const WALK_SPEED = 5;
const HIP = 0.52;
const SHOULDER = { x: 0.39, y: 1.0 };
const ARM = 0.52;
const DOWN = new Vector3(0, -1, 0);
const reach = new Vector3();

interface Props {
  look: Look;
  speed?: () => number;
  /** When set, the hands hold something and the walk is off. */
  pose?: () => Pose;
  inked?: InkId[];
  /** Standing on a board or a scooter instead of walking. */
  ride?: RideKind;
  /** Raises one arm to say hello. */
  wave?: () => boolean;
  /** Leans in with both arms forward. */
  hug?: () => boolean;
}

const NO_INK: InkId[] = [];

export function Character({ look, speed = () => 0, pose, inked = NO_INK, ride, wave, hug }: Props) {
  const all = useRef<Group>(null);
  const body = useRef<Group>(null);
  const legL = useRef<Group>(null);
  const legR = useRef<Group>(null);
  const armL = useRef<Group>(null);
  const armR = useRef<Group>(null);
  const phase = useRef(0);
  const swing = useRef(0);

  useFrame((state, dt) => {
    const b = body.current!;
    if (pose) {
      const p = pose();
      // Lean around the hips, not around the feet.
      b.rotation.x = p.lean;
      b.position.set(0, HIP - HIP * Math.cos(p.lean) - p.drop, -HIP * Math.sin(p.lean) - p.drop * 0.6);
      b.updateMatrix();
      const toBody = b.matrix.clone().invert();
      ([[armL, 1], [armR, -1]] as const).forEach(([arm, side]) => {
        reach.set(p.grip * side, p.y, p.z).applyMatrix4(toBody);
        reach.sub(arm.current!.position);
        arm.current!.scale.y = reach.length() / ARM;
        arm.current!.quaternion.setFromUnitVectors(DOWN, reach.normalize());
      });
      ([[legL, 1], [legR, -1]] as const).forEach(([leg, side]) => {
        leg.current!.position.set(0.2 * side, HIP - p.drop, -p.drop * 0.6);
        leg.current!.scale.y = (HIP - p.drop) / HIP;
        leg.current!.rotation.z = 0.1 * side;
      });
      return;
    }
    const v = speed();
    const stand = all.current!;
    stand.position.y = ride ? 0.24 : 0;
    // Sideways on a skateboard, face forward on a scooter.
    stand.rotation.y = MathUtils.damp(stand.rotation.y, ride === 'skateboard' ? 1.2 : 0, 10, dt);
    if (ride) {
      const sway = Math.sin(state.clock.elapsedTime * 2.6) * 0.06 * Math.min(v / WALK_SPEED, 1);
      const board = ride === 'skateboard';
      legL.current!.rotation.set(board ? 0 : -0.3, 0, board ? 0.3 : 0);
      legR.current!.rotation.set(board ? 0 : 0.3, 0, board ? -0.3 : 0);
      armL.current!.rotation.set(board ? 0 : -1.35, 0, board ? 0.95 + sway : 0.05);
      armR.current!.rotation.set(board ? 0 : -1.35, 0, board ? -0.75 + sway : -0.05);
      b.position.y = 0;
      b.rotation.z = board ? sway : 0;
      return;
    }
    b.rotation.z = 0;
    phase.current += dt * (4 + v * 1.7);
    swing.current = MathUtils.damp(swing.current, Math.min(v / WALK_SPEED, 1), 12, dt);
    const s = Math.sin(phase.current) * 0.85 * swing.current;
    legL.current!.rotation.set(s, 0, 0);
    legR.current!.rotation.set(-s, 0, 0);
    armL.current!.rotation.set(-s * 0.9, 0, 0.12);
    if (wave?.()) armR.current!.rotation.set(0, 0, -2.6 + Math.sin(state.clock.elapsedTime * 11) * 0.3);
    else armR.current!.rotation.set(s * 0.9, 0, -0.12);
    const breathe = Math.sin(state.clock.elapsedTime * 2) * 0.008;
    const close = Boolean(hug?.());
    b.rotation.x = MathUtils.damp(b.rotation.x, close ? 0.13 : 0, 9, dt);
    if (close) {
      armL.current!.rotation.set(-1.15, 0, -0.1);
      armR.current!.rotation.set(-1.15, 0, 0.1);
    }
    b.position.y = breathe + Math.abs(Math.cos(phase.current)) * 0.06 * swing.current;
  });

  const { skin, hair, shirt, trousers, shoes, hero, bob, singlet } = look;
  const fabric = useMemo(() => (singlet ? leopardTexture(1.4) : null), [singlet]);
  useEffect(() => () => fabric?.dispose(), [fabric]);
  const leopard = fabric && <meshStandardMaterial map={fabric} roughness={0.7} />;

  return (
    <group ref={all}>
      {([[legL, 0.145], [legR, -0.145]] as const).map(([ref, x]) => (
        <group key={x} ref={ref} position={[x, HIP, 0]}>
          <Block size={[0.25, 0.46, 0.27]} position={[0, -0.19, 0]} color={leopard ? skin : trousers} />
          {leopard && <Block size={[0.27, 0.2, 0.29]} position={[0, -0.07, 0]}>{leopard}</Block>}
          <Block size={[0.26, 0.13, 0.38]} position={[0, -0.45, 0.05]} color={shoes} />
        </group>
      ))}
      <group ref={body}>
        <Block size={[0.6, 0.6, 0.38]} r={0.1} position={[0, 0.78, 0]} color={leopard ? skin : shirt} />
        {leopard && (
          <>
            <Block size={[0.62, 0.4, 0.4]} r={0.08} position={[0, 0.68, 0]}>{leopard}</Block>
            {[-0.17, 0.17].map((x) => (
              <Block key={x} size={[0.1, 0.32, 0.41]} r={0.03} position={[x, 0.94, 0]}>{leopard}</Block>
            ))}
          </>
        )}
        <Arm ref_={armL} side={1} look={look} ink="swallow" coloured={inked.includes('swallow')} />
        <Arm ref_={armR} side={-1} look={look} ink="snake" coloured={inked.includes('snake')} />
        <group position={[0, 1.08, 0]}>
          <Block size={[0.8, 0.72, 0.7]} r={0.17} position={[0, 0.36, 0]} color={skin} />
          <Block size={[0.88, 0.28, 0.78]} r={0.13} position={[0, 0.68, -0.02]} color={hair} />
          <Block size={[0.86, 0.5, 0.26]} r={0.12} position={[0, 0.44, -0.28]} color={hair} />
          {[-0.17, 0.17].map((x) => (
            <Block key={x} size={[0.07, 0.11, 0.03]} r={0.02} position={[x, 0.37, 0.35]} color="#1d1512" />
          ))}
          {hero && <HeroFace hair={hair} skin={skin} />}
          {bob && <BobFace hair={hair} skin={skin} />}
        </group>
      </group>
    </group>
  );
}

function Arm({ ref_, side, look, ink, coloured }: {
  ref_: RefObject<Group | null>; side: 1 | -1; look: Look; ink: InkId; coloured: boolean;
}) {
  const { skin, shirt, hero, bob, singlet } = look;
  const texture = useMemo(
    () => (hero ? tattooTexture(skin, ink, coloured) : bob ? fineLineTexture(skin, side) : null),
    [hero, bob, skin, ink, coloured, side],
  );
  useEffect(() => () => texture?.dispose(), [texture]);
  return (
    <group ref={ref_} position={[SHOULDER.x * side, SHOULDER.y, 0]} rotation-z={0.12 * side}>
      <Block size={[0.21, 0.25, 0.25]} r={0.07} position={[0, -0.07, 0]} color={singlet ? skin : shirt} />
      <mesh castShadow position={[0, -0.32, 0]}>
        <boxGeometry args={[0.19, 0.32, 0.2]} />
        {/* The key rebuilds the material when a texture appears or changes. */}
        {texture
          ? <meshStandardMaterial key={texture.uuid} map={texture} roughness={0.8} />
          : <meshStandardMaterial color={skin} roughness={0.8} />}
      </mesh>
      <Block size={[0.19, 0.15, 0.2]} r={0.07} position={[0, -0.53, 0]} color={skin} />
    </group>
  );
}

/** Wayfarer outline: a wide, slightly raised top corner and a narrower round bottom. */
function wayfarer<T extends Path>(path: T, grow: number, outer: 1 | -1): T {
  const g = grow;
  const p = (x: number, y: number) => [x * outer, y] as const;
  path.moveTo(...p(-0.1 - g, 0.075 + g));
  path.lineTo(...p(0.125 + g, 0.095 + g));
  path.quadraticCurveTo(...p(0.165 + g, 0.095 + g), ...p(0.15 + g, 0.05));
  path.lineTo(...p(0.125 + g, -0.045));
  path.quadraticCurveTo(...p(0.105 + g, -0.1 - g), ...p(0.05, -0.1 - g));
  path.lineTo(...p(-0.045, -0.1 - g));
  path.quadraticCurveTo(...p(-0.1 - g, -0.1 - g), ...p(-0.115 - g, -0.04));
  path.lineTo(...p(-0.13 - g, 0.045));
  path.quadraticCurveTo(...p(-0.135 - g, 0.075 + g), ...p(-0.1 - g, 0.075 + g));
  return path;
}

function Glasses() {
  const print = useMemo(() => leopardTexture(3.2), []);
  const armPrint = useMemo(() => leopardTexture(1.4, 0.3), []);
  const sides = useMemo(
    () =>
      ([1, -1] as const).map((outer) => {
        const frame = wayfarer(new Shape(), 0.034, outer);
        frame.holes.push(wayfarer(new Path(), 0, outer));
        return { outer, frame, lens: wayfarer(new Shape(), 0.004, outer) };
      }),
    [],
  );
  return (
    <group position={[0, 0.385, 0.36]}>
      {sides.map(({ outer, frame, lens }) => (
        <group key={outer} position={[0.18 * outer, 0, 0]}>
          <mesh castShadow>
            <extrudeGeometry args={[frame, { depth: 0.035, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 10 }]} />
            <meshStandardMaterial map={print} transparent opacity={0.95} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <shapeGeometry args={[lens, 10]} />
            <meshStandardMaterial color="#3a2a1c" transparent opacity={0.3} roughness={0.05} depthWrite={false} />
          </mesh>
          <mesh position={[0.235 * outer, 0.07, -0.18]}>
            <boxGeometry args={[0.035, 0.055, 0.42]} />
            <meshStandardMaterial map={armPrint} roughness={0.2} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.055, 0.018]}>
        <boxGeometry args={[0.08, 0.04, 0.035]} />
        <meshStandardMaterial map={armPrint} roughness={0.2} />
      </mesh>
    </group>
  );
}

function BobFace({ hair, skin }: { hair: string; skin: string }) {
  return (
    <>
      <Block size={[0.92, 0.66, 0.34]} r={0.12} position={[0, 0.38, -0.27]} color={hair} />
      {[-0.41, 0.41].map((x) => <Block key={x} size={[0.13, 0.66, 0.6]} r={0.06} position={[x, 0.38, 0.03]} color={hair} />)}
      <Block size={[0.78, 0.16, 0.1]} r={0.045} position={[0, 0.57, 0.34]} color={hair} />
      {[-0.17, 0.17].map((x) => <Block key={x} size={[0.12, 0.025, 0.03]} r={0.01} position={[x, 0.44, 0.355]} color="#1d1512" />)}
      <Block size={[0.09, 0.08, 0.06]} r={0.03} position={[0, 0.265, 0.36]} color={skin} />
      <mesh position={[0.045, 0.238, 0.392]}>
        <torusGeometry args={[0.042, 0.014, 8, 18]} />
        <meshStandardMaterial color="#dfe5ea" metalness={0.3} roughness={0.2} />
      </mesh>
      <Block size={[0.16, 0.04, 0.03]} r={0.015} position={[0, 0.145, 0.35]} color="#b8455a" />
    </>
  );
}

function HeroFace({ hair, skin }: { hair: string; skin: string }) {
  return (
    <>
      {/* bun */}
      <mesh castShadow position={[0, 0.95, -0.14]}>
        <sphereGeometry args={[0.2, 20, 16]} />
        <meshStandardMaterial color={hair} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.82, -0.12]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.13, 0.03, 8, 20]} />
        <meshStandardMaterial color="#14100e" />
      </mesh>
      {/* short beard: jaw and sides, joined to the moustache around the mouth */}
      <Block size={[0.74, 0.15, 0.2]} r={0.07} position={[0, 0.065, 0.27]} color={hair} />
      {[-0.385, 0.385].map((x) => (
        <Block key={x} size={[0.06, 0.4, 0.3]} r={0.03} position={[x, 0.27, 0.14]} color={hair} />
      ))}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Block size={[0.23, 0.05, 0.04]} r={0.02} position={[s * 0.1, 0.212, 0.35]} rotation-z={s * -0.22} color={hair} />
          <Block size={[0.05, 0.14, 0.04]} r={0.02} position={[s * 0.21, 0.145, 0.345]} color={hair} />
        </group>
      ))}
      <Block size={[0.17, 0.03, 0.03]} r={0.012} position={[0, 0.16, 0.35]} color="#b4604f" />
      <Block size={[0.09, 0.08, 0.06]} r={0.03} position={[0, 0.275, 0.36]} color={skin} />
      <Glasses />
    </>
  );
}
