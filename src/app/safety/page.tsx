import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Promises } from '@/components/Sections';

export const metadata: Metadata = {
  title: 'Safety — Soothely',
  description: 'No sign-up needed, a guide not a therapist, help in two taps with Tele-MANAS 14416, and your data stays yours.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /safety. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Promises,
];

export default function SafetyPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
