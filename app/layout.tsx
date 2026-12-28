import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';
import { SITE_URL, links, person } from '@/content/places';
import { Stats } from '@/ui/Stats';

const title = `${person.name}, ${person.role}`;
const description = `${person.role} in Warsaw. ${person.summary}`;

/** The preview picture is `opengraph-image.jpg` next to this file. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: person.name, url: SITE_URL }],
  openGraph: { type: 'website', siteName: person.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

/** Tells search engines who the site is about. */
const about = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  url: SITE_URL,
  address: { '@type': 'PostalAddress', addressLocality: 'Warsaw', addressCountry: 'PL' },
  knowsAbout: ['React', 'TypeScript', 'Next.js', 'Node.js', 'React Native', 'Design systems', 'Frontend architecture'],
  sameAs: links.filter((l) => l.href.startsWith('https')).map((l) => l.href),
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Stats />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      </body>
    </html>
  );
}
