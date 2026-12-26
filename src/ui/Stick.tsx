'use client';
import { useEffect, useRef, type PointerEvent } from 'react';
import { live } from '@/game/store';

const REACH = 42;

export function Stick() {
  const knob = useRef<HTMLSpanElement>(null);
  const reset = () => {
    live.stick = { x: 0, z: 0 };
    if (knob.current) knob.current.style.transform = '';
  };
  useEffect(() => reset, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    let x = e.clientX - box.left - box.width / 2;
    let y = e.clientY - box.top - box.height / 2;
    const k = Math.min(1, REACH / (Math.hypot(x, y) || 1));
    x *= k;
    y *= k;
    knob.current!.style.transform = `translate(${x}px, ${y}px)`;
    live.stick = { x: x / REACH, z: y / REACH };
  };

  return (
    <div
      className="stick"
      aria-hidden
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={move}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <span ref={knob} />
    </div>
  );
}
