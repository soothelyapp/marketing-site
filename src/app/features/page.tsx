import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Features } from '@/components/Sections';

export const metadata: Metadata = {
  title: 'Inside the app — Soothely',
  description: 'Small tools for hard moments: Comfort Me, Morning Glow, Evening Unwind, Tiny Resets, Mindful Walk and Get Support.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /features. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Features,
];

export default function FeaturesPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
