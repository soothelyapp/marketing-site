'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Display } from '@/components/Display';
import { SplitWords } from '@/components/SplitWords';

const INTERVAL_MS = 5000;

function wordStagger(count: number) {
  return Math.min(0.025, 0.32 / Math.max(1, count - 1));
}

const REASONS = [
  {
    title: 'Designed for real-life emotions.',
    text: 'Support for the feelings and situations people experience in everyday life.',
  },
  {
    title: 'Guided, not overwhelming.',
    text: 'Simple audio experiences that guide you through each exercise.',
  },
  {
    title: 'Grounded in established techniques.',
    text: 'Experiences developed using evidence-informed approaches, including relevant CBT and DBT techniques.',
  },
  {
    title: 'A companion without pressure.',
    text: 'No streaks, leaderboards or guilt. Take things at your own pace.',
  },
  {
    title: 'There when you need a pause.',
    text: "Whether it's a difficult moment or a quiet moment for yourself, Soothely is here.",
  },
] as const;

export function WhySoothely() {
  const total = REASONS.length;
  const cardRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const remainingRef = useRef(INTERVAL_MS);

  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === 'visible');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.intersectionRatio >= 0.4);
        }
      },
      { threshold: [0, 0.4] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const slides = slideRefs.current.filter((s): s is HTMLDivElement => s !== null);
    if (reducedMotion) {
      tlRef.current?.kill();
      tlRef.current = null;
      gsap.set(slides, { clearProps: 'opacity,visibility,transform' });
      slides.forEach((s) => {
        gsap.set(s.querySelectorAll('.sm-word'), { clearProps: 'opacity,transform' });
      });
      prevIndexRef.current = index;
      return;
    }

    const prevIndex = prevIndexRef.current;
    if (prevIndex === index) {
      slides.forEach((s, i) => {
        gsap.set(s, { autoAlpha: i === index ? 1 : 0 });
      });
      return;
    }

    prevIndexRef.current = index;
    const outgoing = slideRefs.current[prevIndex];
    const incoming = slideRefs.current[index];
    tlRef.current?.kill();

    slides.forEach((s, i) => {
      if (i !== prevIndex && i !== index) {
        gsap.set(s, { autoAlpha: 0 });
      }
    });

    const tl = gsap.timeline();
    tlRef.current = tl;
    const yOffset = window.matchMedia('(max-width: 760px)').matches ? 4 : 6;

    if (incoming) {
      const incomingWords = Array.from(incoming.querySelectorAll<HTMLElement>('.sm-word'));
      gsap.set(incoming, { autoAlpha: 0 });
      gsap.set(incomingWords, { opacity: 0, y: yOffset });

      if (outgoing) {
        tl.to(outgoing, { autoAlpha: 0, duration: 0.2, ease: 'power2.in' });
      }
      tl.set(incoming, { autoAlpha: 1 });
      tl.to(incomingWords, {
        opacity: 1,
        y: 0,
        duration: 0.26,
        stagger: wordStagger(incomingWords.length),
        ease: 'power2.out',
      });
    } else if (outgoing) {
      tl.to(outgoing, { autoAlpha: 0, duration: 0.2, ease: 'power2.in' });
    }

    return () => {
      tl.kill();
    };
  }, [index, reducedMotion]);

  const shouldRun =
    !reducedMotion && !userPaused && !hovered && !focusWithin && inView && tabVisible;

  useEffect(() => {
    if (!shouldRun) return;
    let fired = false;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      fired = true;
      remainingRef.current = INTERVAL_MS;
      setIndex((i) => (i + 1) % total);
    }, remainingRef.current);

    return () => {
      window.clearTimeout(timer);
      if (!fired) {
        const elapsed = performance.now() - start;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      }
    };
  }, [shouldRun, index, total]);

  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section className="sm-sec" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <div
          ref={cardRef}
          className="sm-why-card"
          onPointerEnter={(e) => {
            if (e.pointerType !== 'touch') setHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'touch') setHovered(false);
          }}
          onFocusCapture={() => setFocusWithin(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusWithin(false);
            }
          }}
        >
          <div className="sm-why-head">
            <p className="sm-label">Why Soothely</p>
            <Display
              as="h2"
              id="why-h"
              className="display sm-why-h2"
              parts={['A little support can make a difference.']}
            />
          </div>

          <div
            className="sm-why-inner"
            role="region"
            aria-roledescription={reducedMotion ? undefined : 'carousel'}
            aria-label="Why Soothely"
          >
            <div
              className="sm-why-slides"
              aria-live={reducedMotion || shouldRun ? 'off' : 'polite'}
              aria-atomic={reducedMotion ? undefined : 'true'}
            >
              {REASONS.map((reason, i) => {
                const isActive = i === index;
                return (
                  <div
                    key={reason.title}
                    ref={(el) => {
                      slideRefs.current[i] = el;
                    }}
                    className={`sm-why-slide${isActive ? ' is-active' : ''}`}
                    aria-hidden={reducedMotion || isActive ? undefined : true}
                  >
                    <h3 className="sm-why-title">
                      <SplitWords text={reason.title} />
                    </h3>
                    <p className="sm-why-text">
                      <SplitWords text={reason.text} />
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="sm-why-controls">
              <div className="sm-why-progress-group">
                <span className="sm-why-counter">{counter}</span>
                <span className="sm-why-progress" aria-hidden="true">
                  <span
                    key={index}
                    className="sm-why-progress-fill"
                    data-running={shouldRun ? 'true' : 'false'}
                  />
                </span>
              </div>

              <button
                type="button"
                className="sm-why-toggle"
                aria-pressed={userPaused}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? 'Play' : 'Pause'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
