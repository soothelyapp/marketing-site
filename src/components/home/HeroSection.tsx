import Link from 'next/link';
import { Display } from '@/components/Display';
import { Sea } from '@/components/Sea';
import { StoreBadges } from '@/components/StoreBadges';

const CLOUD = 'M22 50h76a19 19 0 0 0 1-38 27 27 0 0 0-50-6 21 21 0 0 0-27 44z';

// What people get, in plain words. Keep in step with the "How it works" and "Everyday practices" sections.
const OFFER = [
  { name: 'Soothe Me', text: 'Choose how you feel and follow a 10–15 minute guided audio exercise.' },
  { name: 'Breathe', text: 'A short breathing exercise for when you only have a moment.' },
  { name: 'Morning Mantra', text: 'A few encouraging words and an intention for the day.' },
  { name: 'Evening Wind Down', text: 'Reflect on your day and ease into a quieter evening.' },
] as const;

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
        <Cloud style={{ left: '46%', top: '13%', width: 'clamp(110px, 14vw, 190px)' }} depth={0.35} />
        <Cloud style={{ right: '6%', top: '22%', width: 'clamp(88px, 10vw, 150px)' }} depth={0.55} />
      </div>
      <div className="sm-hero-sea" aria-hidden="true">
        <Sea config={{ base: 140, amp: 18, f: 2, speed: 0.8 }} />
      </div>
      <div className="sm-hero-scrim" aria-hidden="true" />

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

        <div className="sm-hero-offer">
          <h2 className="sm-hero-offer-h">What you get</h2>
          <ul>
            {OFFER.map((o) => (
              <li key={o.name}>
                <h3>{o.name}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
