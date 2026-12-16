'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Display } from './Display';
import { MOMENTS } from '@/content/home';

gsap.registerPlugin(useGSAP);

const STEP_MS = 4000;

// The app's scenes: dawn, day, late afternoon, evening, night.
const SKY = [
  { s1: '#FEA77A', s2: '#F7E3D3', orb: '#FFD7B8', sunX: 14, sunY: 62, sunAlpha: 1, sunScale: 0.95, moonX: 72, moonY: 44, moonAlpha: 0, moonScale: 0.85, h1: '#E8A58A', h2: '#C98A78', ink: '#161E33', stars: 0 },
  { s1: '#B9CBE0', s2: '#EEF1F4', orb: '#FFF1DE', sunX: 44, sunY: 16, sunAlpha: 1, sunScale: 1, moonX: 72, moonY: 44, moonAlpha: 0, moonScale: 0.85, h1: '#AFC2D6', h2: '#93A9C0', ink: '#161E33', stars: 0 },
  { s1: '#FEA77A', s2: '#B9A7D0', orb: '#FFC59E', sunX: 72, sunY: 38, sunAlpha: 1, sunScale: 1, moonX: 72, moonY: 44, moonAlpha: 0, moonScale: 0.85, h1: '#D98C7A', h2: '#8E7FB0', ink: '#161E33', stars: 0 },
  { s1: '#26243F', s2: '#3A3560', orb: '#FFE3CC', sunX: 90, sunY: 76, sunAlpha: 0, sunScale: 0.85, moonX: 66, moonY: 26, moonAlpha: 0.65, moonScale: 0.94, h1: '#33304F', h2: '#26243F', ink: '#F7F1E5', stars: 0.55 },
  { s1: '#0E1424', s2: '#1B2440', orb: '#FFE3CC', sunX: 96, sunY: 88, sunAlpha: 0, sunScale: 0.85, moonX: 52, moonY: 14, moonAlpha: 1, moonScale: 1, h1: '#1B2440', h2: '#121A2E', ink: '#F7F1E5', stars: 1 },
];

// Fixed star field (same on server and client).
const STARS = Array.from({ length: 44 }, (_, i) => ({ l: (i * 37.7) % 100, t: ((i * 53.3) % 58) + 2, b: 0.4 + (i % 3) * 0.3 }));

const HILLS_H1 = 'M0 120 C180 50 360 60 560 118 C740 170 920 80 1200 70 V220 H0Z';
const HILLS_H2 = 'M0 170 C220 120 460 140 640 168 C820 196 1000 150 1200 144 V220 H0Z';

/*
  A day with Soothely. One full-viewport frame that auto-plays through the day's moments every
  4 s while at least 40% in view, tweening sky colours, hills, sun, moon and stars while the
  moment copy crossfades in place. A Pause/Play button lets anyone stop or resume; with reduced
  motion it starts on morning with no auto-play and Play steps one moment per click.
*/
export function Day({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  const root = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const hillRef = useRef<SVGSVGElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prevIndex = useRef(0);
  const mounted = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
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

  useEffect(() => {
    if (reduced || paused || !inView) return;
    const id = window.setTimeout(() => {
      setIndex((cur) => (cur + 1) % MOMENTS.length);
    }, STEP_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, inView, reduced]);

  useGSAP(() => {
    const sky = skyRef.current;
    const track = trackRef.current;
    if (!sky || !track) return;

    const panels = gsap.utils.toArray<HTMLElement>('.day-panel', track);
    const n = panels.length;
    if (!n) return;

    const S = SKY[index];
    const prev = prevIndex.current;

    if (!mounted.current || reduced || prev === index) {
      mounted.current = true;
      prevIndex.current = index;
      gsap.killTweensOf([sky, starsRef.current, sunRef.current, moonRef.current, hillRef.current, progressRef.current]);
      gsap.set(sky, {
        '--s1': S.s1,
        '--s2': S.s2,
        '--h1': S.h1,
        '--h2': S.h2,
        '--orb': S.orb,
        '--sky-ink': S.ink,
      });
      if (starsRef.current) gsap.set(starsRef.current, { autoAlpha: S.stars });
      if (sunRef.current) gsap.set(sunRef.current, { left: `${S.sunX}%`, top: `${S.sunY}%`, autoAlpha: S.sunAlpha, scale: S.sunScale });
      if (moonRef.current) gsap.set(moonRef.current, { left: `${S.moonX}%`, top: `${S.moonY}%`, autoAlpha: S.moonAlpha, scale: S.moonScale });
      if (hillRef.current) gsap.set(hillRef.current, { xPercent: -(index * 3) });
      if (progressRef.current) gsap.set(progressRef.current, { scaleX: (index + 1) / n });

      panels.forEach((panel, k) => {
        const lines = gsap.utils.toArray<HTMLElement>('.sky-time, .sky-label, h3, p', panel);
        gsap.killTweensOf(lines);
        gsap.set(panel, { autoAlpha: k === index ? 1 : 0 });
        gsap.set(lines, k === index ? { autoAlpha: 1, y: 0 } : { autoAlpha: 0, y: 16 });
      });
      return;
    }

    prevIndex.current = index;

    gsap.to(sky, {
      '--s1': S.s1,
      '--s2': S.s2,
      '--h1': S.h1,
      '--h2': S.h2,
      '--orb': S.orb,
      '--sky-ink': S.ink,
      duration: 1.2,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });
    if (starsRef.current) {
      gsap.to(starsRef.current, { autoAlpha: S.stars, duration: 1.2, ease: 'power2.inOut', overwrite: 'auto' });
    }
    if (sunRef.current) {
      gsap.to(sunRef.current, {
        left: `${S.sunX}%`,
        top: `${S.sunY}%`,
        autoAlpha: S.sunAlpha,
        scale: S.sunScale,
        duration: 1.2,
        ease: 'power2.inOut',
        overwrite: 'auto',
      });
    }
    if (moonRef.current) {
      gsap.to(moonRef.current, {
        left: `${S.moonX}%`,
        top: `${S.moonY}%`,
        autoAlpha: S.moonAlpha,
        scale: S.moonScale,
        duration: 1.2,
        ease: 'power2.inOut',
        overwrite: 'auto',
      });
    }
    if (hillRef.current) {
      gsap.to(hillRef.current, { xPercent: -(index * 3), duration: 1.2, ease: 'power2.inOut', overwrite: 'auto' });
    }
    if (progressRef.current) {
      gsap.to(progressRef.current, { scaleX: (index + 1) / n, duration: 1.2, ease: 'power2.inOut', overwrite: 'auto' });
    }

    panels.forEach((panel, k) => {
      const lines = gsap.utils.toArray<HTMLElement>('.sky-time, .sky-label, h3, p', panel);
      gsap.killTweensOf([panel, ...lines]);
      if (k === prev) {
        gsap.to(lines, {
          autoAlpha: 0,
          y: -14,
          duration: 0.4,
          stagger: 0.025,
          ease: 'power2.in',
          onComplete: () => { gsap.set(panel, { autoAlpha: 0 }); },
        });
      } else if (k === index) {
        gsap.set(panel, { autoAlpha: 1 });
        gsap.fromTo(
          lines,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.65, delay: 0.2, stagger: 0.04, ease: 'power2.out' },
        );
      } else {
        gsap.set(panel, { autoAlpha: 0 });
        gsap.set(lines, { autoAlpha: 0, y: 16 });
      }
    });
  }, { scope: root, dependencies: [index, reduced] });

  return (
    <section ref={root} className="sec day" id="day" aria-labelledby="day-h" data-roam="day" data-roam-anchor=".sky" data-roam-at="0.94,1,0,6">
      <div className="day-pin">
        <div ref={skyRef} className="sky">
          <div className="day-head">
            <div className="sec-head">
              <div className="eyebrow">A day with Soothely</div>
              <Display as={headingAs} id="day-h" className="display h2" parts={['There for the whole day, and the ', ['long'], ' night.']} />
            </div>
          </div>
          <div className="sky-grad" aria-hidden="true" />
          <div ref={starsRef} className="sky-stars" aria-hidden="true">
            {STARS.map((s, k) => (
              <i key={k} className="sky-star" style={{ left: `${s.l}%`, top: `${s.t}%`, opacity: s.b }} />
            ))}
          </div>
          <div ref={sunRef} className="sky-orb" aria-hidden="true" />
          <div ref={moonRef} className="sky-moon" aria-hidden="true">
            <svg viewBox="0 0 100 100" width="100" height="100">
              <path d="M61.6 18.1 A34 34 0 1 0 81.9 61.6 A28 28 0 0 1 61.6 18.1 Z" fill="#FFE3CC" />
            </svg>
          </div>
          <svg ref={hillRef} className="sky-hill" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path className="h1" d={HILLS_H1} />
            <path className="h2" d={HILLS_H2} />
          </svg>
          <div ref={trackRef} className="day-track">
            {MOMENTS.map((m, k) => (
              <article key={m.time} className={`day-panel${k === index ? ' on' : ''}`} aria-hidden={k !== index}>
                <div className="sky-copy">
                  <div className="sky-time">{m.time}</div>
                  <div className="sky-label">{m.label}</div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="day-controls">
            <span className="day-status">{MOMENTS[index].label} · {index + 1} of {MOMENTS.length}</span>
            <button
              type="button"
              className="day-toggle"
              aria-pressed={reduced ? false : paused}
              onClick={() => {
                if (reduced) {
                  setIndex((cur) => (cur + 1) % MOMENTS.length);
                } else {
                  setPaused((p) => !p);
                }
              }}
            >
              {reduced || paused ? 'Play' : 'Pause'}
            </button>
          </div>
          <div className="day-progress" aria-hidden="true">
            <div ref={progressRef} className="day-progress-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
