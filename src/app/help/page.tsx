import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Faq } from '@/components/Faq';
import { HelpContact } from '@/components/HelpContact';

export const metadata: Metadata = {
  title: 'Help — Soothely',
  description: 'Questions, gently answered — plus 24/7 crisis helplines and how to reach Soothely.',
};

type SectionComponent = ComponentType<{ headingAs?: 'h1' | 'h2' }>;

// Ordered sections for /help. Add the next section component below; the first renders h1, the rest h2.
const SECTIONS: SectionComponent[] = [
  Faq,
  HelpContact,
];

export default function HelpPage() {
  return (
    <PageTransition>
      {SECTIONS.map((Section, i) => (
        <Section key={i} headingAs={i === 0 ? 'h1' : 'h2'} />
      ))}
    </PageTransition>
  );
}
