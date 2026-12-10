'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Display } from './Display';
import { FEELINGS, type FeelingKey } from '@/content/home';

const KEYS = Object.keys(FEELINGS) as FeelingKey[];

// Pick a feeling: Sooth's reply swaps out and back in (works without motion too).
export function Feelings() {
  const [key, setKey] = useState<FeelingKey>('anxious');
  const reply = useRef<HTMLDivElement>(null);
  const f = FEELINGS[key];

  function pick(next: FeelingKey) {
    if (next === key) return;
    const el = reply.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || still) { setKey(next); return; }
    const parts = el.children;
    gsap.timeline()
      .to(parts, { y: -12, opacity: 0, duration: 0.28, stagger: 0.03, ease: 'power2.in' })
      .add(() => setKey(next))
      .fromTo(parts, { y: 16 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '+=0.02');
  }

  return (
    <section className="sec feel" aria-labelledby="feel-h" data-roam="sit" data-roam-anchor=".reply" data-roam-at="0.84,0,0,5" data-roam-say="Tap how you feel. I’m listening.">
      <div className="wrap feel-grid">
        <div>
          <div className="sec-head" style={{ marginBottom: 28 }}>
            <div className="eyebrow">Check in</div>
            <Display id="feel-h" className="display h2" parts={['How are you feeling ', ['right now'], '?']} />
          </div>
          <div className="chips" role="group" aria-label="Pick a feeling" data-stagger>
            {KEYS.map((k) => (
              <button key={k} className="chip" type="button" aria-pressed={k === key} onClick={() => pick(k)}>{FEELINGS[k].label}</button>
            ))}
          </div>
          <p className="feel-note">Sooth is a guide, not a therapist. If you’re in crisis, use Get Support in the app.</p>
        </div>
        <div className="reply" data-reveal aria-live="polite" ref={reply}>
          <div className="reply-who">
            {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
            <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
            <div>Sooth<span>replies</span></div>
          </div>
          <p className="reply-text">{f.say}</p>
          <div className="reply-try"><div><b>{f.try}</b><small>{f.time}</small></div><a className="btn" href="#join">Try this</a></div>
        </div>
      </div>
    </section>
  );
}
