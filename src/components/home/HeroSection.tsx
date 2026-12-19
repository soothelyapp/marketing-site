import Link from 'next/link';
import { AppShot } from '@/components/AppShot';
import { Display } from '@/components/Display';
import { Sea } from '@/components/Sea';

const CLOUD = 'M22 50h76a19 19 0 0 0 1-38 27 27 0 0 0-50-6 21 21 0 0 0-27 44z';

function Cloud({ style, depth }: { style: React.CSSProperties; depth: number }) {
  return (
    <svg className="cloud" data-depth={depth} style={style} viewBox="0 0 120 52" aria-hidden="true">
      <path fill="var(--card)" d={CLOUD} />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="hero sm-hero" data-roam="hide">
      <div className="sm-hero-stars" aria-hidden="true" />
      <div className="sm-hero-clouds" aria-hidden="true">
        <Cloud style={{ left: '4%', top: '16%', width: 'clamp(110px, 14vw, 190px)' }} depth={0.35} />
        <Cloud style={{ right: '6%', top: '22%', width: 'clamp(88px, 10vw, 150px)' }} depth={0.55} />
      </div>
      <div className="sm-hero-sea" aria-hidden="true">
        <Sea config={{ base: 140, amp: 18, f: 2, speed: 0.8 }} ride />
      </div>
      <div className="sm-hero-scrim" aria-hidden="true" />

      <div className="wrap sm-hero-inner">
        <div className="sm-hero-headline">
          <h1 className="display sm-hero-h1" aria-label="Pause. Breathe. Restore.">
            <Display as="span" parts={['Pause.']} className="sm-hero-line" />
            <Display as="span" parts={['Breathe.']} className="sm-hero-line" />
            <Display as="span" parts={[['Restore.']]} className="sm-hero-line" />
          </h1>
        </div>

        <div className="sm-hero-phone hero-art">
          <div className="phone sm-phone">
            <div className="screen">
              <AppShot base="/app/home" alt="Soothely app home screen" eager />
            </div>
          </div>
        </div>

        <div className="sm-hero-right">
          <p className="sm-hero-strong">Your companion for life&apos;s difficult moments.</p>
          <p className="lede">
            When life feels overwhelming, I&apos;m here to help you find a little calm. Soothely offers guided experiences to help you navigate difficult emotions, find moments of calm and build healthier everyday habits.
          </p>
          <div className="hero-cta sm-hero-cta">
            <Link className="sm-btn" href="/#join" scroll={false} data-magnet>
              Join the Waitlist
            </Link>
            <a className="sm-link" href="#helps">
              Discover Soothely
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
