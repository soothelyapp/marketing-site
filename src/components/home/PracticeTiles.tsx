'use client';

import { useState } from 'react';
import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';

// Real lines from the app (soothely/src/content.js, AFFIRMATIONS).
const MANTRAS = [
  'I am allowed to take this day one moment at a time.',
  'I am capable of handling what today brings.',
  'I deserve the same kindness I give to others.',
  'My feelings are valid, and they will pass.',
];

export function PracticeTiles() {
  const [line, setLine] = useState(0);
  const [lamp, setLamp] = useState(true);

  return (
    <section className="sm-sec pt" id="practices" aria-labelledby="practices-h">
      <div className="wrap">
        <SectionMeta label="Everyday practices" />
        <Display as="h2" id="practices-h" className="display sm-h2 sm-h2--wide" parts={['A little time for yourself, even on the good days.']} />

        <div className="pt-grid">
          <article className="pt-tile pt-tile--morning" data-pop>
            <div className="pt-art pt-morning">
              <span className="pt-sun" aria-hidden="true" />
              <svg className="pt-hills" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 62C70 20 140 30 210 58s130 26 190-8v70H0z" fill="#F2B48F" />
                <path d="M0 92c80-30 150-18 220 0s120 12 180-12v40H0z" fill="#E39B74" />
              </svg>
              <p className="pt-mantra" key={line} aria-live="polite">“{MANTRAS[line]}”</p>
              <button type="button" className="pt-btn" onClick={() => setLine((n) => (n + 1) % MANTRAS.length)}>
                Show another
              </button>
            </div>
            <h3>Morning Mantra</h3>
            <p>Begin your morning with a few encouraging words and choose an intention for the day.</p>
          </article>

          <article className="pt-tile pt-tile--breathe" data-pop>
            <div className="pt-art pt-breathe" aria-hidden="true">
              <div className="pt-box">
                {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
                <img className="pt-dot pt-dot--soothe" src="/brand/sooth-swim.svg" alt="" width={1384} height={823} loading="lazy" />
                <span className="pt-side pt-side--t">Breathe in</span>
                <span className="pt-side pt-side--r">Hold</span>
                <span className="pt-side pt-side--b">Breathe out</span>
                <span className="pt-side pt-side--l">Hold</span>
                <span className="pt-four">4</span>
              </div>
            </div>
            <h3>Breathe</h3>
            <p>Take a break between tasks and follow a gentle breathing rhythm.</p>
          </article>

          <article className="pt-tile pt-tile--evening" data-pop>
            <div className={`pt-art pt-evening${lamp ? ' is-lit' : ''}`}>
              <svg className="pt-moon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 14.3A8.2 8.2 0 1 1 9.7 3.8a6.5 6.5 0 0 0 10.5 10.5Z" fill="#F7F1E5" />
              </svg>
              <svg className="pt-lamp" viewBox="0 0 80 150" aria-hidden="true">
                <circle className="pt-glow" cx="40" cy="38" r="38" />
                <path className="pt-shade" d="M24 18h32l12 36H12z" />
                <path d="M40 54v84M24 140h32" stroke="#F7F1E5" strokeWidth="4" strokeLinecap="round" />
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
              <img src="/brand/sooth-sleep.svg" alt="Soothe asleep" width={1384} height={823} loading="lazy" />
              <button type="button" className="pt-btn" onClick={() => setLamp((v) => !v)}>
                {lamp ? 'Dim the light' : 'Light the lamp'}
              </button>
            </div>
            <h3>Evening Wind Down</h3>
            <p>Reflect on your day and ease into a quieter evening.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
