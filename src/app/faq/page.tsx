import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageTransition } from '@/components/PageTransition';
import { Faq } from '@/components/Faq';
import { HelpContact } from '@/components/HelpContact';
import { ALL_FAQ } from '@/content/faq';

export const metadata: Metadata = pageMeta('/faq', 'Soothely FAQ | How It Works, Safety and Crisis Helplines', 'Answers about Soothely: what it is, Soothe Me audio, panic-support guidance, who it is for, launch status, plus India crisis helplines (Tele-MANAS 14416, 112).');

export default function FaqPage() {
  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: ALL_FAQ.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />
      <Faq items={ALL_FAQ} headingAs="h1" pageTop showLabel={false} />
      <HelpContact headingAs="h2" />
    </PageTransition>
  );
}
