import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { Faq } from '@/components/Faq';
import { HelpContact } from '@/components/HelpContact';

export const metadata: Metadata = {
  title: 'FAQ — Soothely',
  description: 'Everything you need to know about Soothely, plus 24/7 crisis helplines and how to reach us.',
};

export default function FaqPage() {
  return (
    <PageTransition>
      <Faq headingAs="h1" indexLabel={undefined} pageTop />
      <HelpContact headingAs="h2" />
    </PageTransition>
  );
}
