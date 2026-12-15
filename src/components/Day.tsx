'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Display } from './Display';
import { MOMENTS } from '@/content/home';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The app's scenes: dawn, day, late afternoon, evening, night.
const SKY = [
  { s1: '#FEA77A', s2: '#F7E3D3', orb: '#FFD7B8', sunX: 14, sunY: 62, h1: '#E8A58A', h2: '#C98A78', ink: '#161E33', stars: 0 },
  { s1: '#B9CBE0', s2: '#EEF1F4', orb: '#FFF1DE', sunX: 44, sunY: 16, h1: '#AFC2D6', h2: '#93A9C0', ink: '#161E33', stars: 0 },
  { s1: '#FEA77A', s2: '#B9A7D0', orb: '#FFC59E', sunX: 72, sunY: 38, h1: '#D98C7A', h2: '#8E7FB0', ink: '#161E33', stars: 0 },
  { s1: '#26243F', s2: '#3A3560', orb: '#FFE3CC', sunX: 90, sunY: 76, h1: '#33304F', h2: '#26243F', ink: '#F7F1E5', stars: 0.55 },
  { s1: '#0E1424', s2: '#1B2440', orb: '#FFE3CC', sunX: 96, sunY: 88, h1: '#1B2440', h2: '#121A2E', ink: '#F7F1E5', stars: 1 },
];

// Fixed star field (same on server and client).
const STARS = Array.from({ length: 44 }, (_, i) => ({ l: (i * 37.7) % 100, t: ((i * 53.3) % 58) + 2, b: 0.4 + (i % 3) * 0.3 }));

const HILLS_H1 = 'M0 120 C180 50 360 60 560 118 C740 170 920 80 1200 70 V220 H0Z';
const HILLS_H2 = 'M0 170 C220 120 460 140 640 168 C820 196 1000 150 1200 144 V220 H0Z';

/*
  A day with Soothely. With motion on, the section pins for the full screen and scrolling drives a
  single continuous timeline: five moments travel sideways across the sky while the sky colours,
  hills, sun, moon and stars shift smoothly from morning to night. Reduced motion renders a simple
  vertical list with each moment's own sky colours.
*/
export function Day({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  const root = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const hillRef = useRef<SVGSVGElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = root.current;
      const sky = skyRef.current;
      const track = trackRef.current;
      if (!el || !sky || !track) return;

      const panels = gsap.utils.toArray<HTMLElement>('.day-panel', track);
      const n = panels.length;
      if (n < 2) return;

      gsap.set(sky, {
        '--s1': SKY[0].s1,
        '--s2': SKY[0].s2,
        '--h1': SKY[0].h1,
        '--h2': SKY[0].h2,
        '--orb': SKY[0].orb,
        '--sky-ink': SKY[0].ink,
      });
      if (starsRef.current) gsap.set(starsRef.current, { autoAlpha: 0 });
      if (sunRef.current) gsap.set(sunRef.current, { left: `${SKY[0].sunX}%`, top: `${SKY[0].sunY}%`, autoAlpha: 1, scale: 0.95 });
      if (moonRef.current) gsap.set(moonRef.current, { left: '72%', top: '44%', autoAlpha: 0, scale: 0.85 });
      if (progressRef.current) gsap.set(progressRef.current, { scaleX: 0 });

      panels.forEach((panel, k) => {
        const lines = gsap.utils.toArray<HTMLElement>('.sky-time, .sky-label, h3, p', panel);
        gsap.set(lines, k === 0 ? { autoAlpha: 1, y: 0 } : { autoAlpha: 0, y: 26 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${Math.round(Math.max(window.innerHeight * 2.6, Math.min(window.innerWidth * (n - 1), window.innerHeight * 4)))}`,
          pin: '.day-pin',
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });

      tl.to(track, { xPercent: -((n - 1) / n) * 100, ease: 'none', duration: n - 1 }, 0);
      if (progressRef.current) tl.to(progressRef.current, { scaleX: 1, ease: 'none', duration: n - 1 }, 0);
      if (hillRef.current) tl.to(hillRef.current, { xPercent: -12, ease: 'none', duration: n - 1 }, 0);

      for (let i = 1; i < n; i++) {
        tl.to(sky, {
          '--s1': SKY[i].s1,
          '--s2': SKY[i].s2,
          '--h1': SKY[i].h1,
          '--h2': SKY[i].h2,
          '--orb': SKY[i].orb,
          '--sky-ink': SKY[i].ink,
          ease: 'none',
          duration: 1,
        }, i - 1);
      }

      if (sunRef.current) {
        const sun = sunRef.current;
        tl.to(sun, { left: `${SKY[1].sunX}%`, scale: 1, ease: 'none', duration: 1 }, 0)
          .to(sun, { top: `${SKY[1].sunY}%`, ease: 'sine.out', duration: 1 }, 0)
          .to(sun, { left: `${SKY[2].sunX}%`, ease: 'none', duration: 1 }, 1)
          .to(sun, { top: `${SKY[2].sunY}%`, ease: 'sine.in', duration: 1 }, 1)
          .to(sun, { left: `${SKY[3].sunX}%`, scale: 0.85, ease: 'none', duration: 1 }, 2)
          .to(sun, { top: `${SKY[3].sunY}%`, ease: 'sine.in', duration: 1 }, 2)
          .to(sun, { autoAlpha: 0, ease: 'power1.in', duration: 0.65 }, 2.25);
      }

      if (starsRef.current) {
        tl.to(starsRef.current, { autoAlpha: SKY[3].stars, ease: 'sine.inOut', duration: 0.8 }, 2.2)
          .to(starsRef.current, { autoAlpha: SKY[4].stars, ease: 'none', duration: 1 }, 3);
      }

      if (moonRef.current) {
        tl.to(moonRef.current, { left: '66%', top: '26%', autoAlpha: 0.65, scale: 0.94, ease: 'sine.out', duration: 0.8 }, 2.2)
          .to(moonRef.current, { left: '52%', top: '14%', autoAlpha: 1, scale: 1, ease: 'sine.out', duration: 1 }, 3);
      }

      panels.forEach((panel, k) => {
        const lines = gsap.utils.toArray<HTMLElement>('.sky-time, .sky-label, h3, p', panel);
        if (k > 0) {
          tl.to(lines, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.045, ease: 'power2.out' }, k - 0.7);
        }
        if (k < n - 1) {
          tl.to(lines, { autoAlpha: 0, y: -16, duration: 0.45, stagger: 0.03, ease: 'power2.in' }, k + 0.2);
        }
      });

      const raf = requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(raf);
      };
    });
  }, { scope: root });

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
            {MOMENTS.map((m, k) => {
              const S = SKY[k];
              const panelVars = {
                '--p-s1': S.s1,
                '--p-s2': S.s2,
                '--p-h1': S.h1,
                '--p-h2': S.h2,
                color: S.ink,
              } as React.CSSProperties;
              return (
                <article key={m.time} className="day-panel" style={panelVars}>
                  <div className="day-panel-bg" aria-hidden="true">
                    <svg className="sky-hill" viewBox="0 0 1200 220" preserveAspectRatio="none">
                      <path className="h1" d={HILLS_H1} />
                      <path className="h2" d={HILLS_H2} />
                    </svg>
                  </div>
                  <div className="sky-copy">
                    <div className="sky-time">{m.time}</div>
                    <div className="sky-label">{m.label}</div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="day-progress" aria-hidden="true">
            <div ref={progressRef} className="day-progress-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
