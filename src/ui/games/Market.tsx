'use client';
import { useCity } from '@/game/store';

const remotes = [
  { name: 'header', text: 'Logo, search, cart badge' },
  { name: 'catalog', text: 'Products and filters' },
  { name: 'cart', text: 'Basket and checkout' },
];

export function Market() {
  const { broken, toggleStall } = useCity();
  const down = broken.filter(Boolean).length;
  return (
    <div className="bench">
      <div className="shell">
        <strong>shell</strong>
        {remotes.map((r, i) => (
          <div key={r.name} className={broken[i] ? `remote ${r.name} down` : `remote ${r.name}`}>
            <span><b>{r.name}</b><br />{broken[i] ? 'This part is not available.' : r.text}</span>
            <button className={broken[i] ? 'sign small' : 'sign quiet small'} onClick={() => toggleStall(i)} aria-label={`${broken[i] ? 'Retry' : 'Break'} ${r.name}`}>
              {broken[i] ? 'Retry' : 'Break'}
            </button>
          </div>
        ))}
      </div>
      <p aria-live="polite">
        {down === 0 ? 'All stalls are open.' : down === 3 ? 'Every stall is down, and the market still stands.' : `${down} down, ${3 - down} still selling. Nobody had to close the market.`}
      </p>
    </div>
  );
}
