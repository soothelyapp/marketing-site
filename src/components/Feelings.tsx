'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Display } from './Display';
import { FEELINGS, type FeelingKey } from '@/content/home';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const KEYS = Object.keys(FEELINGS) as FeelingKey[];
const WAVE = 'M0 60 C160 20 320 20 480 52 C640 84 800 86 960 56 C1120 26 1280 24 1440 50 V160 H0Z';

/*
  Check in. With motion on, the section pins and scrolling walks through the five feelings:
  the sea at the bottom takes each feeling's colour, Sooth's reply slides to the next one and
  the matching chip lights up. Tapping a chip scrolls to that feeling. With reduced motion it is
  a plain picker: tap a chip, the reply swaps.
*/
export function Feelings() {
  const [key, setKey] = useState<FeelingKey>('anxious');
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = root.current!;
      const cards = gsap.utils.toArray<HTMLElement>('.feel-card', el);
      const n = cards.length;
      gsap.set(cards, { autoAlpha: 0, y: 70 });
      gsap.set(cards[0], { autoAlpha: 1, y: 0 });
      gsap.set(el, { '--feel': FEELINGS[KEYS[0]].sea });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${(n - 1) * 70}%`,
          pin: '.feel-pin',
          scrub: 0.6,
          anticipatePin: 1,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.12, ease: 'power2.inOut' },
          onUpdate: (st) => setKey(KEYS[Math.round(st.progress * (n - 1))]),
        },
      });
      trigger.current = tl.scrollTrigger ?? null;
      for (let i = 1; i < n; i++) {
        const at = i - 1;
        tl.to(cards[i - 1], { autoAlpha: 0, y: -60, scale: 0.96 }, at)
          .fromTo(cards[i], { autoAlpha: 0, y: 70, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1 }, at + 0.15)
          .to(el, { '--feel': FEELINGS[KEYS[i]].sea }, at)
          .to('.feel-wave', { yPercent: i % 2 ? -8 : 0, xPercent: -i * 3 }, at);
      }
      return () => { trigger.current = null; };
    });
  }, { scope: root });

  function pick(next: FeelingKey) {
    const st = trigger.current;
    if (!st) { setKey(next); return; }
    const i = KEYS.indexOf(next);
    const y = st.start + ((st.end - st.start) * i) / (KEYS.length - 1);
    window.dispatchEvent(new CustomEvent('soothely:scrollto', { detail: y }));
  }

  return (
    <section ref={root} className="feel" aria-labelledby="feel-h" data-roam="sit" data-roam-anchor=".feel-cards" data-roam-at="0.9,0,0,5" data-roam-say="Tap how you feel. I’m listening.">
      <div className="feel-pin">
        <svg className="feel-wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
        <div className="wrap feel-grid">
          <div>
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <div className="eyebrow">Check in</div>
              <Display id="feel-h" className="display h2" parts={['How are you feeling ', ['right now'], '?']} />
            </div>
            <div className="chips" role="group" aria-label="Pick a feeling">
              {KEYS.map((k) => (
                <button key={k} className="chip" type="button" aria-pressed={k === key} onClick={() => pick(k)}>
                  <i style={{ background: FEELINGS[k].sea }} />{FEELINGS[k].label}
                </button>
              ))}
            </div>
            <p className="feel-note">Sooth is a guide, not a therapist. If you’re in crisis, use Get Support in the app.</p>
          </div>
          <div className="feel-cards" aria-live="polite">
            {KEYS.map((k) => {
              const f = FEELINGS[k];
              return (
                <div key={k} className={`reply feel-card${k === key ? ' on' : ''}`} aria-hidden={k !== key}>
                  <div className="reply-who">
                    {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
                    <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
                    <div>Sooth<span>replies to “{f.label.toLowerCase()}”</span></div>
                  </div>
                  <p className="reply-text">{f.say}</p>
                  <div className="reply-try"><div><b>{f.try}</b><small>{f.time}</small></div><a className="btn" href="#join" tabIndex={k === key ? 0 : -1}>Try this</a></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
