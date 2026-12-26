'use client';
import { useState } from 'react';
import { FIRST_HEADLINE } from '@/game/puzzles';
import { useCity } from '@/game/store';

export function Pension() {
  const { headline, set } = useCity();
  const [draft, setDraft] = useState('');
  const shown = headline ?? FIRST_HEADLINE;
  return (
    <div className="bench">
      <form className="publish" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) set({ headline: draft.trim() }); }}>
        <label htmlFor="headline">Admin panel: page title</label>
        <input id="headline" value={draft} maxLength={32} placeholder={shown} autoComplete="off" onChange={(e) => setDraft(e.target.value)} />
        <div className="row"><button className="sign" disabled={!draft.trim()}>Publish</button></div>
      </form>
      <div className="screens" aria-live="polite">
        <div className="web"><span>{shown}</span></div>
        <div className="phone" aria-hidden><span>{shown}</span></div>
      </div>
    </div>
  );
}
