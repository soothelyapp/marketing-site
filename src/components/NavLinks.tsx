'use client';

import { type FocusEvent, type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { NAV_ITEMS } from '@/content/nav';

function isLinkActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  const activeIdx = NAV_ITEMS.findIndex((item) => isLinkActive(pathname, item.href));

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const dropRef = useRef<HTMLSpanElement>(null);

  const [bubbleIdx, setBubbleIdx] = useState<number | null>(activeIdx >= 0 ? activeIdx : null);

  const hoverIdxRef = useRef<number | null>(null);
  const focusIdxRef = useRef<number | null>(null);
  const activeIdxRef = useRef<number>(activeIdx);
  const targetIdxRef = useRef<number>(activeIdx);
  const visibleRef = useRef(false);
  const hasMountedRef = useRef(false);
  const reduceRef = useRef(false);
  const moveTweenRef = useRef<gsap.core.Tween | null>(null);
  const squashTlRef = useRef<gsap.core.Timeline | null>(null);

  // Mark header as frosted when scrolled past 24px (works on both desktop and mobile).
  useEffect(() => {
    const navEl = navRef.current;
    const header = navEl?.closest<HTMLElement>('.nav');
    if (!header) return;

    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  const killTweens = useCallback(() => {
    moveTweenRef.current?.kill();
    moveTweenRef.current = null;
    squashTlRef.current?.kill();
    squashTlRef.current = null;
  }, []);

  const placeDrop = useCallback(
    (targetIdx: number, snap: boolean) => {
      const drop = dropRef.current;
      if (!drop) return;

      const prevIdx = targetIdxRef.current;
      targetIdxRef.current = targetIdx;
      setBubbleIdx(targetIdx >= 0 ? targetIdx : null);

      if (targetIdx < 0) {
        killTweens();
        const wasVisible = visibleRef.current;
        visibleRef.current = false;
        if (snap || reduceRef.current || !wasVisible) {
          gsap.set(drop, { opacity: 0, scaleX: 1, scaleY: 1 });
        } else {
          moveTweenRef.current = gsap.to(drop, {
            opacity: 0,
            scaleX: 0.92,
            scaleY: 0.92,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
              moveTweenRef.current = null;
            },
          });
        }
        return;
      }

      const link = linkRefs.current[targetIdx];
      if (!link) return;

      const left = link.offsetLeft;
      const width = link.offsetWidth;
      if (!width) return;

      const shouldSnap = snap || reduceRef.current;
      const wasHidden = !visibleRef.current;

      if (shouldSnap) {
        killTweens();
        gsap.set(drop, { x: left, width, opacity: 1, scaleX: 1, scaleY: 1 });
        visibleRef.current = true;
        return;
      }

      if (wasHidden) {
        killTweens();
        gsap.set(drop, { x: left, width, scaleX: 0.9, scaleY: 0.9, opacity: 0 });
        visibleRef.current = true;
        moveTweenRef.current = gsap.to(drop, {
          opacity: 1,
          scaleX: 1,
          scaleY: 1,
          duration: 0.24,
          ease: 'back.out(1.8)',
          onComplete: () => {
            moveTweenRef.current = null;
          },
        });
        return;
      }

      // Already visible: glide and stretch like a water drop to the new link.
      if (prevIdx !== targetIdx) {
        killTweens();
        moveTweenRef.current = gsap.to(drop, {
          x: left,
          width,
          opacity: 1,
          duration: 0.32,
          ease: 'power2.out',
          onComplete: () => {
            moveTweenRef.current = null;
          },
        });

        squashTlRef.current = gsap
          .timeline({
            onComplete: () => {
              squashTlRef.current = null;
            },
          })
          .to(drop, { scaleX: 1.09, scaleY: 0.87, duration: 0.11, ease: 'power1.out' })
          .to(drop, { scaleX: 1, scaleY: 1, duration: 0.25, ease: 'back.out(2.2)' });
      }
    },
    [killTweens],
  );

  const syncDrop = useCallback(
    (snap = false) => {
      const targetIdx = reduceRef.current
        ? activeIdxRef.current
        : (hoverIdxRef.current ?? focusIdxRef.current ?? activeIdxRef.current);
      placeDrop(targetIdx, snap);
    },
    [placeDrop],
  );

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    activeIdxRef.current = activeIdx;
    hoverIdxRef.current = null;
    focusIdxRef.current = null;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceRef.current = mq.matches;
    nav.dataset.bubble = 'ready';

    const firstMount = !hasMountedRef.current;
    hasMountedRef.current = true;

    syncDrop(firstMount || reduceRef.current);

    const onReduceChange = (e: MediaQueryListEvent) => {
      reduceRef.current = e.matches;
      if (e.matches) {
        hoverIdxRef.current = null;
        focusIdxRef.current = null;
        syncDrop(true);
      }
    };

    const ro = new ResizeObserver(() => syncDrop(true));
    ro.observe(nav);
    mq.addEventListener('change', onReduceChange);

    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) syncDrop(true);
    });

    return () => {
      alive = false;
      ro.disconnect();
      mq.removeEventListener('change', onReduceChange);
      killTweens();
    };
  }, [activeIdx, syncDrop, killTweens]);

  const handleLinkEnter = (idx: number, e: PointerEvent<HTMLAnchorElement>) => {
    if (reduceRef.current || e.pointerType === 'touch') return;
    hoverIdxRef.current = idx;
    syncDrop(false);
  };

  const handleLinkFocus = (idx: number, e: FocusEvent<HTMLAnchorElement>) => {
    if (reduceRef.current) return;
    let isKeyboard = true;
    try {
      isKeyboard = e.currentTarget.matches(':focus-visible');
    } catch {}
    if (!isKeyboard) return;
    focusIdxRef.current = idx;
    syncDrop(false);
  };

  const handleNavLeave = () => {
    hoverIdxRef.current = null;
    if (reduceRef.current) return;
    syncDrop(false);
  };

  const handleNavBlur = (e: FocusEvent<HTMLElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    focusIdxRef.current = null;
    if (reduceRef.current) return;
    syncDrop(false);
  };

  return (
    <nav
      ref={navRef}
      className="nav-links"
      aria-label="Sections"
      onPointerLeave={handleNavLeave}
      onBlur={handleNavBlur}
    >
      <span ref={dropRef} className="nav-drop" aria-hidden="true" />
      {NAV_ITEMS.map((item, idx) => {
        const active = idx === activeIdx;
        const bubbled = idx === bubbleIdx;
        return (
          <Link
            key={item.href}
            ref={(el) => {
              linkRefs.current[idx] = el;
            }}
            href={item.href}
            className={bubbled ? 'is-bubbled' : undefined}
            aria-current={active ? 'page' : undefined}
            onPointerEnter={(e) => handleLinkEnter(idx, e)}
            onFocus={(e) => handleLinkFocus(idx, e)}
          >
            <span className="nav-link-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
