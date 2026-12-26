'use client';
import { useState } from 'react';
import { columns, tickets as names } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function HelpDesk() {
  const { tickets, moveTicket } = useCity();
  const [over, setOver] = useState<number | null>(null);
  const left = tickets.filter((c) => c < 2).length;
  return (
    <div className="bench">
      <div className="board">
        {columns.map((column, c) => (
          <div
            key={column}
            className={over === c ? 'column over' : 'column'}
            onDragOver={(e) => { e.preventDefault(); setOver(c); }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(null);
              const ticket = Number(e.dataTransfer.getData('text/plain'));
              if (tickets[ticket] !== c) moveTicket(ticket, c);
            }}
          >
            <strong>{column}</strong>
            {names.map((name, i) => tickets[i] === c && (
              <button
                key={name}
                draggable
                aria-label={`${name}, ${column}. Move to ${columns[(c + 1) % 3]}`}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', String(i))}
                onClick={() => moveTicket(i, (c + 1) % 3)}
              >
                {name}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p aria-live="polite">{left ? `${left} ${left === 1 ? 'person is' : 'people are'} waiting. The board on the roof follows yours.` : 'All done, and everybody got a notification.'}</p>
    </div>
  );
}
