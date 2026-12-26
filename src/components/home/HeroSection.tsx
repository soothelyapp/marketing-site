import Link from 'next/link';
import { Display } from '@/components/Display';
import { StoreBadges } from '@/components/StoreBadges';
import { HeroWave } from './HeroWave';

export function HeroSection() {
  return (
    <section className="hero sm-hero">
      <div className="sm-hero-stars" aria-hidden="true" />
      <div className="wrap sm-hero-inner">
        <div className="sm-hero-main">
          <Display as="h1" className="display sm-hero-h1" parts={['Guided audio for life’s difficult moments.']} />
          <p className="lede">
            Feeling anxious, sad, angry, overwhelmed or lonely? Tell Soothely how you feel and a calm voice will guide you through it, one step at a time.
          </p>
          <div className="hero-cta sm-hero-cta">
            <Link className="sm-btn" href="/#join" scroll={false} data-magnet>
              Join the Waitlist
            </Link>
            <a className="sm-link" href="#how-it-works">
              See How It Works
            </a>
          </div>
          <StoreBadges />
        </div>
      </div>
      <HeroWave />
    </section>
  );
}
