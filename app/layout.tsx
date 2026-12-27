import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';
import { person } from '@/content/places';
import { Stats } from '@/ui/Stats';

export const metadata: Metadata = {
  title: `${person.name}, ${person.role}`,
  description: person.summary,
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Stats />
      </body>
    </html>
  );
}
