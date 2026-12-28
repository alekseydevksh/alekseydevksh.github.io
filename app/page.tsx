import type { Metadata } from 'next';
import { City } from '@/ui/City';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Page() {
  return <City />;
}
