'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { NAV_ITEMS, type NavIconKey } from '@/content/nav';

const emptySubscribe = () => () => {};

type MenuEntry = {
  href: string;
  label: string;
  icon: NavIconKey | 'envelope';
  isCta?: boolean;
};

const MENU_ENTRIES: readonly MenuEntry[] = [
  ...NAV_ITEMS,
  { href: '/#join', label: 'Join the Waitlist', icon: 'envelope', isCta: true },
];

function MenuIcon({ icon }: { icon: MenuEntry['icon'] }) {
  if (icon === 'wave') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5c2.4-2.8 5.6-2.8 8 0s5.6 2.8 8 0l2-1.8" />
        <path d="M3 15.5c2.4-2.8 5.6-2.8 8 0s5.6 2.8 8 0l2-1.8" />
      </svg>
    );
  }
  if (icon === 'lighthouse') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.5 20.5l1-9h3l1 9" />
        <path d="M7.5 20.5h9" />
        <path d="M9 11.5h6" />
        <path d="M10 11.5V8.5h4v3" />
        <path d="M9.2 8.5L12 5.2l2.8 3.3" />
        <path d="M12 5.2V3.8" />
        <path d="M5.5 9.5l2 .6M18.5 9.5l-2 .6" />
      </svg>
    );
  }
  if (icon === 'soothe') {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- brand mark SVG
      <img className="bm-turtle" src="/brand/sooth.svg" alt="" width={1336} height={775} />
    );
  }
  if (icon === 'faq') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.4-4.3A7.5 7.5 0 1 1 20 11.5Z" />
        <path d="M10.2 9.4a2 2 0 1 1 2.9 1.8c-.7.4-1.1.9-1.1 1.7" />
        <circle cx="12" cy="15.5" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (icon === 'blog') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 6.5c-2-1.4-5-1.7-8-.8v12c3-.9 6-.6 8 .8 2-1.4 5-1.7 8-.8v-12c-3-.9-6-.6-8 .8Z" />
        <path d="M12 6.5v12" />
      </svg>
    );
  }
  // envelope
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="6" width="17" height="12" rx="2.2" />
      <path d="M4.2 7.2L12 13l7.8-5.8" />
    </svg>
  );
}

export function MobileMenu() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [closingPath, setClosingPath] = useState<string | null>(null);

  const open = openPath === pathname;
  const closing = closingPath === pathname;
  const expanded = open && !closing;
  const visible = open || closing;

  const btnRef = useRef<HTMLButtonElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const closeTlRef = useRef<gsap.core.Timeline | null>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);

  const killMenuTimelines = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    closeTlRef.current?.kill();
    closeTlRef.current = null;
  }, []);

  const finalizeClose = useCallback((restoreFocus: boolean) => {
    closingRef.current = false;
    setClosingPath(null);
    setOpenPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => btnRef.current?.focus());
    }
  }, []);

  const closeMenu = useCallback(
    (restoreFocus: boolean, animate = true) => {
      if (!open && !closingRef.current) return;
      if (closingRef.current && animate) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!animate || reduce) {
        killMenuTimelines();
        finalizeClose(restoreFocus);
        return;
      }

      killMenuTimelines();
      closingRef.current = true;
      setClosingPath(pathname);

      const icons = iconRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
      const labels = labelRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
      const scrim = scrimRef.current;
      const rail = railRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          closeTlRef.current = null;
          finalizeClose(restoreFocus);
        },
      });
      closeTlRef.current = tl;

      const count = icons.length;
      for (let i = count - 1; i >= 0; i--) {
        const delay = (count - 1 - i) * 0.045;
        if (labels[i]) {
          tl.to(labels[i], { opacity: 0, x: 10, duration: 0.18, ease: 'power2.in' }, delay);
        }
        tl.to(icons[i], { opacity: 0, y: 16, scale: 0.84, duration: 0.22, ease: 'power2.in' }, delay);
      }

      const tail = Math.max(0.06, (count - 1) * 0.045 + 0.08);
      if (rail) {
        tl.to(rail, { opacity: 0, scaleY: 0.94, duration: 0.18, ease: 'power2.in' }, tail);
      }
      if (scrim) {
        tl.to(scrim, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
      }
    },
    [open, pathname, killMenuTimelines, finalizeClose],
  );

  // Stop any running animation if route changes.
  useEffect(() => {
    killMenuTimelines();
    closingRef.current = false;
  }, [pathname, killMenuTimelines]);

  // Body scroll lock, Lenis sync, Escape handler, focus trap, and desktop breakpoint close.
  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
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

    const focusRaf = open && !closing
      ? requestAnimationFrame(() => {
          linkRefs.current[0]?.focus();
        })
      : 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true, true);
        return;
      }

      if (e.key === 'Tab' && open && !closingRef.current) {
        const links = linkRefs.current.filter((el): el is HTMLAnchorElement => Boolean(el));
        const btn = btnRef.current;
        if (!btn || !links.length) return;

        const focusables: HTMLElement[] = [btn, ...links];
        const active = document.activeElement as HTMLElement | null;
        const idx = active ? focusables.indexOf(active) : -1;

        if (e.shiftKey) {
          if (idx <= 0) {
            e.preventDefault();
            focusables[focusables.length - 1].focus();
          }
        } else {
          if (idx === -1 || idx === focusables.length - 1) {
            e.preventDefault();
            focusables[0].focus();
          }
        }
      }
    };

    const mq = window.matchMedia('(min-width: 860px)');
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) closeMenu(false, false);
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
  }, [visible, open, closing, closeMenu]);

  // Rising bubble entrance animation.
  useEffect(() => {
    if (!open || closing) return;

    const icons = iconRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
    const labels = labelRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));
    const scrim = scrimRef.current;
    const rail = railRef.current;
    if (!icons.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (scrim) gsap.set(scrim, { opacity: 1 });
      if (rail) gsap.set(rail, { opacity: 1, scaleY: 1 });
      gsap.set(icons, { clearProps: 'transform,opacity' });
      gsap.set(labels, { clearProps: 'transform,opacity' });
      return;
    }

    killMenuTimelines();
    const tl = gsap.timeline({
      onComplete: () => {
        openTlRef.current = null;
      },
    });
    openTlRef.current = tl;

    if (scrim) {
      tl.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out' }, 0);
    }
    if (rail) {
      tl.fromTo(
        rail,
        { opacity: 0, scaleY: 0.92, transformOrigin: '50% 100%' },
        { opacity: 1, scaleY: 1, duration: 0.28, ease: 'power3.out' },
        0,
      );
    }

    icons.forEach((icon, i) => {
      const t = 0.04 + i * 0.06;
      tl.fromTo(
        icon,
        { opacity: 0, y: 16, scale: 0.84 },
        { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out' },
        t,
      );
      if (labels[i]) {
        tl.fromTo(
          labels[i],
          { opacity: 0, x: 12 },
          { opacity: 1, x: 0, duration: 0.28, ease: 'power2.out' },
          t + 0.05,
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, [open, closing, killMenuTimelines]);

  const panel = (
    <div
      id="mobile-menu-panel"
      className={`bm-overlay${visible ? ' is-open' : ''}${closing ? ' is-closing' : ''}`}
      aria-hidden={!expanded}
      inert={!expanded}
    >
      <div
        ref={scrimRef}
        className="bm-scrim"
        aria-hidden="true"
        onClick={() => closeMenu(true, true)}
      />

      <nav className="bm-stack" aria-label="Mobile navigation">
        <div ref={railRef} className="bm-rail" aria-hidden="true" />
        <ul className="bm-list">
          {MENU_ENTRIES.map((item, idx) => {
            const active =
              !item.isCta &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <li className="bm-item" key={item.href}>
                <Link
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={item.href}
                  scroll={item.isCta ? false : undefined}
                  className={`bm-link${active ? ' is-current' : ''}${item.isCta ? ' is-cta' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => closeMenu(false, false)}
                >
                  <span
                    ref={(el) => {
                      labelRefs.current[idx] = el;
                    }}
                    className="bm-label"
                  >
                    {item.label}
                  </span>
                  <span
                    ref={(el) => {
                      iconRefs.current[idx] = el;
                    }}
                    className={`bm-bubble${item.icon === 'soothe' ? ' bm-bubble--mark' : ''}`}
                    aria-hidden="true"
                  >
                    <MenuIcon icon={item.icon} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );

  return (
    <div className="nav-mobile">
      <button
        ref={btnRef}
        type="button"
        className="nav-menu-btn"
        aria-expanded={expanded}
        aria-controls="mobile-menu-panel"
        aria-label={expanded ? 'Close menu' : 'Open menu'}
        onClick={() => {
          if (expanded) {
            closeMenu(true, true);
          } else {
            closingRef.current = false;
            setClosingPath(null);
            setOpenPath(pathname);
          }
        }}
      >
        <svg className="nav-menu-wave-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <g className="mw-waves">
            <path d="M4.5 9c2.2-2.2 5.3-2.2 7.5 0s5.3 2.2 7.5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M4.5 15c2.2-2.2 5.3-2.2 7.5 0s5.3 2.2 7.5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <g className="mw-close">
            <path d="M7 7l10 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M17 7L7 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      </button>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}
