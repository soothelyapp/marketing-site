'use client';

import { useEffect, useRef } from 'react';

/**
 * Triggers a one-time stroke-dashoffset draw-in when an SVG sketch enters view
 * by updating `data-draw` directly on the SVG element. Leaves it unset on SSR,
 * no-JS, and under `prefers-reduced-motion: reduce` so the art stays visible.
 */
export function useSketchDraw() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0;

    if (inViewport) {
      el.setAttribute('data-draw', 'wait');
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => el.setAttribute('data-draw', 'in'));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    el.setAttribute('data-draw', 'wait');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute('data-draw', 'in');
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
