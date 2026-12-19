'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { NAV_ITEMS } from '@/content/nav';
import { seaWavePath } from '@/lib/sea';
import { ThemeToggle } from './ThemeToggle';

const MOBILE_WAVE_PATH = seaWavePath(100, 6, 2);

export function MobileMenu() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const btnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeWaveSvgRef = useRef<SVGSVGElement | null>(null);
  const activeWavePathRef = useRef<SVGPathElement | null>(null);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setOpenPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => btnRef.current?.focus());
    }
  }, []);

  // Body scroll lock, Lenis sync, Escape handler, resize handler, and focus entry
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.classList.remove('menu-open');
      window.dispatchEvent(new CustomEvent('soothely:menu', { detail: { open: false } }));
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevRootOverflow = root.style.overflow;
    document.body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';
    root.classList.add('menu-open');
    window.dispatchEvent(new CustomEvent('soothely:menu', { detail: { open: true } }));

    const focusRaf = requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
      }
    };

    const mq = window.matchMedia('(min-width: 861px)');
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) closeMenu(false);
    };

    window.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onBreakpoint);

    return () => {
      cancelAnimationFrame(focusRaf);
      window.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onBreakpoint);
      document.body.style.overflow = prevBodyOverflow;
      root.style.overflow = prevRootOverflow;
      root.classList.remove('menu-open');
      window.dispatchEvent(new CustomEvent('soothely:menu', { detail: { open: false } }));
    };
  }, [open, closeMenu]);

  // Wave rise entrance for mobile links and stroke draw-in for the active link wave.
  useEffect(() => {
    const links = linkRefs.current.filter((el): el is HTMLAnchorElement => Boolean(el));
    const waveSvg = activeWaveSvgRef.current;
    const wavePath = activeWavePathRef.current;

    if (!open || !links.length) return;

    if (waveSvg && wavePath) {
      const labelEl = waveSvg.closest<HTMLElement>('.mobile-menu-link-label');
      const w = labelEl ? Math.max(12, Math.round(labelEl.offsetWidth)) : 100;
      waveSvg.setAttribute('viewBox', `0 0 ${w} 6`);
      wavePath.setAttribute('d', seaWavePath(w, 6, 2));
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (wavePath) {
        wavePath.style.strokeDasharray = 'none';
        wavePath.style.strokeDashoffset = '0';
      }
      return;
    }

    const tweens: gsap.core.Tween[] = [];
    let activeIdx = -1;

    links.forEach((link, i) => {
      if (link.getAttribute('aria-current') === 'page') activeIdx = i;
      const startY = 10 + 6 * Math.sin(i * 0.9);
      tweens.push(
        gsap.fromTo(
          link,
          { opacity: 0, y: startY },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            delay: 0.05 + i * 0.06,
            ease: 'sine.out',
            clearProps: 'transform,opacity',
          },
        ),
      );
    });

    if (wavePath && activeIdx >= 0) {
      const len = wavePath.getTotalLength();
      if (len > 0) {
        gsap.set(wavePath, { strokeDasharray: len, strokeDashoffset: len });
        tweens.push(
          gsap.to(wavePath, {
            strokeDashoffset: 0,
            duration: 0.5,
            delay: 0.14 + activeIdx * 0.06,
            ease: 'power2.out',
            onComplete: () => {
              wavePath.style.strokeDasharray = 'none';
              wavePath.style.strokeDashoffset = '0';
            },
          }),
        );
      }
    }

    return () => {
      tweens.forEach((t) => t.kill());
      gsap.set(links, { clearProps: 'transform,opacity' });
      if (wavePath) {
        wavePath.style.strokeDasharray = 'none';
        wavePath.style.strokeDashoffset = '0';
      }
    };
  }, [open, pathname]);

  return (
    <div className="nav-mobile">
      <button
        ref={btnRef}
        type="button"
        className="nav-menu-btn"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => (open ? closeMenu(true) : setOpenPath(pathname))}
      >
        <span className="nav-menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
        <span className="nav-menu-text">{open ? 'Close' : 'Menu'}</span>
      </button>

      <div
        id="mobile-menu-panel"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu-inner wrap">
          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                    if (idx === 0) firstLinkRef.current = el;
                  }}
                  href={item.href}
                  className="mobile-menu-link"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => closeMenu(false)}
                >
                  <span className="mobile-menu-link-label">
                    {item.label}
                    {active && (
                      <span className="mobile-menu-wave" aria-hidden="true">
                        <svg
                          ref={activeWaveSvgRef}
                          viewBox="0 0 100 6"
                          height="6"
                          preserveAspectRatio="none"
                          focusable="false"
                        >
                          <path
                            ref={activeWavePathRef}
                            d={MOBILE_WAVE_PATH}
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
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mobile-menu-foot">
            <Link
              className="sm-btn mobile-menu-cta"
              href="/#join"
              scroll={false}
              onClick={() => closeMenu(false)}
            >
              Join the Waitlist
            </Link>
            <div className="mobile-menu-theme">
              <span>Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
