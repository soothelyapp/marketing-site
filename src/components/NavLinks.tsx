'use client';

import { type FocusEvent, type PointerEvent, useCallback, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { NAV_ITEMS } from '@/content/nav';
import { seaWavePath } from '@/lib/sea';

const NAV_WAVE_PATH = seaWavePath(100, 6, 2);

function isLinkActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  const activeIdx = NAV_ITEMS.findIndex((item) => isLinkActive(pathname, item.href));

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const bubbleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const waveRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const hoverIdxRef = useRef<number | null>(null);
  const focusIdxRef = useRef<number | null>(null);
  const activeIdxRef = useRef<number>(activeIdx);
  const visibleRef = useRef(false);
  const drawnIdxRef = useRef<number | null | undefined>(undefined);
  const hasMountedRef = useRef(false);
  const reduceRef = useRef(false);
  const drawTweenRef = useRef<gsap.core.Tween | null>(null);

  const placeWave = useCallback((targetIdx: number, snap: boolean) => {
    const wave = waveRef.current;
    if (!wave) return;

    if (targetIdx < 0) {
      visibleRef.current = false;
      wave.style.opacity = '0';
      return;
    }

    const link = linkRefs.current[targetIdx];
    if (!link) return;

    const left = link.offsetLeft;
    const width = link.offsetWidth;
    if (!width) return;

    const shouldSnap = snap || !visibleRef.current || reduceRef.current;
    if (shouldSnap) {
      wave.style.transition = 'opacity 200ms ease';
      wave.style.transform = `translate3d(${left}px, 0, 0)`;
      wave.style.width = `${width}px`;
      if (!reduceRef.current && !visibleRef.current) {
        // Commit starting geometry before restoring transitions for subsequent hovers.
        void wave.offsetWidth;
      }
      wave.style.transition = '';
    } else {
      wave.style.transform = `translate3d(${left}px, 0, 0)`;
      wave.style.width = `${width}px`;
    }

    visibleRef.current = true;
    wave.style.opacity = '1';
  }, []);

  const syncWave = useCallback(
    (snap = false) => {
      const targetIdx = reduceRef.current
        ? activeIdxRef.current
        : (hoverIdxRef.current ?? focusIdxRef.current ?? activeIdxRef.current);
      placeWave(targetIdx, snap);
    },
    [placeWave],
  );

  // Position wave on load/route change, draw it in once per active route, and track resizes/fonts.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const path = pathRef.current;
    if (!nav || !path) return;

    activeIdxRef.current = activeIdx;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceRef.current = mq.matches;
    nav.dataset.wave = 'ready';

    const firstMount = !hasMountedRef.current;
    hasMountedRef.current = true;

    const isRouteChange = drawnIdxRef.current !== activeIdx;
    drawnIdxRef.current = activeIdx;

    drawTweenRef.current?.kill();
    drawTweenRef.current = null;

    if (activeIdx >= 0) {
      syncWave(firstMount);
      const svg = svgRef.current;
      const activeLink = linkRefs.current[activeIdx];
      const w = activeLink ? Math.max(12, Math.round(activeLink.offsetWidth)) : 100;
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${w} 6`);
        path.setAttribute('d', seaWavePath(w, 6, 2));
      }
      if (!reduceRef.current && isRouteChange) {
        const len = path.getTotalLength();
        if (len > 0) {
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          drawTweenRef.current = gsap.to(path, {
            strokeDashoffset: 0,
            duration: 0.5,
            delay: firstMount ? 0.22 : 0,
            ease: 'power2.out',
            onComplete: () => {
              path.style.strokeDasharray = 'none';
              path.style.strokeDashoffset = '0';
              drawTweenRef.current = null;
            },
          });
        }
      } else {
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
      }
    } else {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      syncWave(true);
    }

    const onReduceChange = (e: MediaQueryListEvent) => {
      reduceRef.current = e.matches;
      if (e.matches) {
        drawTweenRef.current?.kill();
        drawTweenRef.current = null;
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
        hoverIdxRef.current = null;
        focusIdxRef.current = null;
        syncWave(true);
      }
    };

    const ro = new ResizeObserver(() => syncWave(true));
    ro.observe(nav);
    mq.addEventListener('change', onReduceChange);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) syncWave(true);
    });

    const bubbles = bubbleRefs.current;
    return () => {
      active = false;
      ro.disconnect();
      mq.removeEventListener('change', onReduceChange);
      drawTweenRef.current?.kill();
      drawTweenRef.current = null;
      gsap.killTweensOf(bubbles.filter((b): b is HTMLSpanElement => Boolean(b)));
    };
  }, [activeIdx, syncWave]);

  const handleLinkEnter = (idx: number, e: PointerEvent<HTMLAnchorElement>) => {
    if (reduceRef.current || e.pointerType === 'touch') return;
    hoverIdxRef.current = idx;
    syncWave(false);

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bubble = bubbleRefs.current[idx];
    if (!bubble) return;

    gsap.killTweensOf(bubble);
    gsap.fromTo(
      bubble,
      { opacity: 0.65, y: 0, scale: 0.85 },
      {
        opacity: 0,
        y: -14,
        scale: 1,
        duration: 0.6,
        ease: 'sine.out',
        clearProps: 'transform,opacity',
      },
    );
  };

  const handleLinkFocus = (idx: number, e: FocusEvent<HTMLAnchorElement>) => {
    if (reduceRef.current) return;
    let isKeyboard = true;
    try {
      isKeyboard = e.currentTarget.matches(':focus-visible');
    } catch {}
    if (!isKeyboard) return;
    focusIdxRef.current = idx;
    syncWave(false);
  };

  const handleNavLeave = () => {
    hoverIdxRef.current = null;
    if (reduceRef.current) return;
    syncWave(false);
  };

  const handleNavBlur = (e: FocusEvent<HTMLElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    focusIdxRef.current = null;
    if (reduceRef.current) return;
    syncWave(false);
  };

  return (
    <nav
      ref={navRef}
      className="nav-links"
      aria-label="Sections"
      onPointerLeave={handleNavLeave}
      onBlur={handleNavBlur}
    >
      {NAV_ITEMS.map((item, idx) => {
        const active = idx === activeIdx;
        return (
          <Link
            key={item.href}
            ref={(el) => {
              linkRefs.current[idx] = el;
            }}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            onPointerEnter={(e) => handleLinkEnter(idx, e)}
            onFocus={(e) => handleLinkFocus(idx, e)}
          >
            <span
              ref={(el) => {
                bubbleRefs.current[idx] = el;
              }}
              className="nav-bubble"
              aria-hidden="true"
            />
            <span className="nav-link-label">{item.label}</span>
          </Link>
        );
      })}
      <span ref={waveRef} className="nav-wave" aria-hidden="true">
        <svg
          ref={svgRef}
          className="nav-wave-svg"
          viewBox="0 0 100 6"
          height="6"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path
            ref={pathRef}
            d={NAV_WAVE_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
    </nav>
  );
}
