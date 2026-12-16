import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Features } from '@/components/Sections';
import { Day } from '@/components/Day';

export const metadata: Metadata = {
  title: 'How it works — Soothely',
  description: 'Small tools for hard moments, through the whole day and the long night.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /how-it-works. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Features,
  Day,
];

export default function HowItWorksPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
