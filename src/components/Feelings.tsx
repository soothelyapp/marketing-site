'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Display } from './Display';
import { FEELINGS, type FeelingKey } from '@/content/home';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const KEYS = Object.keys(FEELINGS) as FeelingKey[];

/*
  Check in. With motion on, the section pins and scrolling walks through the five feelings:
  the whole background takes a tint of each feeling's sea colour, Sooth's reply swaps smoothly
  and the matching feeling lights up in the list. Tapping a feeling scrolls to its position.
  With reduced motion it is a plain picker: tap a feeling, the reply and background swap at once.
*/
export function Feelings({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const [key, setKey] = useState<FeelingKey>('anxious');
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = root.current;
      if (!el) return;
      const cards = gsap.utils.toArray<HTMLElement>('.feel-card', el);
      const shots = gsap.utils.toArray<HTMLElement>('.feel-phone .app-shot', el);
      const n = cards.length;
      if (n < 2) return;

      gsap.set(cards, { autoAlpha: 0, y: 16 });
      gsap.set(cards[0], { autoAlpha: 1, y: 0 });
      if (shots.length === n) {
        gsap.set(shots, { autoAlpha: 0, scale: 1.02 });
        gsap.set(shots[0], { autoAlpha: 1, scale: 1 });
      }
      gsap.set(el, { '--feel': FEELINGS[KEYS[0]].sea });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${(n - 1) * 70}%`,
          pin: '.feel-pin',
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.12, ease: 'power2.inOut' },
          onUpdate: (st) => {
            const next = KEYS[Math.round(st.progress * (n - 1))];
            setKey((prev) => (prev === next ? prev : next));
          },
        },
      });
      trigger.current = tl.scrollTrigger ?? null;
      for (let i = 1; i < n; i++) {
        const at = i - 1;
        tl.to(cards[i - 1], { autoAlpha: 0, y: -14, duration: 0.45, ease: 'power2.in' }, at)
          .fromTo(cards[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' }, at + 0.35)
          .to(el, { '--feel': FEELINGS[KEYS[i]].sea, ease: 'none', duration: 1 }, at);
        if (shots.length === n) {
          tl.to(shots[i - 1], { autoAlpha: 0, scale: 0.985, duration: 0.45, ease: 'power2.inOut' }, at + 0.35)
            .fromTo(shots[i], { autoAlpha: 0, scale: 1.02 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, at + 0.25);
        }
      }

      const raf = requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(raf);
        trigger.current = null;
      };
    });
  }, { scope: root });

  function pick(next: FeelingKey) {
    const st = trigger.current;
    if (!st) {
      root.current?.style.setProperty('--feel', FEELINGS[next].sea);
      setKey(next);
      return;
    }
    const i = KEYS.indexOf(next);
    const y = st.start + ((st.end - st.start) * i) / (KEYS.length - 1);
    window.dispatchEvent(new CustomEvent('soothely:scrollto', { detail: y }));
  }

  return (
    <section
      ref={root}
      className="feel"
      data-feeling={key}
      aria-labelledby="feel-h"
      data-roam="sit"
      data-roam-anchor=".feel-cards"
      data-roam-at="0.9,0,0,5"
      data-roam-say="Tap how you feel. I’m listening."
    >
      <div className="feel-pin">
        <div className="wrap feel-grid">
          <div className="feel-left">
            <div className="sec-head">
              <div className="eyebrow">Check in</div>
              <Display as={headingAs} id="feel-h" className="display h2" parts={['How are you feeling ', ['right now'], '?']} />
            </div>
            <div className="feel-list" role="group" aria-label="Pick a feeling">
              {KEYS.map((k) => (
                <button
                  key={k}
                  className="feel-item"
                  type="button"
                  aria-pressed={k === key}
                  onClick={() => pick(k)}
                >
                  {FEELINGS[k].label}
                </button>
              ))}
            </div>
            <p className="feel-note">Sooth is a guide, not a therapist. If you’re in crisis, use Get Support in the app.</p>
          </div>
          <div className="feel-stage">
            <div className="feel-phone">
              <div className="phone">
                <div className="screen">
                  {KEYS.map((k, i) => (
                    // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP export of the app screen
                    <img
                      key={k}
                      className={`app-shot${k === key ? ' on' : ''}`}
                      src={`/app/feel-${k}.webp`}
                      alt={`${FEELINGS[k].label} selected on the feeling screen in the Soothely app`}
                      width={600}
                      height={1300}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      aria-hidden={k !== key}
                    />
                  ))}
                </div>
              </div>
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
                    <div className="reply-try">
                      <div><b>{f.try}</b><small>{f.time}</small></div>
                      <Link className="reply-btn" href="/#join" scroll={false} tabIndex={k === key ? 0 : -1}>Try this</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
