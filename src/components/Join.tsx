'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { Display } from './Display';
import { SketchShore } from './art/SketchShore';
import { SectionMeta } from './home/SectionMeta';

type State =
  | { step: 'form'; error?: string }
  | { step: 'joining'; email: string }
  | { step: 'sending'; email: string }
  | { step: 'done'; email: string };

const RIPPLE_COUNT = 4;

/*
  Waitlist sign-up built around the hand-drawn shore sketch.
  Submits to POST /api/waitlist with a honeypot field, keeps form/joining/error/done
  states, dispatches `soothely:joined` on success, and plays a calm "message in a bottle"
  animation drifting toward the sun before fading in the confirmation message.
*/
export function Join({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
} = {}) {
  const [state, setState] = useState<State>({ step: 'form' });
  const [showHeart, setShowHeart] = useState(false);

  const card = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const capsuleRef = useRef<HTMLDivElement>(null);
  const shoreRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const slipRef = useRef<HTMLSpanElement>(null);
  const bottleRef = useRef<SVGSVGElement>(null);
  const heartRef = useRef<SVGSVGElement>(null);
  const heartPathRef = useRef<SVGPathElement>(null);
  const rippleRefs = useRef<(SVGSVGElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bottleFilterId = `bottle-pencil-${uid}`;

  const resetFx = useCallback(() => {
    tlRef.current?.kill();
    tlRef.current = null;
    if (slipRef.current) gsap.set(slipRef.current, { clearProps: 'all', opacity: 0 });
    if (bottleRef.current) gsap.set(bottleRef.current, { clearProps: 'all', opacity: 0 });
    if (heartRef.current) gsap.set(heartRef.current, { clearProps: 'all', opacity: 0 });
    if (heartPathRef.current) gsap.set(heartPathRef.current, { clearProps: 'strokeDasharray,strokeDashoffset' });
    rippleRefs.current.forEach((el) => {
      if (el) gsap.set(el, { clearProps: 'all', opacity: 0 });
    });
    setShowHeart(false);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.step === 'joining' || state.step === 'sending') return;
    const fd = new FormData(e.currentTarget);
    const email = fd.get('email')?.toString().trim() ?? '';
    const website = fd.get('website')?.toString().trim() ?? '';
    if (!email) {
      setState({ step: 'form', error: 'That email doesn’t look right.' });
      return;
    }
    setState({ step: 'joining', email });
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, website }),
      });
      if (res.ok) {
        window.dispatchEvent(new CustomEvent('soothely:joined', { detail: { email } }));
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setState({ step: 'done', email });
          return;
        }
        setState({ step: 'sending', email });
        return;
      }
      setState({
        step: 'form',
        error: res.status === 400
          ? 'That email doesn’t look right.'
          : 'We couldn’t add you just now. Please try again in a moment.',
      });
    } catch {
      setState({
        step: 'form',
        error: 'We couldn’t add you just now. Please try again in a moment.',
      });
    }
  }

  // Message-in-a-bottle animation sequence after sign-up succeeds.
  const sendingEmail = state.step === 'sending' ? state.email : '';
  useEffect(() => {
    if (state.step !== 'sending' || !sendingEmail) return;

    const shoreEl = shoreRef.current;
    const fxEl = fxRef.current;
    const capsuleEl = capsuleRef.current;
    const slipEl = slipRef.current;
    const bottleEl = bottleRef.current;
    const heartEl = heartRef.current;
    const heartPath = heartPathRef.current;

    if (!shoreEl || !fxEl || !capsuleEl || !slipEl || !bottleEl || !heartEl || !heartPath) {
      setState({ step: 'done', email: sendingEmail });
      return;
    }

    // Match SketchShore's viewBox (1440 x 420, preserveAspectRatio="xMidYMax slice").
    const vbW = 1440;
    const vbH = 420;
    const sRect = shoreEl.getBoundingClientRect();
    const fxRect = fxEl.getBoundingClientRect();
    const cRect = capsuleEl.getBoundingClientRect();

    const scale = Math.max(sRect.width / vbW, sRect.height / vbH);
    const renderedW = vbW * scale;
    const renderedH = vbH * scale;
    const offsetX = sRect.left - fxRect.left + (sRect.width - renderedW) / 2;
    const offsetY = sRect.top - fxRect.top + (sRect.height - renderedH);

    const sunX = offsetX + 866 * scale;
    const horizonY = offsetY + 300 * scale;
    const heartX = sunX;
    const heartY = Math.max(22, offsetY + 150 * scale);

    const isNarrow = window.innerWidth <= 600;
    const startX = cRect.left - fxRect.left + cRect.width / 2;
    const startY = cRect.top - fxRect.top + Math.min(28, cRect.height * 0.45);
    const waterStartY = Math.max(
      horizonY + 12 * scale,
      Math.min(fxRect.height - 26, horizonY + 28 * scale),
    );
    const waterEndY = horizonY + 4 * scale;

    const bottleStartScale = isNarrow ? 0.84 : 1;
    const bottleEndScale = isNarrow ? 0.36 : 0.42;

    // Position the heart path for stroke draw-in.
    let heartLen = 64;
    try {
      heartLen = Math.max(1, heartPath.getTotalLength());
    } catch {
      heartLen = 64;
    }

    gsap.set(slipEl, {
      left: startX,
      top: startY,
      xPercent: -50,
      yPercent: -50,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      opacity: 0,
    });

    gsap.set(bottleEl, {
      left: startX,
      top: waterStartY - 26,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      scale: bottleStartScale * 0.72,
      rotation: -14,
      opacity: 0,
      transformOrigin: '50% 62%',
    });

    gsap.set(heartEl, {
      left: heartX,
      top: heartY,
      xPercent: -50,
      yPercent: -50,
      scale: 0.75,
      opacity: 0,
      transformOrigin: '50% 50%',
    });
    gsap.set(heartPath, {
      strokeDasharray: heartLen,
      strokeDashoffset: heartLen,
    });

    const ripples = rippleRefs.current.filter((el): el is SVGSVGElement => Boolean(el));
    ripples.forEach((r) => {
      gsap.set(r, {
        opacity: 0,
        scale: 0.25,
        xPercent: -50,
        yPercent: -50,
        transformOrigin: '50% 50%',
      });
    });

    // Helper for computing a gentle curved wave path from start to sun.
    const driftLen = waterEndY - waterStartY;
    const driftX = sunX - startX;
    const arcLift = isNarrow ? 18 : 14;
    const waveAmp = isNarrow ? 5.5 : 7;
    const pointAt = (t: number) => {
      const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const x = startX + driftX * easeT;
      const baseY = waterStartY + driftLen * easeT;
      const wave = Math.sin(t * Math.PI * 3.5) * waveAmp * (1 - 0.55 * t);
      const lift = -Math.sin(t * Math.PI) * arcLift;
      return { x, y: baseY + wave + lift };
    };

    const spawnRipple = (tl: gsap.core.Timeline, idx: number, atTime: number, x: number, y: number, endScale: number, dur: number) => {
      const el = ripples[idx];
      if (!el) return;
      tl.set(el, { left: x, top: y, scale: 0.22, opacity: 0.75 }, atTime);
      tl.to(
        el,
        { scale: endScale, opacity: 0, duration: dur, ease: 'power1.out' },
        atTime,
      );
    };

    const tl = gsap.timeline();
    tlRef.current = tl;

    // 1. Email text lifts softly and folds into a tiny note slip (0.00 -> 0.56s)
    tl.to(slipEl, { opacity: 1, duration: 0.14, ease: 'power1.out' }, 0);
    tl.to(
      slipEl,
      {
        top: waterStartY - 30,
        scaleX: 0.18,
        scaleY: 0.42,
        rotation: -18,
        duration: 0.42,
        ease: 'power2.inOut',
      },
      0.1,
    );
    tl.to(slipEl, { opacity: 0, duration: 0.12, ease: 'power1.in' }, 0.48);

    // 2. Hand-drawn bottle catches the slip and drops onto the water (0.34 -> 0.88s)
    tl.to(
      bottleEl,
      {
        opacity: 1,
        scale: bottleStartScale,
        rotation: -8,
        duration: 0.24,
        ease: 'back.out(1.4)',
      },
      0.34,
    );
    tl.to(
      bottleEl,
      {
        top: waterStartY,
        rotation: 8,
        duration: 0.34,
        ease: 'bounce.out',
      },
      0.56,
    );

    // First landing ripple right under the bottle
    spawnRipple(tl, 0, 0.72, startX, waterStartY + 14 * bottleStartScale, 1.35, 1.05);

    // 3. Bottle bobs & drifts out toward the sun along a gentle wave path (~2.6s)
    const driftProxy = { t: 0 };
    const driftStart = 0.88;
    const driftDuration = 2.6;
    tl.to(
      driftProxy,
      {
        t: 1,
        duration: driftDuration,
        ease: 'none',
        onUpdate: () => {
          const t = driftProxy.t;
          const pt = pointAt(t);
          const sc = bottleStartScale + (bottleEndScale - bottleStartScale) * t;
          const bobRot = Math.sin(t * Math.PI * 5.2) * (10 * (1 - 0.35 * t));
          const fadeOut = t > 0.84 ? Math.max(0, 1 - (t - 0.84) / 0.16) : 1;
          gsap.set(bottleEl, {
            left: pt.x,
            top: pt.y,
            scale: sc,
            rotation: bobRot,
            opacity: fadeOut,
          });
        },
      },
      driftStart,
    );

    // Wake ripples left behind along the drift path
    const r1 = pointAt(0.28);
    const r2 = pointAt(0.56);
    const r3 = pointAt(0.8);
    spawnRipple(tl, 1, driftStart + 0.68, r1.x, r1.y + 10 * bottleStartScale, 1.15, 0.95);
    spawnRipple(tl, 2, driftStart + 1.38, r2.x, r2.y + 7 * bottleStartScale, 0.92, 0.9);
    spawnRipple(tl, 3, driftStart + 1.98, r3.x, r3.y + 5 * bottleStartScale, 0.72, 0.85);

    // 4. Hand-drawn heart appears above the sun, then success text fades in centred
    const heartAt = driftStart + driftDuration - 0.18;
    tl.call(() => setShowHeart(true), undefined, heartAt);
    tl.to(heartEl, { opacity: 1, scale: 1, duration: 0.34, ease: 'power2.out' }, heartAt);
    tl.to(heartPath, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, heartAt);
    tl.call(() => {
      gsap.set(heartEl, { opacity: 1, scale: 1 });
      gsap.set(heartPath, { strokeDashoffset: 0 });
      setState({ step: 'done', email: sendingEmail });
    }, undefined, heartAt + 0.72);

    return () => {
      tl.kill();
      if (tlRef.current === tl) tlRef.current = null;
    };
  }, [state.step, sendingEmail]);

  useEffect(() => {
    if (state.step === 'done') {
      card.current?.focus({ preventScroll: true });
    }
  }, [state.step]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  return (
    <section
      className="cta sm-join"
      id="join"
      aria-labelledby="join-h"
      data-roam="wave"
      data-roam-anchor=".sm-join-horizon-stage"
      data-roam-at="0.5,0.74"
      data-roam-say="Take a breath. I’ll be here."
    >
      <div className="wrap sm-join-meta">
        <SectionMeta label="Join the waitlist" />
      </div>

      <div className="sm-join-stage">
        <div className="wrap sm-join-copy">
          <Display
            as={headingAs}
            id="join-h"
            className="display sm-h2"
            parts={['Be among the first to experience Soothely.']}
          />
          <p className="sm-body" data-reveal>
            A little support can go a long way. We&apos;re building Soothely to help you navigate difficult emotions, find moments of calm and make space for emotional well-being. Join our waitlist and be among the first to know when Soothely is ready.
          </p>
        </div>

        <div className="sm-join-horizon-stage">
          <div className="sm-join-shore" ref={shoreRef} aria-hidden="true">
            <SketchShore className="sm-sketch-shore" />
          </div>

          <div className="sm-join-fx" ref={fxRef} aria-hidden="true">
            {/* Folding email paper slip */}
            <span className="sm-note-slip" ref={slipRef}>
              {state.step === 'sending' ? state.email : ''}
            </span>

            {/* Expanding hand-drawn water ripples */}
            {Array.from({ length: RIPPLE_COUNT }, (_, i) => (
              <svg
                key={i}
                ref={(el) => {
                  rippleRefs.current[i] = el;
                }}
                className="sm-bottle-ripple"
                viewBox="0 0 84 26"
                fill="none"
              >
                <ellipse cx="42" cy="13" rx="36" ry="9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <ellipse cx="42" cy="13" rx="22" ry="5" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
              </svg>
            ))}

            {/* Hand-drawn glass bottle with tiny peach cork */}
            <svg
              ref={bottleRef}
              className="sm-bottle"
              viewBox="0 0 48 68"
              fill="none"
            >
              <defs>
                <filter
                  id={bottleFilterId}
                  filterUnits="userSpaceOnUse"
                  x="-6"
                  y="-6"
                  width="60"
                  height="80"
                  colorInterpolationFilters="sRGB"
                >
                  <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.8" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
              <g filter={`url(#${bottleFilterId})`} strokeLinecap="round" strokeLinejoin="round">
                {/* Rolled cream message slip tucked inside the glass */}
                <path
                  className="sm-bottle-note"
                  d="M 19 36 C 20 33, 28 33, 29 36 L 30 55 C 28 57, 20 57, 18 55 Z"
                  transform="rotate(-8 24 46)"
                />
                <path
                  className="sm-bottle-note-line"
                  d="M 21 41 L 27 40.5 M 21 46 L 26.5 45.5"
                  strokeWidth="0.9"
                  transform="rotate(-8 24 46)"
                />
                {/* Glass bottle body */}
                <path
                  className="sm-bottle-glass"
                  d="M 19 14 L 19 22 C 19 25, 11 29, 11 36 L 11 56 C 11 60.5, 16.5 63, 24 63 C 31.5 63, 37 60.5, 37 56 L 37 36 C 37 29, 29 25, 29 22 L 29 14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                {/* Bottle lip */}
                <path
                  d="M 17 14 C 19 15.5, 29 15.5, 31 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                {/* Glass highlight stroke */}
                <path
                  d="M 16 36 C 15.8 43, 15.8 49, 16.2 54"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  opacity="0.45"
                />
                {/* Tiny peach cork */}
                <path
                  className="sm-bottle-cork"
                  d="M 20 6 C 20 5, 28 5, 28 6 L 27.2 14 C 25.5 14.8, 22.5 14.8, 20.8 14 Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </g>
            </svg>

            {/* Small hand-drawn heart appearing above the sun */}
            <svg
              ref={heartRef}
              className={`sm-sun-heart${showHeart ? ' is-shown' : ''}`}
              viewBox="0 0 36 34"
              fill="none"
            >
              <path
                ref={heartPathRef}
                className="sm-sun-heart-path"
                d="M 18 29 C 16 26.5, 5 19.5, 5.5 11.8 C 6 6.2, 11.4 4.2, 15.2 7.2 C 16.8 8.4, 17.5 9.8, 18 11 C 18.5 9.8, 19.2 8.4, 20.8 7.2 C 24.6 4.2, 30 6.2, 30.5 11.8 C 31 19.5, 20 26.5, 18 29 Z"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="wrap sm-join-waterline" data-pop>
            {state.step !== 'done' ? (
              <div
                className={`sm-join-form-shell${state.step === 'sending' ? ' is-sending' : ''}`}
                aria-hidden={state.step === 'sending' || undefined}
              >
                <div
                  ref={capsuleRef}
                  className={`sm-join-capsule${state.step === 'joining' ? ' is-loading' : ''}`}
                >
                  <form
                    onSubmit={submit}
                    className={state.step === 'joining' ? 'su-loading' : undefined}
                  >
                    <label htmlFor="email" className="sr">Email address</label>
                    <input
                      ref={input}
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      autoComplete="email"
                      readOnly={state.step === 'joining' || state.step === 'sending'}
                      tabIndex={state.step === 'sending' ? -1 : undefined}
                      onChange={() => {
                        if (state.step === 'form' && state.error) setState({ step: 'form' });
                      }}
                    />
                    <div className="hp" aria-hidden="true">
                      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                    </div>
                    <button
                      className="btn sm-join-btn"
                      type="submit"
                      aria-busy={state.step === 'joining'}
                      tabIndex={state.step === 'sending' ? -1 : undefined}
                    >
                      {state.step === 'joining' ? (
                        <>
                          <span>Joining…</span>
                          <span className="su-dots" aria-hidden="true"><i /><i /><i /></span>
                        </>
                      ) : (
                        'Join the Waitlist'
                      )}
                    </button>
                  </form>
                </div>
                {state.step === 'form' && state.error && (
                  <p className="su-err" role="alert">{state.error}</p>
                )}
                <p className="su-note">One email when Soothely launches. No spam, and we never share it.</p>
              </div>
            ) : (
              <div className="su-calm sm-join-done" role="status" tabIndex={-1} ref={card}>
                <p className="su-calm-h">Thank you for joining us. We&apos;ll be in touch with updates on Soothely.</p>
                <button
                  type="button"
                  className="su-again"
                  onClick={() => {
                    resetFx();
                    setState({ step: 'form' });
                    window.setTimeout(() => input.current?.focus(), 0);
                  }}
                >
                  Use a different email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
