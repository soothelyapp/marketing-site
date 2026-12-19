'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/content/nav';
import { ThemeToggle } from './ThemeToggle';

export function MobileMenu() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const btnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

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
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className="mobile-menu-link"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => closeMenu(false)}
                >
                  {item.label}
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
