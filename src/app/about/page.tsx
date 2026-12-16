import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { About } from '@/components/About';

export const metadata: Metadata = {
  title: 'About — Soothely',
  description: 'Soothely is a calm place to go when the water gets rough: pick how you feel, and a gentle voice walks you through about ten minutes of steps.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /about. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  About,
];

export default function AboutPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
