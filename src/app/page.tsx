import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/site';
import { PageTransition } from '@/components/PageTransition';
import { HeroSection } from '@/components/home/HeroSection';
import { MeetSoothe } from '@/components/home/MeetSoothe';
import { SootheMe } from '@/components/home/SootheMe';
import { FeelingPicker } from '@/components/home/FeelingPicker';
import { PracticeTiles } from '@/components/home/PracticeTiles';
import { WhySoothely } from '@/components/home/WhySoothely';
import { LampLight } from '@/components/home/LampLight';
import { PrivacyNote } from '@/components/home/PrivacyNote';
import { Join } from '@/components/Join';
import { Faq } from '@/components/Faq';

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  return {
    title: site.seo.title,
    description: site.seo.description,
    alternates: { canonical: '/' },
  };
}

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <FeelingPicker />
      <PracticeTiles />
      <MeetSoothe />
      <SootheMe />
      <WhySoothely />
      <LampLight />
      <Faq headingAs="h2" />
      <PrivacyNote />
      <Join headingAs="h2" />
    </PageTransition>
  );
}
