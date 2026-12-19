'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AppShot } from '@/components/AppShot';

export type ScreenId =
  | 'home'
  | 'comfort'
  | 'feel-anxious'
  | 'feel-sad'
  | 'feel-lonely'
  | 'feel-angry'
  | 'feel-overwhelmed'
  | 'support';

type HotspotShape = 'rect' | 'round' | 'row';

type Hotspot = {
  id: string;
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
  shape?: HotspotShape;
  action:
    | { type: 'go'; to: ScreenId }
    | { type: 'back' }
    | { type: 'toast'; message: string };
};

type ScreenDef = {
  base: string;
  alt: string;
  hotspots: readonly Hotspot[];
};

const TOAST_MS = 2000;
const FADE_MS = 250;

const CLOSE_HOTSPOT: Hotspot = {
  id: 'close',
  label: 'Close',
  left: 6.15,
  top: 7.58,
  width: 10.26,
  height: 4.74,
  shape: 'round',
  action: { type: 'back' },
};

const HELP_HOTSPOT: Hotspot = {
  id: 'help',
  label: 'Get help now',
  left: 73.59,
  top: 7.58,
  width: 20.26,
  height: 4.74,
  shape: 'rect',
  action: { type: 'go', to: 'support' },
};

function feelScreen(key: string, name: string): ScreenDef {
  return {
    base: `/app/feel-${key}`,
    alt: `10-minute reset for feeling ${name}`,
    hotspots: [
      {
        ...CLOSE_HOTSPOT,
        label: 'End the reset',
      },
      {
        id: 'play',
        label: 'Play',
        left: 40,
        top: 77.01,
        width: 20,
        height: 9.24,
        shape: 'round',
        action: { type: 'toast', message: 'Audio plays in the app.' },
      },
    ],
  };
}

const SCREENS: Record<ScreenId, ScreenDef> = {
  home: {
    base: '/app/home',
    alt: 'Soothely home screen',
    hotspots: [
      HELP_HOTSPOT,
      {
        id: 'soothe-me',
        label: 'Open Soothe Me',
        left: 6.15,
        top: 58.65,
        width: 51.28,
        height: 8.53,
        shape: 'rect',
        action: { type: 'go', to: 'comfort' },
      },
    ],
  },
  comfort: {
    base: '/app/comfort',
    alt: 'Feeling picker',
    hotspots: [
      CLOSE_HOTSPOT,
      HELP_HOTSPOT,
      {
        id: 'anxious',
        label: 'Anxious: open the 10-minute reset',
        left: 0,
        top: 25.59,
        width: 100,
        height: 14.69,
        shape: 'row',
        action: { type: 'go', to: 'feel-anxious' },
      },
      {
        id: 'sad',
        label: 'Sad: open the 10-minute reset',
        left: 0,
        top: 40.28,
        width: 100,
        height: 14.69,
        shape: 'row',
        action: { type: 'go', to: 'feel-sad' },
      },
      {
        id: 'lonely',
        label: 'Lonely: open the 10-minute reset',
        left: 0,
        top: 55.09,
        width: 100,
        height: 14.69,
        shape: 'row',
        action: { type: 'go', to: 'feel-lonely' },
      },
      {
        id: 'angry',
        label: 'Angry: open the 10-minute reset',
        left: 0,
        top: 69.79,
        width: 100,
        height: 14.69,
        shape: 'row',
        action: { type: 'go', to: 'feel-angry' },
      },
      {
        id: 'overwhelmed',
        label: 'Overwhelmed: open the 10-minute reset',
        left: 0,
        top: 84.6,
        width: 100,
        height: 15.4,
        shape: 'row',
        action: { type: 'go', to: 'feel-overwhelmed' },
      },
    ],
  },
  'feel-anxious': feelScreen('anxious', 'anxious'),
  'feel-sad': feelScreen('sad', 'sad'),
  'feel-lonely': feelScreen('lonely', 'lonely'),
  'feel-angry': feelScreen('angry', 'angry'),
  'feel-overwhelmed': feelScreen('overwhelmed', 'overwhelmed'),
  support: {
    base: '/app/support',
    alt: 'Get Support screen',
    hotspots: [CLOSE_HOTSPOT],
  },
};

const ALL_SCREEN_IDS = Object.keys(SCREENS) as ScreenId[];
const preloadedUrls = new Set<string>();

function preloadScreenImages(exclude: ScreenId) {
  if (typeof window === 'undefined') return;
  const theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const otherTheme = theme === 'light' ? 'dark' : 'light';
  const queue = (suffix: string) => {
    for (const id of ALL_SCREEN_IDS) {
      if (id === exclude) continue;
      const src = `${SCREENS[id].base}-${suffix}.webp`;
      if (preloadedUrls.has(src)) continue;
      preloadedUrls.add(src);
      const img = new window.Image();
      img.decoding = 'async';
      img.src = src;
    }
  };
  queue(theme);
  queue(otherTheme);
}

export function InteractivePhone({
  initialScreen,
  eager = false,
}: {
  initialScreen: ScreenId;
  eager?: boolean;
}) {
  const [history, setHistory] = useState<ScreenId[]>([initialScreen]);
  const [exitingScreen, setExitingScreen] = useState<ScreenId | null>(null);
  const [transitionId, setTransitionId] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const hotspotsRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const preloadedRef = useRef(false);

  const current = history[history.length - 1];
  const hasLeftStart = history.length > 1 || current !== initialScreen;
  const def = SCREENS[current];

  const triggerPreload = useCallback(() => {
    if (preloadedRef.current) return;
    preloadedRef.current = true;
    preloadScreenImages(initialScreen);
  }, [initialScreen]);

  const clearToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const focusFirstHotspot = useCallback(() => {
    requestAnimationFrame(() => {
      const first = hotspotsRef.current?.querySelector<HTMLButtonElement>('button');
      first?.focus({ preventScroll: true });
    });
  }, []);

  const transitionTo = useCallback(
    (from: ScreenId, nextHistory: ScreenId[], moveFocus: boolean) => {
      const next = nextHistory[nextHistory.length - 1];
      if (next === from) return;
      clearToast();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      if (!reduce) {
        setExitingScreen(from);
        fadeTimerRef.current = window.setTimeout(() => {
          setExitingScreen(null);
          fadeTimerRef.current = null;
        }, FADE_MS);
      } else {
        setExitingScreen(null);
      }
      setHistory(nextHistory);
      setTransitionId((n) => n + 1);
      setAnnouncement(SCREENS[next].alt);
      if (moveFocus) focusFirstHotspot();
    },
    [clearToast, focusFirstHotspot],
  );

  const handleHotspot = useCallback(
    (hotspot: Hotspot, fromKeyboard: boolean) => {
      triggerPreload();
      if (hotspot.action.type === 'go') {
        transitionTo(current, [...history, hotspot.action.to], fromKeyboard);
        return;
      }
      if (hotspot.action.type === 'back') {
        if (history.length > 1) {
          transitionTo(current, history.slice(0, -1), fromKeyboard);
        } else if (current !== 'home') {
          transitionTo(current, [...history, 'home'], fromKeyboard);
        }
        return;
      }
      const message = hotspot.action.message;
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast(message);
      setAnnouncement(message);
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, TOAST_MS);
    },
    [current, history, transitionTo, triggerPreload],
  );

  const handleReset = useCallback((moveFocus: boolean) => {
    transitionTo(current, [initialScreen], moveFocus);
  }, [current, initialScreen, transitionTo]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (fadeTimerRef.current !== null) window.clearTimeout(fadeTimerRef.current);
    };
  }, []);

  return (
    <div
      className="ip-wrap"
      onPointerEnter={triggerPreload}
      onFocusCapture={triggerPreload}
    >
      <div className="phone sm-phone ip-phone">
        <div className="screen ip-screen">
          <div className="ip-layers">
            {exitingScreen && (
              <div className="ip-layer ip-layer--exit" aria-hidden="true">
                <AppShot base={SCREENS[exitingScreen].base} alt="" eager hidden />
              </div>
            )}
            <div
              key={`${current}-${transitionId}`}
              className={`ip-layer${transitionId > 0 ? ' ip-layer--enter' : ''}`}
            >
              <AppShot
                base={def.base}
                alt={def.alt}
                eager={eager || transitionId > 0}
              />
            </div>
          </div>

          <div className="ip-hotspots" ref={hotspotsRef}>
            {def.hotspots.map((hotspot) => {
              const shapeClass = hotspot.shape ? ` ip-hit--${hotspot.shape}` : '';
              return (
                <button
                  key={`${current}-${hotspot.id}`}
                  type="button"
                  className={`ip-hit${shapeClass}`}
                  aria-label={hotspot.label}
                  style={{
                    left: `${hotspot.left}%`,
                    top: `${hotspot.top}%`,
                    width: `${hotspot.width}%`,
                    height: `${hotspot.height}%`,
                  }}
                  onClick={(e) => handleHotspot(hotspot, e.detail === 0)}
                />
              );
            })}
          </div>

          <div className={`ip-toast${toast ? ' is-on' : ''}`} aria-hidden="true">
            {toast}
          </div>
        </div>
      </div>

      <p className="sr" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>

      <div className="ip-hint">
        <span className="ip-hint-text">Tap the screen to try it.</span>
        {hasLeftStart && (
          <button type="button" className="ip-reset" onClick={(e) => handleReset(e.detail === 0)}>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
