'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { track } from './track';

/** What a click on a link means. The buttons of the start screen call `track` themselves. */
const clicks: [selector: string, event: string][] = [
  ['a[href$=".pdf"]', 'cv-download'],
  ['a[href^="mailto:"]', 'email-click'],
  ['a[href*="linkedin.com/in/"]', 'linkedin-click'],
  ['a[href*="github.com/"]', 'github-click'],
];

/**
 * Visit counter: GoatCounter, without cookies. It does not count on localhost.
 * The numbers are at https://alekseydevksh.goatcounter.com.
 */
export function Stats() {
  const path = usePathname();
  const loaded = useRef(path);

  // The script counts the first page itself. Moving between pages does not reload, so count those here.
  useEffect(() => {
    if (path === loaded.current) return;
    loaded.current = '';
    window.goatcounter?.count?.({ path });
  }, [path]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a');
      const found = link && clicks.find(([selector]) => link.matches(selector));
      if (found) track(found[1]);
    };
    // Capture, so a card that stops the click from bubbling does not hide it.
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  return <script async src="https://gc.zgo.at/count.js" data-goatcounter="https://alekseydevksh.goatcounter.com/count" />;
}
