'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type SketchDrawOptions = {
  /** Closest ancestor selector to use as ScrollTrigger target (defaults to the SVG itself). */
  triggerClosest?: string;
  /** ScrollTrigger start position (defaults to 'top 82%'). */
  start?: string;
  /** Stagger non-sun strokes left-to-right, then draw sun strokes and fade sun fill last. */
  leftToRight?: boolean;
};

/**
 * Triggers a one-time stroke-dashoffset draw-in when an SVG sketch enters view
 * using GSAP + ScrollTrigger (synced with Lenis). Measures real path lengths
 * via getTotalLength() so draw-in works consistently across browsers.
 * Under prefers-reduced-motion: reduce everything stays visible with no animation.
 */
export function useSketchDraw(options?: SketchDrawOptions) {
  const ref = useRef<SVGSVGElement>(null);
  const triggerClosest = options?.triggerClosest;
  const start = options?.start ?? 'top 82%';
  const leftToRight = options?.leftToRight ?? false;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.setAttribute('data-draw', 'done');
      return;
    }

    const lines = Array.from(el.querySelectorAll<SVGGeometryElement>('.sm-sketch-line'));
    const accents = Array.from(el.querySelectorAll<SVGElement>('.sm-sketch-accent'));
    if (!lines.length && !accents.length) {
      el.setAttribute('data-draw', 'done');
      return;
    }

    // Measure actual path lengths and temporarily drop pathLength so dashes match user units exactly.
    const saved = lines.map((path) => {
      const hadPathLength = path.hasAttribute('pathLength');
      const prevPathLength = path.getAttribute('pathLength');
      if (hadPathLength) path.removeAttribute('pathLength');
      let len = 1;
      try {
        len = Math.max(1, path.getTotalLength());
      } catch {
        len = 1;
      }
      return { path, len, hadPathLength, prevPathLength };
    });

    const restoreAttrs = () => {
      for (const item of saved) {
        if (item.hadPathLength && item.prevPathLength !== null) {
          item.path.setAttribute('pathLength', item.prevPathLength);
        }
        item.path.style.removeProperty('stroke-dasharray');
        item.path.style.removeProperty('stroke-dashoffset');
      }
      for (const acc of accents) {
        acc.style.removeProperty('opacity');
      }
    };

    // Hide strokes & accents before the trigger fires.
    for (const { path, len } of saved) {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    }
    if (accents.length) {
      gsap.set(accents, { opacity: 0 });
    }
    el.setAttribute('data-draw', 'wait');

    const trigger = (triggerClosest ? el.closest<HTMLElement>(triggerClosest) : null) ?? el;

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        el.setAttribute('data-draw', 'done');
        restoreAttrs();
      },
    });

    if (leftToRight) {
      const vbWidth = el.viewBox?.baseVal?.width || 1440;
      const nonSun: { path: SVGGeometryElement; cx: number }[] = [];
      const sunArcs: SVGGeometryElement[] = [];
      const sunRays: SVGGeometryElement[] = [];

      for (const { path } of saved) {
        const part = path.getAttribute('data-sketch-part');
        if (part === 'sun') {
          sunArcs.push(path);
        } else if (part === 'sun-ray') {
          sunRays.push(path);
        } else {
          let cx = vbWidth / 2;
          try {
            const box = path.getBBox();
            cx = box.x + box.width / 2;
          } catch {
            cx = vbWidth / 2;
          }
          nonSun.push({ path, cx });
        }
      }

      nonSun.sort((a, b) => a.cx - b.cx);

      // Left -> right strokes (0.00s -> ~1.30s)
      for (const { path, cx } of nonSun) {
        const t = Math.max(0, Math.min(1, cx / vbWidth));
        tl.to(path, { strokeDashoffset: 0, duration: 0.58, ease: 'power2.out' }, t * 0.72);
      }

      // Sun outline draws last (1.02s -> 1.54s)
      if (sunArcs.length) {
        tl.to(sunArcs, { strokeDashoffset: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, 1.02);
      }

      // Short rays fan out (1.28s -> ~1.78s)
      if (sunRays.length) {
        tl.to(sunRays, { strokeDashoffset: 0, duration: 0.32, stagger: 0.03, ease: 'power2.out' }, 1.28);
      }

      // Soft peach sun fill fades in last (1.24s -> 1.80s)
      if (accents.length) {
        tl.to(accents, { opacity: 1, duration: 0.56, ease: 'sine.out' }, 1.24);
      }
    } else {
      const main: SVGGeometryElement[] = [];
      const late: SVGGeometryElement[] = [];
      const hatch: SVGGeometryElement[] = [];

      for (const { path } of saved) {
        if (path.classList.contains('sm-sketch-line--hatch')) {
          hatch.push(path);
        } else if (path.classList.contains('sm-sketch-line--late')) {
          late.push(path);
        } else {
          main.push(path);
        }
      }

      if (main.length) {
        tl.to(main, { strokeDashoffset: 0, duration: 1.05, stagger: 0.05, ease: 'power2.out' }, 0);
      }
      if (late.length) {
        tl.to(late, { strokeDashoffset: 0, duration: 0.85, stagger: 0.04, ease: 'power2.out' }, 0.24);
      }
      if (hatch.length) {
        tl.to(hatch, { strokeDashoffset: 0, duration: 0.72, stagger: 0.04, ease: 'power2.out' }, 0.44);
      }
      if (accents.length) {
        tl.to(accents, { opacity: 1, duration: 0.85, ease: 'sine.out' }, 0.4);
      }
    }

    const play = () => {
      if (el.getAttribute('data-draw') === 'in' || el.getAttribute('data-draw') === 'done') return;
      el.setAttribute('data-draw', 'in');
      tl.play(0);
    };

    const st = ScrollTrigger.create({
      trigger,
      start,
      once: true,
      onEnter: play,
      onEnterBack: play,
    });

    const onCompleteNow = () => {
      if (el.getAttribute('data-draw') === 'done') return;
      st.kill();
      tl.progress(1);
      el.setAttribute('data-draw', 'done');
      restoreAttrs();
    };
    el.addEventListener('sketch:complete', onCompleteNow);

    // If the section is already past the start threshold on mount (e.g. direct hash navigation).
    if (st.progress > 0 || trigger.getBoundingClientRect().top < window.innerHeight * 0.82) {
      st.kill();
      play();
    }

    return () => {
      el.removeEventListener('sketch:complete', onCompleteNow);
      st.kill();
      tl.kill();
      restoreAttrs();
    };
  }, [triggerClosest, start, leftToRight]);

  return ref;
}
