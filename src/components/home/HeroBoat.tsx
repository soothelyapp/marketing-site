'use client';

import { useSyncExternalStore } from 'react';
import { isChristmas } from '@/lib/christmas';

const never = () => () => {};

// Hero art: Soothe listening in a paper boat, sailing on the hero's own sea.
// Wears the Santa hat on the same days as the corner turtle, which steps aside while this one
// is on screen (data-roam-twin, see lib/roam.ts).
export function HeroBoat() {
  const hat = useSyncExternalStore(never, isChristmas, () => false);
  return (
    <div className="hb hero-art">
      <svg className="hb-sky" viewBox="0 0 500 480" fill="none" aria-hidden="true">
        <path className="hb-moon" d="M92 28a62 62 0 1 0 60 92A74 74 0 0 1 92 28z" />
        <path className="hb-star" d="M404 60l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM216 40l3.500 9 9 3.500-9 3.500-3.500 9-3.500-9-9-3.500 9-3.500zM462 168l3.500 9 9 3.500-9 3.500-3.500 9-3.500-9-9-3.500 9-3.500z" />
      </svg>
      <div className="hb-boat">
        <svg className="hb-back" viewBox="0 0 500 400" aria-hidden="true">
          <path d="M250 38L112 320h276z" fill="#E8DDC9" stroke="#161E33" strokeWidth="8" strokeLinejoin="round" />
          <path d="M250 38v282h138z" fill="#D9CCB4" stroke="#161E33" strokeWidth="8" strokeLinejoin="round" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would rasterise it */}
        <img data-roam-twin src={hat ? '/brand/sooth-listen-xmas.svg' : '/brand/sooth-listen.svg'} alt="Soothe the turtle wearing headphones in a paper boat" width={1384} height={hat ? 1047 : 823} />
        <svg className="hb-front" viewBox="0 0 500 400" aria-hidden="true">
          <path d="M22 238l112 142h232l112-142-120 50H142z" fill="#F7F1E5" stroke="#161E33" strokeWidth="8" strokeLinejoin="round" />
          <path d="M22 238l228 142 228-142-112 142H134z" fill="#E8DDC9" stroke="#161E33" strokeWidth="8" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
