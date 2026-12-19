'use client';

import { useEffect, useRef, useState } from 'react';
import { Display } from '@/components/Display';
import { SketchHands } from '@/components/art/SketchHands';

const INTERVAL_MS = 5000;
const SEG_LEN = 0.16;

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

function buildHorizontalWave(): string {
  const steps = 60;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (t * 1000).toFixed(1);
    const y = (48 - 22 * Math.sin(5 * Math.PI * t)).toFixed(2);
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return pts.join(' ');
}

function buildVerticalWave(): string {
  const steps = 60;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (20 + 9 * Math.sin(5 * Math.PI * t)).toFixed(2);
    const y = (t * 1000).toFixed(1);
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return pts.join(' ');
}

const HORIZONTAL_WAVE = buildHorizontalWave();
const VERTICAL_WAVE = buildVerticalWave();

export function WhySoothely() {
  const total = REASONS.length;
  const cardRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(INTERVAL_MS);

  const [index, setIndex] = useState(0);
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
          setInView(entry.intersectionRatio >= 0.25);
        }
      },
      { threshold: [0, 0.25] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRun = !reducedMotion && !hovered && !focusWithin && inView && tabVisible;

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

  const dashOffset = -(index * 0.2 + 0.02);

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

          <div className="sm-why-flow">
            {/* Horizontal wave path (desktop flow: left -> right) */}
            <svg
              className="sm-why-wave sm-why-wave--h"
              viewBox="0 0 1000 96"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="sm-why-wave-base"
                d={HORIZONTAL_WAVE}
                vectorEffect="non-scaling-stroke"
              />
              {!reducedMotion && (
                <path
                  className="sm-why-wave-active"
                  d={HORIZONTAL_WAVE}
                  pathLength={1}
                  strokeDasharray={`${SEG_LEN} 1`}
                  strokeDashoffset={dashOffset}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>

            {/* Vertical wave path (mobile/tablet & reduced motion stacked layout) */}
            <svg
              className="sm-why-wave sm-why-wave--v"
              viewBox="0 0 40 1000"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="sm-why-wave-base"
                d={VERTICAL_WAVE}
                vectorEffect="non-scaling-stroke"
              />
              {!reducedMotion && (
                <path
                  className="sm-why-wave-active"
                  d={VERTICAL_WAVE}
                  pathLength={1}
                  strokeDasharray={`${SEG_LEN} 1`}
                  strokeDashoffset={dashOffset}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>

            <ol className="sm-why-flow-list">
              {REASONS.map((reason, i) => {
                const isActive = reducedMotion || i === index;
                const posClass = i % 2 === 0 ? 'is-above' : 'is-below';
                return (
                  <li
                    key={reason.title}
                    className={`sm-why-step ${posClass}${isActive ? ' is-active' : ''}`}
                    aria-current={!reducedMotion && i === index ? 'true' : undefined}
                  >
                    <h3 className="sm-why-title">{reason.title}</h3>
                    <p className="sm-why-text">{reason.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
