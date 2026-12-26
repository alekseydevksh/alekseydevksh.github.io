'use client';
import { useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import type { ThreeElements } from '@react-three/fiber';
import { Euler, Matrix4, Quaternion, Vector3, type InstancedMesh } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

type Size = [number, number, number];

/** A soft-edged box: the basic brick of the whole city. */
export function Block({
  size, r = 0.06, color, children, ...props
}: { size: Size; r?: number; color?: string; children?: ReactNode } & Omit<ThreeElements['mesh'], 'children'>) {
  const [w, h, d] = size;
  const geometry = useMemo(
    () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)),
    [w, h, d, r],
  );
  return (
    <mesh castShadow receiveShadow geometry={geometry} {...props}>
      {children ?? <meshStandardMaterial color={color} roughness={0.85} />}
    </mesh>
  );
}

export interface Item { at: Size; scale?: Size | number; turn?: number }

/** Many copies of one shape in a single draw call. Children: one geometry and one material. */
export function Copies({ items, children, shadow = true }: { items: Item[]; children: ReactNode; shadow?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const matrix = new Matrix4();
    items.forEach(({ at, scale = 1, turn = 0 }, i) => {
      const s = typeof scale === 'number' ? new Vector3(scale, scale, scale) : new Vector3(...scale);
      matrix.compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(0, turn, 0)), s);
      mesh.setMatrixAt(i, matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} castShadow={shadow} receiveShadow>
      {children}
    </instancedMesh>
  );
}
