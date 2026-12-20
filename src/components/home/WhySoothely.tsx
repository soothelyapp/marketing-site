'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Display } from '@/components/Display';
import { SketchHands } from '@/components/art/SketchHands';

const INTERVAL_MS = 5000;
const SEG_LEN = 0.16;
const SWIM_SEC = 0.9;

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

function horizontalWaveY(t: number): number {
  return 48 - 22 * Math.sin(5 * Math.PI * t);
}

function verticalWaveX(t: number): number {
  return 20 + 9 * Math.sin(5 * Math.PI * t);
}

function buildHorizontalWave(): string {
  const steps = 60;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (t * 1000).toFixed(1);
    const y = horizontalWaveY(t).toFixed(2);
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return pts.join(' ');
}

function buildVerticalWave(): string {
  const steps = 60;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = verticalWaveX(t).toFixed(2);
    const y = (t * 1000).toFixed(1);
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return pts.join(' ');
}

const HORIZONTAL_WAVE = buildHorizontalWave();
const VERTICAL_WAVE = buildVerticalWave();

function stepCenterT(i: number): number {
  return (i + 0.5) / REASONS.length;
}

export function WhySoothely() {
  const total = REASONS.length;
  const cardRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const waveHRef = useRef<SVGSVGElement>(null);
  const waveVRef = useRef<SVGSVGElement>(null);
  const activeHRef = useRef<SVGPathElement>(null);
  const activeVRef = useRef<SVGPathElement>(null);
  const sootheRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  const remainingRef = useRef(INTERVAL_MS);
  const progressRef = useRef({ t: stepCenterT(0) });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const hasMountedRef = useRef(false);
  const indexRef = useRef(0);

  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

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
      { threshold: [0, 0.25] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isVerticalLayout = useCallback(() => {
    if (reducedMotion) return true;
    return window.matchMedia('(max-width: 959px)').matches;
  }, [reducedMotion]);

  const targetTForIndex = useCallback(
    (i: number, vertical: boolean) => {
      if (!vertical) return stepCenterT(i);
      const flow = flowRef.current;
      const step = stepRefs.current[i];
      if (!flow || !step || flow.offsetHeight <= 0) return stepCenterT(i);
      const y = step.offsetTop + Math.min(step.offsetHeight * 0.36, 30);
      return Math.max(0.04, Math.min(0.96, y / flow.offsetHeight));
    },
    [],
  );

  const renderAtT = useCallback(
    (t: number, vertical: boolean) => {
      const soothe = sootheRef.current;
      const flow = flowRef.current;
      if (!soothe || !flow) return;

      const dashOffset = String(-(t - SEG_LEN / 2));

      if (vertical) {
        const waveV = waveVRef.current;
        if (!waveV) return;
        const w = waveV.clientWidth || 34;
        const h = flow.offsetHeight || 1;
        const vOff = waveV.getBoundingClientRect().left - flow.getBoundingClientRect().left;
        const x = vOff + (verticalWaveX(t) / 40) * w;
        const y = t * h;
        soothe.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        if (activeVRef.current) {
          activeVRef.current.style.strokeDashoffset = dashOffset;
        }
        return;
      }

      const waveH = waveHRef.current;
      if (!waveH) return;
      const w = waveH.clientWidth || flow.clientWidth || 1;
      const h = waveH.clientHeight || 96;
      const hr = waveH.getBoundingClientRect();
      const fr = flow.getBoundingClientRect();
      const x = hr.left - fr.left + t * w;
      const y = hr.top - fr.top + (horizontalWaveY(t) / 96) * h;

      // Tangent slope in screen coordinates aligns Soothe with the wave in both directions.
      const eps = 0.008;
      const dy = horizontalWaveY(Math.min(1, t + eps)) - horizontalWaveY(Math.max(0, t - eps));
      const dx = 1000 * (Math.min(1, t + eps) - Math.max(0, t - eps));
      const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      const deg = Math.max(-10, Math.min(10, rawDeg * 0.42));

      soothe.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -62%) rotate(${deg.toFixed(2)}deg)`;
      if (activeHRef.current) {
        activeHRef.current.style.strokeDashoffset = dashOffset;
      }
    },
    [],
  );

  // Move Soothe and the peach highlight segment together along the wave line.
  useEffect(() => {
    const vertical = isVerticalLayout();
    const targetT = targetTForIndex(reducedMotion ? 0 : index, vertical);

    tweenRef.current?.kill();
    tweenRef.current = null;

    if (reducedMotion || !hasMountedRef.current) {
      hasMountedRef.current = true;
      progressRef.current.t = targetT;
      if (flipRef.current) {
        flipRef.current.style.transform = 'scaleX(1)';
      }
      renderAtT(targetT, vertical);
      return;
    }

    const fromT = progressRef.current.t;
    if (flipRef.current && !vertical) {
      const facing = targetT < fromT - 0.001 ? -1 : 1;
      flipRef.current.style.transform = `scaleX(${facing})`;
    } else if (flipRef.current && vertical) {
      flipRef.current.style.transform = 'scaleX(1)';
    }

    tweenRef.current = gsap.to(progressRef.current, {
      t: targetT,
      duration: SWIM_SEC,
      ease: 'power2.inOut',
      onUpdate: () => {
        renderAtT(progressRef.current.t, vertical);
      },
      onComplete: () => {
        tweenRef.current = null;
        renderAtT(targetT, vertical);
      },
    });

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
    };
  }, [index, reducedMotion, isVerticalLayout, targetTForIndex, renderAtT]);

  // Keep Soothe aligned on resize / orientation / breakpoint changes.
  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;

    const snap = () => {
      const vertical = isVerticalLayout();
      const targetT = targetTForIndex(reducedMotion ? 0 : indexRef.current, vertical);
      tweenRef.current?.kill();
      tweenRef.current = null;
      progressRef.current.t = targetT;
      if (vertical && flipRef.current) {
        flipRef.current.style.transform = 'scaleX(1)';
      }
      renderAtT(targetT, vertical);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(snap) : null;
    ro?.observe(flow);
    window.addEventListener('resize', snap);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', snap);
    };
  }, [isVerticalLayout, targetTForIndex, renderAtT, reducedMotion]);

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

  const initialDashOffset = -(stepCenterT(0) - SEG_LEN / 2);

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

          <div ref={flowRef} className="sm-why-flow">
            {/* Horizontal wave path (desktop flow: left -> right) */}
            <svg
              ref={waveHRef}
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
                  ref={activeHRef}
                  className="sm-why-wave-active"
                  d={HORIZONTAL_WAVE}
                  pathLength={1}
                  strokeDasharray={`${SEG_LEN} 1`}
                  strokeDashoffset={initialDashOffset}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>

            {/* Vertical wave path (mobile/tablet & reduced motion stacked layout) */}
            <svg
              ref={waveVRef}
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
                  ref={activeVRef}
                  className="sm-why-wave-active"
                  d={VERTICAL_WAVE}
                  pathLength={1}
                  strokeDasharray={`${SEG_LEN} 1`}
                  strokeDashoffset={initialDashOffset}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>

            {/* Soothe riding along the wave line */}
            <div ref={sootheRef} className="sm-why-soothe" aria-hidden="true">
              <div ref={flipRef} className="sm-why-soothe-flip">
                {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
                <img
                  className="sm-why-soothe-img"
                  src="/brand/sooth-swim.svg"
                  alt=""
                  width={1384}
                  height={823}
                  aria-hidden="true"
                />
                <span className="sm-why-soothe-shadow" aria-hidden="true" />
              </div>
            </div>

            <ol className="sm-why-flow-list">
              {REASONS.map((reason, i) => {
                const isActive = reducedMotion || i === index;
                const posClass = i % 2 === 0 ? 'is-above' : 'is-below';
                return (
                  <li
                    key={reason.title}
                    ref={(node) => {
                      stepRefs.current[i] = node;
                    }}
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
