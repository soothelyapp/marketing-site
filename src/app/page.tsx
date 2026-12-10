import { getSiteContent } from '@/lib/site';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Marquee, Breathe, Features, Day, Promises } from '@/components/Sections';
import { Feelings } from '@/components/Feelings';
import { Faq } from '@/components/Faq';
import { Join } from '@/components/Join';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';

export default async function Home() {
  const site = await getSiteContent();
  return (
    <>
      <Header siteName={site.settings.siteName} />
      <main id="top">
        <Hero />
        <Marquee />
        <Breathe />
        <Feelings />
        <Features />
        <Day />
        <Promises />
        <Faq />
        <Join />
      </main>
      <Footer site={site} />
      <Motion />
    </>
  );
}
