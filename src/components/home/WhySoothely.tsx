'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Display } from '@/components/Display';
import { SketchHands } from '@/components/art/SketchHands';

const INTERVAL_MS = 4000;
const FILL_MS = 700;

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

function ariaLabelFor(title: string, i: number, total: number): string {
  return `Reason ${i + 1} of ${total}: ${title.replace(/\.$/, '')}`;
}

function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

function segmentTiming(segIndex: number, fromIndex: number, toIndex: number): {
  durationMs: number;
  delayMs: number;
} {
  if (fromIndex === toIndex) {
    return { durationMs: FILL_MS, delayMs: 0 };
  }

  const movingForward = toIndex > fromIndex;
  const minIdx = movingForward ? fromIndex : toIndex;
  const maxIdx = movingForward ? toIndex - 1 : fromIndex - 1;
  if (segIndex < minIdx || segIndex > maxIdx) {
    return { durationMs: FILL_MS, delayMs: 0 };
  }

  const span = maxIdx - minIdx + 1;
  if (span === 1) {
    return { durationMs: FILL_MS, delayMs: 0 };
  }

  const stepMs = 120;
  const durationMs = Math.max(240, FILL_MS - stepMs * (span - 1));
  const order = movingForward ? segIndex - minIdx : maxIdx - segIndex;
  return { durationMs, delayMs: order * stepMs };
}

export function WhySoothely() {
  const total = REASONS.length;
  const cardRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const remainingRef = useRef(INTERVAL_MS);
  const manualResetRef = useRef(false);
  const hasMountedRef = useRef(false);

  const [{ index, prevIndex }, setSelection] = useState({ index: 0, prevIndex: 0 });
  const [resetTick, setResetTick] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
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
      { threshold: [0, 0.2, 0.4, 0.6, 1] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Crossfade / word-fade the desktop detail area on reason change.
  useEffect(() => {
    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!panels.length) return;

    const killAll = () => {
      for (const panel of panels) {
        gsap.killTweensOf(panel);
        gsap.killTweensOf(panel.querySelectorAll('.sm-chain-w, .sm-chain-panel-text'));
      }
    };

    if (reducedMotion) {
      killAll();
      for (const panel of panels) {
        gsap.set(panel, { clearProps: 'opacity,transform' });
        gsap.set(panel.querySelectorAll('.sm-chain-w, .sm-chain-panel-text'), {
          clearProps: 'opacity,transform',
        });
      }
      return;
    }

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      panels.forEach((panel, i) => {
        gsap.set(panel, { opacity: i === index ? 1 : 0 });
      });
      return;
    }

    if (index === prevIndex) return;

    killAll();

    // Only animate the desktop stage when it is displayed.
    if (!window.matchMedia('(min-width: 760px)').matches) {
      panels.forEach((panel, i) => {
        gsap.set(panel, { opacity: i === index ? 1 : 0 });
        gsap.set(panel.querySelectorAll('.sm-chain-w, .sm-chain-panel-text'), {
          clearProps: 'opacity,transform',
        });
      });
      return;
    }

    const prevPanel = panelRefs.current[prevIndex];
    const nextPanel = panelRefs.current[index];

    panels.forEach((panel, i) => {
      if (i !== index && i !== prevIndex) {
        gsap.set(panel, { opacity: 0 });
      }
    });

    if (prevPanel) {
      gsap.fromTo(
        prevPanel,
        { opacity: 1 },
        { opacity: 0, duration: 0.24, ease: 'power2.out' },
      );
    }

    if (nextPanel) {
      gsap.set(nextPanel, { opacity: 1 });
      const words = nextPanel.querySelectorAll('.sm-chain-w');
      const desc = nextPanel.querySelector('.sm-chain-panel-text');
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.022,
            delay: 0.06,
            ease: 'power2.out',
          },
        );
      }
      if (desc) {
        gsap.fromTo(
          desc,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            delay: 0.14,
            ease: 'power2.out',
          },
        );
      }
    }

    return () => {
      killAll();
    };
  }, [index, prevIndex, reducedMotion]);

  const shouldRun = !reducedMotion && !hovered && !focusWithin && inView && tabVisible;

  useEffect(() => {
    if (!shouldRun) return;
    if (manualResetRef.current) {
      manualResetRef.current = false;
    }
    let fired = false;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      fired = true;
      remainingRef.current = INTERVAL_MS;
      setSelection((s) => ({ index: (s.index + 1) % total, prevIndex: s.index }));
    }, remainingRef.current);

    return () => {
      window.clearTimeout(timer);
      if (!fired && !manualResetRef.current) {
        const elapsed = performance.now() - start;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      }
    };
  }, [shouldRun, index, resetTick, total]);

  const selectReason = (nextIndex: number) => {
    if (reducedMotion) return;
    manualResetRef.current = true;
    remainingRef.current = INTERVAL_MS;
    setSelection((s) => (s.index === nextIndex ? s : { index: nextIndex, prevIndex: s.index }));
    setResetTick((t) => t + 1);
  };

  const progress = reducedMotion ? 1 : index / (total - 1);
  const chainStyle = { '--chain-progress': String(progress) } as CSSProperties;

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
          <div className="sm-why-art" aria-hidden="true">
            <SketchHands className="sm-sketch-hands" />
          </div>

          <div className="sm-why-head">
            <p className="sm-label">Why Soothely</p>
            <Display
              as="h2"
              id="why-h"
              className="display sm-why-h2"
              parts={['A little support can make a difference.']}
            />
          </div>

          <div className="sm-chain" style={chainStyle}>
            {/* Desktop horizontal base line + peach fill */}
            <div className="sm-chain-track" aria-hidden="true">
              <span className="sm-chain-fill" />
            </div>

            <ol className="sm-chain-list">
              {REASONS.map((reason, i) => {
                const isActive = !reducedMotion && i === index;
                const isFilled = reducedMotion || i <= index;
                const isLast = i === total - 1;
                const segFilled = reducedMotion || i < index;
                const timing = segmentTiming(i, prevIndex, index);
                const segFillStyle = {
                  transform: segFilled ? 'scaleY(1)' : 'scaleY(0)',
                  transitionDuration: reducedMotion ? '0ms' : `${timing.durationMs}ms`,
                  transitionDelay: reducedMotion ? '0ms' : `${timing.delayMs}ms`,
                } as CSSProperties;

                const ringContent = (
                  <>
                    <span className="sm-chain-ring" aria-hidden="true">
                      <span className="sm-chain-ring-dot" />
                    </span>
                    <span className="sm-chain-label">{reason.title}</span>
                  </>
                );

                return (
                  <li
                    key={reason.title}
                    className={`sm-chain-item${isFilled ? ' is-filled' : ''}${isActive ? ' is-active' : ''}`}
                  >
                    {/* Mobile / vertical connector segment to the next ring */}
                    {!isLast && (
                      <span className="sm-chain-seg" aria-hidden="true">
                        <span className="sm-chain-seg-fill" style={segFillStyle} />
                      </span>
                    )}

                    {reducedMotion ? (
                      <div className="sm-chain-btn sm-chain-btn--static">{ringContent}</div>
                    ) : (
                      <button
                        type="button"
                        className="sm-chain-btn"
                        aria-label={ariaLabelFor(reason.title, i, total)}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => selectReason(i)}
                      >
                        {ringContent}
                      </button>
                    )}

                    {/* Mobile accordion & reduced-motion list description */}
                    <div
                      className="sm-chain-accordion"
                      aria-hidden={reducedMotion ? false : !isActive}
                    >
                      <div className="sm-chain-accordion-inner">
                        <p className="sm-chain-accordion-text">{reason.text}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Desktop active reason display (NOT a live region; reserves tallest height) */}
            <div className="sm-chain-stage">
              {REASONS.map((reason, i) => {
                const isActive = !reducedMotion && i === index;
                const words = splitWords(reason.title);
                return (
                  <div
                    key={reason.title}
                    ref={(node) => {
                      panelRefs.current[i] = node;
                    }}
                    className={`sm-chain-panel${isActive ? ' is-active' : ''}`}
                    aria-hidden={!isActive}
                  >
                    <h3 className="sm-chain-panel-title">
                      {words.map((word, wi) => (
                        <span key={`${wi}-${word}`}>
                          {wi > 0 ? ' ' : ''}
                          <span className="sm-chain-w">{word}</span>
                        </span>
                      ))}
                    </h3>
                    <p className="sm-chain-panel-text">{reason.text}</p>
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
