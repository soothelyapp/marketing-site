'use client';

import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Display } from '@/components/Display';
import { SectionMeta } from './SectionMeta';

const INTERVAL_MS = 4000;

const PRACTICES = [
  {
    id: 'morning',
    time: 'Morning',
    title: 'Morning Mantra',
    text: 'Begin your morning with a few encouraging words and choose an intention for the day.',
    tone: 'light',
    orb: 'sun',
    xPct: 16.67,
    skyYPct: 68,
    orbColor: '#FFD7B8',
    orbGlow: 'rgba(255, 215, 184, 0.72)',
  },
  {
    id: 'midday',
    time: 'Midday',
    title: 'Breathe',
    text: 'Take a break between tasks and follow a gentle breathing rhythm.',
    tone: 'light',
    orb: 'sun',
    xPct: 50,
    skyYPct: 30,
    orbColor: '#FFF7E4',
    orbGlow: 'rgba(255, 240, 200, 0.8)',
  },
  {
    id: 'evening',
    time: 'Evening',
    title: 'Evening Wind Down',
    text: 'Reflect on your day and ease into a quieter evening.',
    tone: 'dark',
    orb: 'moon',
    xPct: 83.33,
    skyYPct: 44,
    orbColor: '#F7F1E5',
    orbGlow: 'rgba(247, 241, 229, 0.45)',
  },
] as const;

export function EverydayPractices() {
  const total = PRACTICES.length;
  const stripRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const remainingRef = useRef(INTERVAL_MS);

  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const syncGeometry = useCallback((idx: number) => {
    const strip = stripRef.current;
    if (!strip) return;

    const activeStop = stopRefs.current[idx];
    const middayStop = stopRefs.current[1];
    const eveningStop = stopRefs.current[2];

    if (activeStop && strip.offsetHeight > 0) {
      const yCenter = activeStop.offsetTop + Math.min(activeStop.offsetHeight * 0.36, 44);
      strip.style.setProperty('--orb-y-px', `${yCenter.toFixed(1)}px`);
    }

    // Place the mobile vertical dusk transition cleanly between Breathe and Evening Wind Down.
    if (middayStop && eveningStop && strip.offsetHeight > 0) {
      const seamY = (middayStop.offsetTop + middayStop.offsetHeight + eveningStop.offsetTop) / 2;
      const pct = Math.max(30, Math.min(70, (seamY / strip.offsetHeight) * 100));
      strip.style.setProperty('--split-y', `${pct.toFixed(1)}%`);
    }
  }, []);

  useLayoutEffect(() => {
    syncGeometry(activeIdx);
  }, [activeIdx, syncGeometry]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => syncGeometry(activeIdx)) : null;
    ro?.observe(strip);
    return () => ro?.disconnect();
  }, [activeIdx, syncGeometry]);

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
    const el = stripRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.intersectionRatio >= 0.25);
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldRun = !reducedMotion && !focusWithin && inView && tabVisible;

  useEffect(() => {
    if (!shouldRun) return;
    let fired = false;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      fired = true;
      remainingRef.current = INTERVAL_MS;
      setActiveIdx((i) => (i + 1) % total);
    }, remainingRef.current);

    return () => {
      window.clearTimeout(timer);
      if (!fired) {
        const elapsed = performance.now() - start;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      }
    };
  }, [shouldRun, activeIdx, total]);

  const handleSelect = (idx: number) => {
    remainingRef.current = INTERVAL_MS;
    setActiveIdx(idx);
  };

  const active = PRACTICES[activeIdx];

  return (
    <section className="sm-sec sm-divider-top" id="practices" aria-labelledby="practices-h">
      <div className="wrap">
        <SectionMeta label="Everyday practices" />

        <div className="sm-prac-head">
          <Display
            as="h2"
            id="practices-h"
            className="display sm-h2 sm-h2--wide"
            parts={['A little time for yourself, even on the good days.']}
          />
        </div>

        <div
          ref={stripRef}
          className="sm-day-strip"
          data-active={active.id}
          data-orb={active.orb}
          data-pop
          style={
            {
              '--orb-x': `${active.xPct}%`,
              '--orb-sky-y': `${active.skyYPct}%`,
              '--orb-color': active.orbColor,
              '--orb-glow': active.orbGlow,
            } as CSSProperties
          }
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
          {/* Atmospheric sky layers: warm dusk band along horizon + quiet stars over night */}
          <div className="sm-day-dusk-glow" aria-hidden="true" />
          <div className="sm-day-stars" aria-hidden="true" />

          {/* Horizon sky band with thin drawn line and gliding sun/moon */}
          <div className="sm-day-horizon" aria-hidden="true">
            <span className="sm-day-line" />
            <span className="sm-day-orb">
              <span className="sm-day-sun" />
              <svg className="sm-day-moon" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.2 14.3A8.2 8.2 0 1 1 9.7 3.8a6.5 6.5 0 0 0 10.5 10.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>

          <ul className="sm-day-stops">
            {PRACTICES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <li className="sm-day-stop-cell" key={item.id}>
                  <button
                    ref={(el) => {
                      stopRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`sm-day-stop sm-day-stop--${item.tone}${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelect(idx)}
                  >
                    <span className="sm-day-marker" aria-hidden="true" />
                    <span className="sm-day-time">{item.time}</span>
                    <span className="sm-day-title">{item.title}</span>
                    <span className="sm-day-text">{item.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
