'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AppShot } from './AppShot';
import { Display } from './Display';
import { FEELINGS, type FeelingKey } from '@/content/home';

gsap.registerPlugin(useGSAP);

const KEYS = Object.keys(FEELINGS) as FeelingKey[];
const STEP_MS = 3200;
const PAUSE_MS = 10000;

/*
  Check in. While at least 40% in view, the section auto-advances through the five feelings
  every 3.2 s: the background tints to each feeling's sea colour, Soothe's reply and phone
  screenshot crossfade, and a progress line fills under the active feeling. Hovering or
  keyboard-focusing the list pauses auto-advance; clicking a feeling selects it and pauses
  for 10 s. With reduced motion, auto-advance and the progress line stay off and clicks swap
  immediately.
*/
export function Feelings({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const [key, setKey] = useState<FeelingKey>('anxious');
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [clickPaused, setClickPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLElement>(null);
  const prevKey = useRef<FeelingKey>(key);
  const mounted = useRef(false);
  const pauseTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      if (pauseTimer.current !== undefined) window.clearTimeout(pauseTimer.current);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.4),
      { threshold: [0, 0.4, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = !reduced && inView && !hovered && !focused && !clickPaused;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setKey((cur) => KEYS[(KEYS.indexOf(cur) + 1) % KEYS.length]);
    }, STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, key]);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const cards = gsap.utils.toArray<HTMLElement>('.feel-card', el);
    const shots = gsap.utils.toArray<HTMLElement>('.feel-phone .app-shot', el);
    const nextIdx = KEYS.indexOf(key);
    const prevIdx = KEYS.indexOf(prevKey.current);

    if (!mounted.current || reduced || prevIdx === nextIdx) {
      mounted.current = true;
      prevKey.current = key;
      gsap.killTweensOf([el, ...cards, ...shots]);
      gsap.set(el, { '--feel': FEELINGS[key].sea });
      cards.forEach((c, i) => gsap.set(c, i === nextIdx ? { autoAlpha: 1, y: 0 } : { autoAlpha: 0, y: 16 }));
      shots.forEach((s, i) => gsap.set(s, i === nextIdx ? { autoAlpha: 1, scale: 1 } : { autoAlpha: 0, scale: 1.02 }));
      return;
    }

    prevKey.current = key;
    gsap.killTweensOf(cards);
    gsap.killTweensOf(shots);

    gsap.to(el, { '--feel': FEELINGS[key].sea, duration: 0.9, ease: 'power2.inOut', overwrite: 'auto' });

    cards.forEach((c, i) => {
      if (i !== prevIdx && i !== nextIdx) gsap.set(c, { autoAlpha: 0, y: 16 });
    });
    if (cards[prevIdx]) {
      gsap.to(cards[prevIdx], { autoAlpha: 0, y: -14, duration: 0.4, ease: 'power2.in' });
    }
    if (cards[nextIdx]) {
      gsap.fromTo(cards[nextIdx], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.16, ease: 'power2.out' });
    }

    shots.forEach((s, i) => {
      if (i !== prevIdx && i !== nextIdx) gsap.set(s, { autoAlpha: 0, scale: 1.02 });
    });
    if (shots[prevIdx]) {
      gsap.to(shots[prevIdx], { autoAlpha: 0, scale: 0.985, duration: 0.45, ease: 'power2.inOut' });
    }
    if (shots[nextIdx]) {
      gsap.fromTo(shots[nextIdx], { autoAlpha: 0, scale: 1.02 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    }
  }, { scope: root, dependencies: [key, reduced] });

  function pick(next: FeelingKey) {
    setKey(next);
    setClickPaused(true);
    if (pauseTimer.current !== undefined) window.clearTimeout(pauseTimer.current);
    pauseTimer.current = window.setTimeout(() => {
      pauseTimer.current = undefined;
      setClickPaused(false);
    }, PAUSE_MS);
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
            <div
              className="feel-list"
              role="group"
              aria-label="Pick a feeling"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHovered(false); }}
              onFocus={(e) => {
                if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) setFocused(true);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
              }}
            >
              {KEYS.map((k) => (
                <button
                  key={k}
                  className="feel-item"
                  type="button"
                  aria-pressed={k === key}
                  onClick={() => pick(k)}
                >
                  <span>{FEELINGS[k].label}</span>
                  {k === key && playing && <span className="feel-progress" aria-hidden="true" />}
                </button>
              ))}
            </div>
            <p className="feel-note">Soothe is a guide, not a therapist. If you’re in crisis, use Get Support in the app.</p>
          </div>
          <div className="feel-stage">
            <div className="feel-phone">
              <div className="phone">
                <div className="screen">
                  {KEYS.map((k, i) => (
                    <AppShot
                      key={k}
                      base={`/app/feel-${k}`}
                      alt={`The 10-minute reset for feeling ${FEELINGS[k].label} in the Soothely app`}
                      className={k === key ? 'on' : undefined}
                      eager={i === 0}
                      hidden={k !== key}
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
                      <div>Soothe<span>replies to “{f.label.toLowerCase()}”</span></div>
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
