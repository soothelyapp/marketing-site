'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { isChristmas } from '@/lib/christmas';

const START_MS = 800;
const SNOW_MS = 30_000;
const FADE_MS = 2_500;

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makeFlakes(): CSSProperties[] {
  return Array.from({ length: window.innerWidth < 700 ? 22 : 40 }, () => {
    const size = between(4, 8);
    return {
      left: `${between(0, 100)}%`,
      width: size,
      height: size,
      opacity: between(0.5, 0.95),
      animationDuration: `${between(8, 14)}s`,
      animationDelay: `${between(0, 9)}s`,
      '--sway': `${between(-40, 40)}px`,
    } as CSSProperties;
  });
}

/* A light snowfall for the first 30 seconds of a visit. Skipped for reduced motion. */
export function Snow() {
  const [flakes, setFlakes] = useState<CSSProperties[]>([]);
  const [ending, setEnding] = useState(false);

  useEffect(() => {
    if (!isChristmas() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = [
      setTimeout(() => setFlakes(makeFlakes()), START_MS),
      setTimeout(() => setEnding(true), START_MS + SNOW_MS - FADE_MS),
      setTimeout(() => setFlakes([]), START_MS + SNOW_MS),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!flakes.length) return null;
  return (
    <div className="snow" data-ending={ending || undefined} aria-hidden="true">
      {flakes.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
