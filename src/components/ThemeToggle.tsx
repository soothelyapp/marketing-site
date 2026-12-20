'use client';

import { useEffect, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';
const KEY = 'soothely-theme';

// The theme lives on <html data-theme>, set before first paint by the inline script in app/layout.tsx.
// React reads it from there (no copy in state), so the button always matches the page.
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}
const readTheme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

function apply(next: Theme, animate: boolean) {
  const set = () => document.documentElement.setAttribute('data-theme', next);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || still || !('startViewTransition' in document) || document.visibilityState !== 'visible') { set(); return; }
  // The browser may skip or abort the cross-fade (hidden tab, busy frame): the theme must change anyway.
  const t = document.startViewTransition(set);
  t.updateCallbackDone.catch(set);
  t.finished.catch(() => {});
  window.setTimeout(() => { if (document.documentElement.getAttribute('data-theme') !== next) set(); }, 1200);
}

// Switches light/dark, remembers the choice, follows the OS until the visitor picks one, and
// cross-fades the page once with View Transitions where the browser has them.
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const follow = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch {}
      if (!saved) apply(e.matches ? 'light' : 'dark', true);
    };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);

  const dark = theme !== 'light';
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={theme ? dark : undefined}
      onClick={() => {
        const next: Theme = dark ? 'light' : 'dark';
        try { localStorage.setItem(KEY, next); } catch {}
        apply(next, true);
      }}
    >
      <svg className="t-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.6 6.6 0 0 0 10.7 10.7z" /></svg>
      <svg className="t-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
    </button>
  );
}
