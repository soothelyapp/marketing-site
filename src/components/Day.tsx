'use client';

import { useEffect, useRef, useState } from 'react';
import { Display } from './Display';
import { MOMENTS } from '@/content/home';

// The app's scenes: dawn, day, late afternoon, evening, night. The sun or moon moves along one arc.
const SKY = [
  { s1: '#FEA77A', s2: '#F7E3D3', orb: '#FFD7B8', x: 12, y: 62, h1: '#E8A58A', h2: '#C98A78', ink: '#161E33', stars: 0 },
  { s1: '#B9CBE0', s2: '#EEF1F4', orb: '#FFF1DE', x: 34, y: 16, h1: '#AFC2D6', h2: '#93A9C0', ink: '#161E33', stars: 0 },
  { s1: '#FEA77A', s2: '#B9A7D0', orb: '#FFC59E', x: 66, y: 38, h1: '#D98C7A', h2: '#8E7FB0', ink: '#161E33', stars: 0 },
  { s1: '#26243F', s2: '#3A3560', orb: '#FFE3CC', x: 80, y: 30, h1: '#33304F', h2: '#26243F', ink: '#F7F1E5', stars: 0.55 },
  { s1: '#0E1424', s2: '#1B2440', orb: '#FFE3CC', x: 52, y: 14, h1: '#1B2440', h2: '#121A2E', ink: '#F7F1E5', stars: 1 },
];

// Fixed star field (same on server and client).
const STARS = Array.from({ length: 44 }, (_, i) => ({ l: (i * 37.7) % 100, t: ((i * 53.3) % 58) + 2, d: (i % 5) * 0.6 }));

const STEP_MS = 5200;

/*
  A day with Soothely. One wide sky; tap a moment (or let it play) and the sky, the light and the
  copy move to that time of day. Plays on its own only while on screen, stops once someone taps,
  and never plays with reduced motion.
*/
export function Day() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setI((n) => (n + 1) % MOMENTS.length), STEP_MS);
    }, { threshold: 0.45 });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [auto]);

  const S = SKY[i];
  const m = MOMENTS[i];
  const skyVars = { '--s1': S.s1, '--s2': S.s2, '--h1': S.h1, '--h2': S.h2, '--sky-ink': S.ink, '--orb': S.orb } as React.CSSProperties;

  return (
    <section ref={root} className="sec day" id="day" aria-labelledby="day-h" data-roam="day" data-roam-anchor=".sky" data-roam-at="0.94,1,0,6">
      <div className="wrap">
        <div className="sec-head"><div className="eyebrow">A day with Soothely</div><Display id="day-h" className="display h2" parts={['There for the whole day, and the ', ['long'], ' night.']} /></div>
        <div className="sky" style={skyVars}>
          <div className="sky-grad" />
          {STARS.map((s, k) => (
            <i key={k} className="sky-star" style={{ left: `${s.l}%`, top: `${s.t}%`, opacity: S.stars * (0.4 + (k % 3) * 0.3), transitionDelay: `${s.d * 0.2}s` }} />
          ))}
          <div className="sky-orb" style={{ left: `${S.x}%`, top: `${S.y}%` }} />
          <svg className="sky-hill" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path className="h1" d="M0 120 C180 50 360 60 560 118 C740 170 920 80 1200 70 V220 H0Z" />
            <path className="h2" d="M0 170 C220 120 460 140 640 168 C820 196 1000 150 1200 144 V220 H0Z" />
          </svg>
          <div className="sky-copy" aria-live="polite" key={i}>
            <div className="sky-time">{m.time}</div>
            <div className="sky-label">{m.label}</div>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </div>
        </div>
        <div className="day-tabs" role="tablist" aria-label="Times of day">
          {MOMENTS.map((x, k) => (
            <button key={x.time} type="button" role="tab" aria-selected={k === i} className="day-tab" onClick={() => { setAuto(false); setI(k); }}>
              <span className="t">{x.time}</span>
              <b>{x.title}</b>
              {auto && k === i ? <span className="day-fill" style={{ animationDuration: `${STEP_MS}ms` }} /> : null}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
