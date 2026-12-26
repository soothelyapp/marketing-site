'use client';

import { useEffect, useRef } from 'react';

type Shape = { w: number; h: number; cx: number; r: number; turns: number; points: number };

const WIDE: Shape = { w: 1440, h: 236, cx: 250, r: 86, turns: 27, points: 1100 };
const NARROW: Shape = { w: 390, h: 200, cx: 104, r: 66, turns: 17, points: 700 };

const ease = (from: number, to: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return k * k * (3 - 2 * k);
};

// One pen going round and round. While it stays put the loops pile up into a tangle; once it starts
// moving right and the loops flatten, the same motion draws a sound wave that gets calmer.
function draw({ w, h, cx, r, turns, points }: Shape, t: number) {
  let d = '';
  for (let i = 0; i <= points; i++) {
    const u = i / points;
    const a = u * turns * Math.PI * 2 + 2.2;
    const spin = a - t * 0.55;
    const calm = ease(0.34, 0.62, u);
    const loose = 1 - calm;
    const travel = Math.pow(Math.max(0, (u - 0.36) / 0.64), 1.7);
    const wobble = 1 + 0.16 * Math.sin(a * 0.37 + 1) + 0.1 * Math.sin(a * 0.71);
    const loud = (0.5 + 0.5 * Math.sin(u * 40 - t * 0.35)) * (1 - ease(0.72, 1, u));
    const x = cx + travel * (w - cx + 40) + loose * r * (wobble * Math.cos(spin) + 0.16 * Math.sin(a * 0.23));
    const y = h / 2 + r * ((loose * wobble + calm * (0.16 + 0.5 * loud)) * Math.sin(spin) + loose * 0.14 * Math.cos(a * 0.31));
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const START = [draw(WIDE, 0), draw(NARROW, 0)];

// Hero art: a tangled feeling unwinding into calm audio. Moves only while it is on screen.
export function HeroWave() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const [wide, narrow] = [...el.querySelectorAll('path')];
    const small = window.matchMedia('(max-width: 760px)');
    let raf = 0;
    let last = 0;
    let t = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 30) return;
      t += Math.min(now - last, 60) / 1000;
      last = now;
      if (small.matches) narrow.setAttribute('d', draw(NARROW, t));
      else wide.setAttribute('d', draw(WIDE, t));
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hw" ref={ref} aria-hidden="true">
      <svg className="hw-wide" viewBox={`0 0 ${WIDE.w} ${WIDE.h}`} fill="none"><path d={START[0]} /></svg>
      <svg className="hw-narrow" viewBox={`0 0 ${NARROW.w} ${NARROW.h}`} fill="none"><path d={START[1]} /></svg>
    </div>
  );
}
