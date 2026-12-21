'use client';

import { useSketchDraw } from './useSketchDraw';
import { HAND_PATHS, TURTLE_PATHS } from './scribblePaths';

/*
  Scribble line art for the blog header: a raised open hand (a calm "pause") and Soothe,
  each drawn as one tangled pencil line. Paths come from scribblePaths.ts (generated).
*/
export function ScribbleHand({ className }: { className?: string }) {
  const ref = useSketchDraw({ start: 'top 95%' });
  const cls = className ? `sm-sketch scribble-hand ${className}` : 'sm-sketch scribble-hand';
  return (
    <svg ref={ref} className={cls} viewBox="0 0 900 820" fill="none" aria-hidden="true" focusable="false">
      <g transform="translate(300 0)" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        {HAND_PATHS.map((d, i) => (
          <path key={i} className="sm-sketch-line" d={d} />
        ))}
      </g>
      <g className="scribble-soothe" transform="translate(150 615)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {TURTLE_PATHS.map((d, i) => (
          <path key={i} className="sm-sketch-line sm-sketch-line--late" d={d} />
        ))}
      </g>
    </svg>
  );
}
