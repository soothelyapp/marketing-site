import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Day } from '@/components/Day';

export const metadata: Metadata = {
  title: 'Your day — Soothely',
  description: 'There for the whole day, and the long night. Morning Glow, a Tiny Reset, Mindful Walk, Evening Unwind and Get Support.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /your-day. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Day,
];

export default function YourDayPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
