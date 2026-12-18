import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { LegalPage } from '@/components/LegalPage';
import { TERMS_DOC } from '@/content/legal';
import { getSiteContent } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of use — Soothely',
  description: 'Plain rules for using Soothely, a wellbeing app for people aged 18 and over.',
};

export default async function TermsPage() {
  const { settings } = await getSiteContent();
  return (
    <PageTransition>
      <LegalPage doc={TERMS_DOC} contactEmail={settings.contactEmail.trim()} />
    </PageTransition>
  );
}
