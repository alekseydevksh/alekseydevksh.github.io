/** Lifting poses as keyframes. Heights are in metres from the floor, lean and drop in radians and metres. */
export type Exercise = 'snatch' | 'deadlift' | 'swing';

export interface Pose {
  /** Where the hands hold the bar or the bell. */
  y: number;
  z: number;
  /** Half the distance between the hands. */
  grip: number;
  lean: number;
  drop: number;
}
type Frame = [time: number, y: number, z: number, lean: number, drop: number];

export const exercises: Record<Exercise, { label: string; grip: number; ms: number; frames: Frame[] }> = {
  snatch: {
    label: 'Snatch',
    grip: 0.72,
    ms: 2300,
    frames: [
      [0, 0.44, 0.5, 0.55, 0.16],
      [0.18, 0.72, 0.46, 0.35, 0.05],
      [0.28, 1.35, 0.48, -0.05, 0],
      [0.38, 1.95, 0.3, 0, 0.2],
      [0.55, 2.24, 0.16, 0, 0],
      [0.8, 2.24, 0.16, 0, 0],
      [0.9, 1.1, 0.5, 0.1, 0.02],
      [1, 0.44, 0.5, 0.55, 0.16],
    ],
  },
  deadlift: {
    label: 'Deadlift',
    grip: 0.5,
    ms: 2000,
    frames: [
      [0, 0.44, 0.48, 0.6, 0.16],
      [0.4, 0.66, 0.36, -0.04, 0],
      [0.7, 0.66, 0.36, -0.04, 0],
      [1, 0.44, 0.48, 0.6, 0.16],
    ],
  },
  swing: {
    label: 'Kettlebell swing',
    grip: 0.09,
    ms: 1500,
    frames: [
      [0, 0.52, 0.42, 0.45, 0.1],
      [0.22, 0.5, 0.2, 0.7, 0.12],
      [0.5, 1.3, 0.85, -0.08, 0],
      [0.6, 1.32, 0.85, -0.08, 0],
      [0.85, 0.5, 0.2, 0.7, 0.12],
      [1, 0.52, 0.42, 0.45, 0.1],
    ],
  },
};

/** A missed rep only gets this far before the bar comes back down. */
const MISS_AT = 0.2;

export function poseAt(exercise: Exercise, progress: number, good = true): Pose {
  const { frames, grip } = exercises[exercise];
  const p = Math.min(Math.max(progress, 0), 1);
  const t = good ? p : MISS_AT * Math.sin(p * Math.PI);
  const next = Math.max(1, frames.findIndex((f) => f[0] >= t));
  const a = frames[next - 1];
  const b = frames[next];
  const raw = (t - a[0]) / (b[0] - a[0]);
  const k = raw * raw * (3 - 2 * raw);
  const mix = (i: 1 | 2 | 3 | 4) => a[i] * (1 - k) + b[i] * k;
  return { y: mix(1), z: mix(2), grip, lean: mix(3), drop: mix(4) };
}
