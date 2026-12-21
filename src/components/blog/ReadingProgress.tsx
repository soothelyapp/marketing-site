'use client';

import { useEffect, useRef } from 'react';

/**
 * Thin 2px peach reading-progress line fixed under the header layer.
 * Tracks progress specifically across the article body ([data-reading-body]).
 * Updates instantly with no transition under prefers-reduced-motion.
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const body = document.querySelector<HTMLElement>('[data-reading-body]');
      if (!body) {
        bar.style.transform = 'scaleX(0)';
        return;
      }

      const rect = body.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const bodyTop = scrollTop + rect.top;
      const bodyHeight = rect.height;
      const viewHeight = window.innerHeight;

      const start = bodyTop - Math.min(viewHeight * 0.25, 160);
      const end = bodyTop + bodyHeight - viewHeight * 0.65;
      const span = Math.max(1, end - start);
      const progress = Math.max(0, Math.min(1, (scrollTop - start) / span));

      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="blog-progress" aria-hidden="true">
      <span ref={barRef} className="blog-progress-bar" />
    </div>
  );
}
