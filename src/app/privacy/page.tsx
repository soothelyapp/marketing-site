import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { LegalPage } from '@/components/LegalPage';
import { PRIVACY_DOC } from '@/content/legal';
import { getSiteContent } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy — Soothely',
  description: 'How Soothely handles your data, what we collect, optional privacy choices, and how to download or delete everything.',
};

export default async function PrivacyPage() {
  const { settings } = await getSiteContent();
  return (
    <PageTransition>
      <LegalPage doc={PRIVACY_DOC} contactEmail={settings.contactEmail.trim()} />
    </PageTransition>
  );
}
