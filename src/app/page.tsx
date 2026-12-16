import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/site';
import { PageTransition } from '@/components/PageTransition';
import { Hero } from '@/components/Hero';
import { Marquee, Day } from '@/components/Sections';
import { Feelings } from '@/components/Feelings';
import { WhyJoin } from '@/components/WhyJoin';
import { Join } from '@/components/Join';

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  return {
    title: site.seo.title,
    description: site.seo.description,
  };
}

export default function Home() {
  return (
    <PageTransition>
      {/* Ordered page sections: add new sections here (Hero owns h1; sections below use h2). */}
      <Hero />
      <Marquee />
      <Feelings headingAs="h2" />
      <Day headingAs="h2" />
      <WhyJoin headingAs="h2" />
      <Join headingAs="h2" />
    </PageTransition>
  );
}
