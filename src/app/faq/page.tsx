import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = {
  title: 'FAQ — Soothely',
  description: 'Questions, gently answered. Soothely helps with everyday stress, worry and hard moments, with guest mode and help always two taps away.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /faq. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Faq,
];

export default function FaqPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
