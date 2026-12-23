'use client';

import { useSketchDraw } from './useSketchDraw';

type Props = {
  className?: string;
};

// Pencil-style lighthouse on rocks with calm water, matching the other sketches.
// The lantern's beam sweeps slowly from side to side (the app's "the lighthouse is always on").
// Decorative only; the beam stops under reduced motion.
export function SketchLighthouse({ className }: Props) {
  const ref = useSketchDraw();
  const cls = className ? `sm-sketch sm-sketch-lighthouse ${className}` : 'sm-sketch sm-sketch-lighthouse';
  const line = { className: 'sm-sketch-line', pathLength: 1, strokeWidth: 1.4, vectorEffect: 'non-scaling-stroke' as const };
  const late = { ...line, className: 'sm-sketch-line sm-sketch-line--late' };
  const hatch = { ...line, className: 'sm-sketch-line sm-sketch-line--hatch', strokeWidth: 1 };

  return (
    <svg ref={ref} className={cls} viewBox="0 0 420 620" fill="none" aria-hidden="true">
      <defs>
        <filter id="pencil-lighthouse" filterUnits="userSpaceOnUse" x="-20" y="-20" width="460" height="660" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="17" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <linearGradient id="lh-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0.42" />
          <stop offset="1" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lh-beam-l" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0.42" />
          <stop offset="1" stopColor="var(--sm-beam, #FEA77A)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* The sweeping beam: two soft cones from the lantern, behind the drawing */}
      <g className="sm-lh-beam" style={{ transformOrigin: '210px 118px' }}>
        <path d="M 210 118 L 420 70 L 420 166 Z" fill="url(#lh-beam)" />
        <path d="M 210 118 L 0 70 L 0 166 Z" fill="url(#lh-beam-l)" />
      </g>

      <g filter="url(#pencil-lighthouse)" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Warm lantern glow (the one accent) */}
        <circle className="sm-sketch-accent" cx="210" cy="118" r="15" />

        {/* Dome and finial */}
        <path {...line} d="M 186 96 C 188 78, 232 78, 234 96" />
        <path {...line} d="M 210 79 L 210 66 M 206 66 L 214 66" />
        {/* Lantern room: frame and glazing bars */}
        <path {...line} d="M 186 96 L 234 96 L 233 140 L 187 140 Z" />
        <path {...hatch} d="M 202 97 L 202 139 M 218 97 L 218 139" />
        {/* Gallery and railing */}
        <path {...line} d="M 172 141 L 248 141 L 246 150 L 174 150 Z" />
        <path {...hatch} d="M 178 141 L 178 128 L 242 128 L 242 141 M 190 128 L 190 141 M 230 128 L 230 141" />

        {/* Tapered tower */}
        <path {...line} d="M 180 151 C 176 260, 170 380, 162 470" />
        <path {...line} d="M 240 151 C 244 260, 250 380, 258 470" />
        {/* Stripes, drawn as gentle curves around the tower */}
        <path {...late} d="M 178 212 C 196 220, 224 220, 242 212" />
        <path {...late} d="M 176 250 C 196 259, 224 259, 244 250" />
        <path {...late} d="M 172 330 C 194 340, 226 340, 248 330" />
        <path {...late} d="M 170 370 C 194 381, 226 381, 250 370" />
        <path {...hatch} d="M 184 222 L 180 248 M 196 225 L 194 252 M 236 222 L 240 248 M 226 225 L 228 252" />
        <path {...hatch} d="M 180 342 L 176 368 M 192 345 L 190 372 M 240 342 L 244 368 M 230 345 L 232 372" />
        {/* Small window and door */}
        <path {...late} d="M 204 286 C 204 276, 216 276, 216 286 L 216 300 L 204 300 Z" />
        <path {...late} d="M 199 470 L 199 440 C 199 428, 221 428, 221 440 L 221 470" />

        {/* Rocks at the base */}
        <path {...line} d="M 120 486 C 136 466, 168 462, 186 470 C 206 458, 238 460, 256 472 C 276 464, 304 470, 318 488" />
        <path {...hatch} d="M 140 484 L 150 474 M 230 476 L 240 468 M 280 482 L 292 474" />

        {/* Calm water */}
        <path {...line} d="M 30 500 C 90 494, 150 506, 210 500 C 270 494, 330 506, 392 500" />
        <path {...late} d="M 70 526 C 120 521, 170 531, 220 526 C 270 521, 310 529, 350 525" />
        <path {...late} d="M 120 550 C 160 546, 200 554, 240 550 C 270 547, 290 552, 310 550" />
        <path {...hatch} d="M 170 572 C 190 570, 220 574, 250 571" />

        {/* A few gulls */}
        <path {...late} d="M 92 70 q 7 -7 14 0 q 7 -7 14 0" />
        <path {...late} d="M 316 44 q 5 -5 10 0 q 5 -5 10 0" />
        <path {...late} d="M 340 192 q 6 -6 12 0 q 6 -6 12 0" />
      </g>
    </svg>
  );
}
