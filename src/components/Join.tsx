'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { LEGAL_PAGES_LIVE } from '@/lib/seo';
import { Display } from './Display';
import { SketchShore } from './art/SketchShore';
import { SectionMeta } from './home/SectionMeta';

type State =
  | { step: 'form'; error?: string }
  | { step: 'joining'; email: string }
  | { step: 'sending'; email: string }
  | { step: 'done'; email: string };

const RIPPLE_COUNT = 4;
const DONE_WORDS = ['You’re', 'on', 'the', 'list!'];

/*
  Waitlist sign-up built around the hand-drawn shore sketch.
  Submits to POST /api/waitlist with a honeypot field, keeps form/joining/error/done
  states, dispatches `soothely:joined` on success, and plays a calm ~4.5s scene where
  the background wash lifts away, the shore sketch comes alive, the bottle sails to
  the rising sun, and the confirmation message writes itself above the horizon.
*/
export function Join({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
} = {}) {
  const [state, setState] = useState<State>({ step: 'form' });
  const [showHeart, setShowHeart] = useState(false);

  const washRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const formShellRef = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const doneHeadingRef = useRef<HTMLParagraphElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const doneLineRef = useRef<HTMLParagraphElement>(null);
  const doneBtnRef = useRef<HTMLButtonElement>(null);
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

    // Restore wash, meta, copy, and form shell without clearing ScrollTrigger reveal state.
    if (washRef.current) gsap.set(washRef.current, { opacity: 1, y: 0 });
    if (metaRef.current) gsap.set(metaRef.current, { opacity: 1, y: 0 });
    if (copyRef.current) gsap.set(copyRef.current, { opacity: 1, y: 0 });
    if (formShellRef.current) gsap.set(formShellRef.current, { opacity: 1, y: 0 });

    // Restore all animated shore SVG groups to their starting positions.
    const shoreSvg = shoreRef.current?.querySelector('svg');
    if (shoreSvg) {
      const animatedNodes = shoreSvg.querySelectorAll(
        '#shore-sun, #shore-sun-rays, .sm-shore-cloud, .sm-shore-bird, .sm-shore-water-line, .sm-shore-shimmer, .sm-shore-reeds',
      );
      if (animatedNodes.length) {
        gsap.set(animatedNodes, {
          clearProps: 'transform,opacity,strokeDasharray,strokeDashoffset',
        });
      }
    }

    // Reset bottle FX overlay.
    if (slipRef.current) gsap.set(slipRef.current, { clearProps: 'all', opacity: 0 });
    if (bottleRef.current) gsap.set(bottleRef.current, { clearProps: 'all', opacity: 0 });
    if (heartRef.current) gsap.set(heartRef.current, { clearProps: 'all', opacity: 0 });
    if (heartPathRef.current) gsap.set(heartPathRef.current, { clearProps: 'strokeDasharray,strokeDashoffset' });
    rippleRefs.current.forEach((el) => {
      if (el) gsap.set(el, { clearProps: 'all', opacity: 0 });
    });

    // Reset done-message animation props.
    if (doneHeadingRef.current) {
      const words = doneHeadingRef.current.querySelectorAll('.sm-join-done-w');
      if (words.length) gsap.set(words, { clearProps: 'transform,opacity' });
    }
    if (underlineRef.current) {
      gsap.set(underlineRef.current, { clearProps: 'strokeDasharray,strokeDashoffset,opacity' });
    }
    if (doneLineRef.current) gsap.set(doneLineRef.current, { clearProps: 'transform,opacity' });
    if (doneBtnRef.current) gsap.set(doneBtnRef.current, { clearProps: 'transform,opacity' });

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

  // Full ~4.5s after-sign-up sequence: wash leaves -> shore comes alive -> bottle sails -> message arrives.
  const sendingEmail = state.step === 'sending' ? state.email : '';
  useEffect(() => {
    if (state.step !== 'sending' || !sendingEmail) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = window.setTimeout(() => setState({ step: 'done', email: sendingEmail }), 0);
      return () => window.clearTimeout(t);
    }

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

    // Ensure the shore sketch finishes drawing in immediately if the user submitted right after scrolling in.
    const shoreSvg = shoreEl.querySelector<SVGSVGElement>('svg');
    shoreSvg?.dispatchEvent(new Event('sketch:complete'));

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

    const isNarrow = window.innerWidth <= 600;
    const sunX = offsetX + 866 * scale;
    const horizonY = offsetY + 300 * scale;
    const heartX = sunX;
    const heartY = Math.max(20, offsetY + (isNarrow ? 124 : 114) * scale);

    const startX = cRect.left - fxRect.left + cRect.width / 2;
    const startY = cRect.top - fxRect.top + Math.min(28, cRect.height * 0.45);
    const waterStartY = Math.max(
      horizonY + 12 * scale,
      Math.min(fxRect.height - 26, horizonY + 28 * scale),
    );
    const waterEndY = horizonY + 4 * scale;

    const bottleStartScale = isNarrow ? 0.84 : 1;
    const bottleEndScale = isNarrow ? 0.36 : 0.42;

    // Measure heart & underline path lengths for stroke draw-in.
    let heartLen = 64;
    try {
      heartLen = Math.max(1, heartPath.getTotalLength());
    } catch {
      heartLen = 64;
    }

    const underlineEl = underlineRef.current;
    let underlineLen = 316;
    if (underlineEl) {
      try {
        underlineLen = Math.max(1, underlineEl.getTotalLength());
      } catch {
        underlineLen = 316;
      }
      gsap.set(underlineEl, {
        strokeDasharray: underlineLen,
        strokeDashoffset: underlineLen,
        opacity: 0,
      });
    }

    const doneWords = doneHeadingRef.current
      ? Array.from(doneHeadingRef.current.querySelectorAll<HTMLElement>('.sm-join-done-w'))
      : [];
    if (doneWords.length) {
      gsap.set(doneWords, { opacity: 0, y: isNarrow ? 10 : 14 });
    }
    if (doneLineRef.current) {
      gsap.set(doneLineRef.current, { opacity: 0, y: isNarrow ? 8 : 10 });
    }
    if (doneBtnRef.current) {
      gsap.set(doneBtnRef.current, { opacity: 0, y: isNarrow ? 6 : 8 });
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

    // ------------------------------------------------------------
    // 1. Background wash, heading, paragraph & form leave (~0.7s)
    // ------------------------------------------------------------
    if (washRef.current) {
      tl.to(
        washRef.current,
        { y: isNarrow ? -28 : -48, opacity: 0, duration: 0.72, ease: 'power2.inOut' },
        0,
      );
    }
    if (metaRef.current) {
      tl.to(
        metaRef.current,
        { y: isNarrow ? -14 : -22, opacity: 0, duration: 0.58, ease: 'power2.out' },
        0,
      );
    }
    if (copyRef.current) {
      tl.to(
        copyRef.current,
        { y: isNarrow ? -18 : -28, opacity: 0, duration: 0.68, ease: 'power2.inOut' },
        0.02,
      );
    }
    if (formShellRef.current) {
      tl.to(
        formShellRef.current,
        { y: isNarrow ? -18 : -26, opacity: 0, duration: 0.64, ease: 'power2.inOut' },
        0.06,
      );
    }

    // ------------------------------------------------------------
    // 2. Existing message-in-a-bottle sequence (0.00s -> 3.48s)
    // ------------------------------------------------------------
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

    spawnRipple(tl, 0, 0.72, startX, waterStartY + 14 * bottleStartScale, 1.35, 1.05);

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

    const r1 = pointAt(0.28);
    const r2 = pointAt(0.56);
    const r3 = pointAt(0.8);
    spawnRipple(tl, 1, driftStart + 0.68, r1.x, r1.y + 10 * bottleStartScale, 1.15, 0.95);
    spawnRipple(tl, 2, driftStart + 1.38, r2.x, r2.y + 7 * bottleStartScale, 0.92, 0.9);
    spawnRipple(tl, 3, driftStart + 1.98, r3.x, r3.y + 5 * bottleStartScale, 0.72, 0.85);

    // ------------------------------------------------------------
    // 3. The shore sketch comes alive (settles & stops by ~4.5s)
    // ------------------------------------------------------------
    if (shoreSvg) {
      // Clouds drift slowly right (40–80px desktop, smaller on mobile) at slightly different speeds.
      const cloudSpecs = [
        { sel: '#shore-cloud-1', dx: isNarrow ? 34 : 68, start: 0.3, dur: 4.05 },
        { sel: '#shore-cloud-2', dx: isNarrow ? 22 : 44, start: 0.4, dur: 4.1 },
        { sel: '#shore-cloud-3', dx: isNarrow ? 38 : 78, start: 0.25, dur: 3.9 },
      ];
      for (const c of cloudSpecs) {
        const node = shoreSvg.querySelector<SVGElement>(c.sel);
        if (node) {
          tl.to(node, { x: c.dx, duration: c.dur, ease: 'sine.inOut' }, c.start);
        }
      }

      // Birds fly up and away to the top-right and fade out.
      const birdSpecs = [
        { sel: '#shore-bird-3', dx: isNarrow ? 56 : 105, dy: isNarrow ? -44 : -82, scale: 0.7, start: 0.45, dur: 2.6 },
        { sel: '#shore-bird-1', dx: isNarrow ? 62 : 115, dy: isNarrow ? -50 : -90, scale: 0.72, start: 0.55, dur: 2.9 },
        { sel: '#shore-bird-4', dx: isNarrow ? 68 : 128, dy: isNarrow ? -52 : -96, scale: 0.62, start: 0.62, dur: 2.85 },
        { sel: '#shore-bird-2', dx: isNarrow ? 74 : 140, dy: isNarrow ? -58 : -110, scale: 0.65, start: 0.72, dur: 2.7 },
      ];
      for (const b of birdSpecs) {
        const node = shoreSvg.querySelector<SVGElement>(b.sel);
        if (!node) continue;
        tl.to(
          node,
          { x: b.dx, y: b.dy, scale: b.scale, rotation: -6, transformOrigin: '50% 50%', duration: b.dur, ease: 'power1.inOut' },
          b.start,
        );
        tl.to(
          node,
          { opacity: 0, duration: b.dur * 0.45, ease: 'power1.in' },
          b.start + b.dur * 0.52,
        );
      }

      // Sun rises ~24px (16 on mobile) and its rays rotate gently ~12° (10° on mobile).
      const sunGroup = shoreSvg.querySelector<SVGGElement>('#shore-sun');
      if (sunGroup) {
        tl.to(
          sunGroup,
          { y: isNarrow ? -16 : -24, duration: 3.3, ease: 'power2.out' },
          0.55,
        );
      }
      const sunRays = shoreSvg.querySelector<SVGGElement>('#shore-sun-rays');
      if (sunRays) {
        tl.to(
          sunRays,
          { rotation: isNarrow ? 10 : 12, svgOrigin: '867 298', duration: 3.5, ease: 'sine.inOut' },
          0.65,
        );
      }

      // Water lines ripple (small horizontal sway + subtle dash offset) for 3s, then settle cleanly.
      const waterLines = Array.from(shoreSvg.querySelectorAll<SVGPathElement>('.sm-shore-water-line'));
      const waterSway = isNarrow ? 5 : 10;
      const waterStart = 0.65;
      waterLines.forEach((line, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        let len = 360;
        try {
          len = Math.max(40, line.getTotalLength());
        } catch {
          len = 360;
        }
        const seg = Math.max(48, Math.round(len * 0.28));
        const gap = Math.max(4, Math.round(len * 0.02));
        tl.set(line, { strokeDasharray: `${seg} ${gap}`, strokeDashoffset: 0 }, waterStart);
        tl.to(
          line,
          { x: dir * waterSway, strokeDashoffset: dir * -22, duration: 0.9, ease: 'sine.inOut' },
          waterStart,
        );
        tl.to(
          line,
          { x: dir * -waterSway * 0.75, strokeDashoffset: dir * 16, duration: 1.05, ease: 'sine.inOut' },
          waterStart + 0.9,
        );
        tl.to(
          line,
          { x: dir * waterSway * 0.35, strokeDashoffset: dir * -8, duration: 0.55, ease: 'sine.inOut' },
          waterStart + 1.95,
        );
        tl.to(
          line,
          { x: 0, strokeDashoffset: 0, duration: 0.5, ease: 'sine.out' },
          waterStart + 2.5,
        );
        tl.set(line, { clearProps: 'strokeDasharray,strokeDashoffset' }, waterStart + 3.02);
      });

      const shimmer = shoreSvg.querySelector<SVGPathElement>('.sm-shore-shimmer');
      if (shimmer) {
        const shimX = isNarrow ? 3 : 6;
        tl.to(shimmer, { x: shimX, duration: 0.95, ease: 'sine.inOut' }, waterStart + 0.08);
        tl.to(shimmer, { x: -shimX * 0.8, duration: 1.05, ease: 'sine.inOut' }, waterStart + 1.03);
        tl.to(shimmer, { x: 0, duration: 0.9, ease: 'sine.out' }, waterStart + 2.08);
      }

      // Reeds sway once left-right from their base, then settle.
      const leftReeds = shoreSvg.querySelector<SVGGElement>('#shore-reeds-left');
      if (leftReeds) {
        const a = isNarrow ? 3 : 5;
        tl.to(leftReeds, { rotation: -a, svgOrigin: '112 418', duration: 0.75, ease: 'sine.inOut' }, 0.7);
        tl.to(leftReeds, { rotation: a * 0.8, svgOrigin: '112 418', duration: 0.95, ease: 'sine.inOut' }, 1.45);
        tl.to(leftReeds, { rotation: 0, svgOrigin: '112 418', duration: 0.8, ease: 'sine.out' }, 2.4);
      }
      const rightReeds = shoreSvg.querySelector<SVGGElement>('#shore-reeds-right');
      if (rightReeds) {
        const a = isNarrow ? 2.6 : 4.5;
        tl.to(rightReeds, { rotation: -a, svgOrigin: '1318 418', duration: 0.75, ease: 'sine.inOut' }, 0.84);
        tl.to(rightReeds, { rotation: a * 0.82, svgOrigin: '1318 418', duration: 0.95, ease: 'sine.inOut' }, 1.59);
        tl.to(rightReeds, { rotation: 0, svgOrigin: '1318 418', duration: 0.8, ease: 'sine.out' }, 2.54);
      }
    }

    // ------------------------------------------------------------
    // 4. Heart draws above the sun & confirmation message writes in
    // ------------------------------------------------------------
    const heartAt = driftStart + driftDuration - 0.18;
    tl.call(() => setShowHeart(true), undefined, heartAt);
    tl.to(heartEl, { opacity: 1, scale: 1, duration: 0.34, ease: 'power2.out' }, heartAt);
    tl.to(heartPath, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, heartAt);

    if (doneWords.length) {
      tl.to(
        doneWords,
        { opacity: 1, y: 0, duration: 0.42, stagger: 0.085, ease: 'power3.out' },
        3.4,
      );
    }
    if (underlineEl) {
      tl.set(underlineEl, { opacity: 1 }, 3.82);
      tl.to(
        underlineEl,
        { strokeDashoffset: 0, duration: 0.44, ease: 'power2.out' },
        3.82,
      );
    }
    if (doneLineRef.current) {
      tl.to(
        doneLineRef.current,
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        3.98,
      );
    }
    if (doneBtnRef.current) {
      tl.to(
        doneBtnRef.current,
        { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' },
        4.16,
      );
    }

    tl.call(() => {
      gsap.set(heartEl, { opacity: 1, scale: 1 });
      gsap.set(heartPath, { strokeDashoffset: 0 });
      if (doneWords.length) gsap.set(doneWords, { opacity: 1, y: 0 });
      if (underlineEl) gsap.set(underlineEl, { opacity: 1, strokeDashoffset: 0 });
      if (doneLineRef.current) gsap.set(doneLineRef.current, { opacity: 1, y: 0 });
      if (doneBtnRef.current) gsap.set(doneBtnRef.current, { opacity: 1, y: 0 });
      setState({ step: 'done', email: sendingEmail });
    }, undefined, 4.54);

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

  const isSending = state.step === 'sending';
  const isDone = state.step === 'done';

  return (
    <section
      className={`cta sm-join${isSending ? ' is-sending' : ''}${isDone ? ' is-done' : ''}`}
      id="join"
      aria-labelledby="join-h"
      data-roam="wave"
      data-roam-anchor=".sm-join-horizon-stage"
      data-roam-at="0.5,0.74"
      data-roam-say="Take a breath. I’ll be here."
    >
      <div className="sm-join-wash" ref={washRef} aria-hidden="true" />

      <div className="wrap sm-join-meta" ref={metaRef} aria-hidden={isDone || undefined}>
        <SectionMeta label="Join the waitlist" />
      </div>

      <div className="sm-join-stage">
        <div className="sm-join-sky">
          <div className="wrap sm-join-copy" ref={copyRef} aria-hidden={isSending || isDone || undefined}>
            <Display
              as={headingAs}
              id="join-h"
              className="display sm-h2"
              parts={['Be among the first to try Soothely.']}
            />
            <p className="sm-body" data-reveal>
              Leave your email address and we’ll let you know when Soothely is ready.
            </p>
          </div>

          {(isSending || isDone) && (
            <div className="wrap sm-join-done-wrap">
              <div
                className="sm-join-done"
                role={isDone ? 'status' : undefined}
                aria-hidden={isSending || undefined}
                tabIndex={isDone ? -1 : undefined}
                ref={card}
              >
                <p
                  className="sm-join-done-h display"
                  ref={doneHeadingRef}
                  aria-label="You’re on the list!"
                >
                  {DONE_WORDS.map((word, i) => (
                    <span key={i} className="sm-join-done-w" aria-hidden="true">
                      {word}
                      {i < DONE_WORDS.length - 1 ? '\u00a0' : ''}
                    </span>
                  ))}
                </p>
                <svg
                  className="sm-join-done-ul"
                  viewBox="0 0 320 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    ref={underlineRef}
                    d="M 4 9 C 68 4, 152 12, 232 6 C 266 4, 294 8, 316 5"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="sm-join-done-p" ref={doneLineRef}>
                  We’ll be in touch when Soothely is ready. Until then, remember to take a moment for yourself.
                </p>
                <button
                  type="button"
                  className="su-again sm-join-again"
                  ref={doneBtnRef}
                  tabIndex={isDone ? undefined : -1}
                  onClick={() => {
                    resetFx();
                    setState({ step: 'form' });
                    window.setTimeout(() => input.current?.focus(), 0);
                  }}
                >
                  Use a different email
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="sm-join-horizon-stage">
          <div className="sm-join-shore" ref={shoreRef} aria-hidden="true">
            <SketchShore className="sm-sketch-shore" />
          </div>

          <div className="sm-join-fx" ref={fxRef} aria-hidden="true">
            {/* Folding email paper slip */}
            <span className="sm-note-slip" ref={slipRef}>
              {isSending ? state.email : ''}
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
            <div
              ref={formShellRef}
              className={`sm-join-form-shell${isSending ? ' is-sending' : ''}${isDone ? ' is-done' : ''}`}
              aria-hidden={isSending || isDone || undefined}
            >
              <label htmlFor="email" className="sm-join-label">Email address</label>
              <div
                ref={capsuleRef}
                className={`sm-join-capsule${state.step === 'joining' ? ' is-loading' : ''}`}
              >
                <form
                  onSubmit={submit}
                  className={state.step === 'joining' ? 'su-loading' : undefined}
                >
                  <input
                    ref={input}
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    autoComplete="email"
                    readOnly={state.step === 'joining' || isSending || isDone}
                    tabIndex={isSending || isDone ? -1 : undefined}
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
                    tabIndex={isSending || isDone ? -1 : undefined}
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
              <p className="su-note">
                We’ll only use your email to send you updates about Soothely.
                {LEGAL_PAGES_LIVE && (
                  <>
                    {' '}Read our <Link href="/privacy" tabIndex={isSending || isDone ? -1 : undefined}>Privacy Policy</Link>.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
