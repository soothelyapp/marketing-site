'use client';

import { useState } from 'react';
import { Display } from '@/components/Display';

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
  const [index, setIndex] = useState(0);
  const total = REASONS.length;
  const current = REASONS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  }

  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section className="sm-sec" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="sm-why-card">
          <div className="sm-why-head">
            <p className="sm-label">/ WHY SOOTHELY</p>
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
            aria-roledescription="carousel"
            aria-label="Why Soothely"
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <div className="sm-why-slide" aria-live="polite" aria-atomic="true">
              <h3 className="sm-why-title">{current.title}</h3>
              <p className="sm-why-text">{current.text}</p>
            </div>

            <div className="sm-why-controls">
              <span className="sm-why-counter">{counter}</span>
              <div className="sm-why-arrows">
                <button
                  type="button"
                  className="sm-arrow-btn"
                  aria-label="Previous reason"
                  onClick={prev}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M11 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="sm-arrow-btn"
                  aria-label="Next reason"
                  onClick={next}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
