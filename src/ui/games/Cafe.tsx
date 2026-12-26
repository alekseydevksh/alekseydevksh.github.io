'use client';
import { useState } from 'react';
import { industries } from '@/content/places';

export function Cafe() {
  const [order, setOrder] = useState<(typeof industries)[number] | null>(null);
  return (
    <div className="bench cafe">
      <div className="served">
        <svg viewBox="0 0 100 100" aria-hidden key={order?.name}>
          <circle cx="50" cy="50" r="47" fill="#fff" stroke="#22272f" strokeWidth="3" />
          <path d="M82 42H88A8 8 0 0 1 88 58H82Z" fill="#c9577e" stroke="#22272f" strokeWidth="3" />
          <circle cx="50" cy="50" r="36" fill="#c9577e" stroke="#22272f" strokeWidth="3" />
          <circle cx="50" cy="50" r="29" fill="#8a5232" />
          {order && <path className="art" d={order.icon} transform="translate(32 32) scale(1.5)" fill="#fff0d8" fillRule="evenodd" />}
        </svg>
        <p aria-live="polite">
          {order ? <><strong>{order.name}</strong><br />{order.text}<br /><small>{order.where}</small></> : 'Your cup is ready. What will it be?'}
        </p>
      </div>
      <div className="stamps" role="group" aria-label="Menu">
        {industries.map((i) => (
          <button key={i.name} aria-pressed={order === i} onClick={() => setOrder(i)}>{i.name}</button>
        ))}
      </div>
    </div>
  );
}
