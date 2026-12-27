'use client';
import { useState } from 'react';

const windows = [
  { label: '2016', prize: '1st place', text: 'Best Online Store of Belarus', cup: '#e8b12a' },
  { label: '2017', prize: '3rd place', text: 'Best Online Store of Belarus', cup: '#b87333' },
];

export function Shops() {
  const [open, setOpen] = useState<boolean[]>([false, false]);
  return (
    <div className="windows">
      {windows.map((w, i) => (
        <button key={w.label} className={open[i] ? 'window open' : 'window'} aria-expanded={open[i]} onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}>
          <span className="show" aria-hidden={!open[i]}>
            <svg viewBox="0 0 60 60" aria-hidden>
              <g fill={w.cup}><path d="M16 8H44C44 26 40 34 32 36V44H40V50H20V44H28V36C20 34 16 26 16 8Z" /><path d="M16 13H8C8 24 12 28 18 28M44 13H52C52 24 48 28 42 28" fill="none" stroke={w.cup} strokeWidth="4" /></g>
            </svg>
            <b>{w.prize}</b>{w.text}
          </span>
          <i className="curtain left" aria-hidden /><i className="curtain right" aria-hidden />
          <strong>{w.label}</strong>
        </button>
      ))}
    </div>
  );
}
