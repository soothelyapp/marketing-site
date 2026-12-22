'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Display } from './Display';
import { SplitWords } from './SplitWords';
import { SectionMeta } from './home/SectionMeta';
import { HOME_FAQ, type FaqEntry } from '@/content/faq';
import { LEGAL_PAGES_LIVE } from '@/lib/seo';

const HOVER_DELAY_MS = 120;

function wordStagger(count: number) {
  return Math.min(0.025, 0.32 / Math.max(1, count - 1));
}

function Item({
  q,
  a,
  privacyLink,
  i,
  open,
  onToggle,
  onHoverEnter,
  onHoverLeave,
}: {
  q: string;
  a: string;
  privacyLink?: boolean;
  i: number;
  open: boolean;
  onToggle: () => void;
  onHoverEnter: (pointerType: string) => void;
  onHoverLeave: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(open);
  const [initialOpen] = useState(open);

  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    const el = panel.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('.sm-word'));
    gsap.killTweensOf([el, ...words]);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { height: open ? 'auto' : 0 });
      gsap.set(words, { opacity: 1, y: 0 });
      ScrollTrigger.refresh();
      return;
    }

    if (open) {
      const yOffset = window.matchMedia('(max-width: 760px)').matches ? 4 : 6;
      gsap.to(el, {
        height: 'auto',
        duration: 0.48,
        ease: 'expo.out',
        overwrite: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
      gsap.fromTo(
        words,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          stagger: wordStagger(words.length),
          delay: 0.05,
          ease: 'power2.out',
          overwrite: true,
        }
      );
    } else {
      gsap.to(words, {
        opacity: 0,
        duration: 0.15,
        ease: 'power2.out',
        overwrite: true,
      });
      gsap.to(el, {
        height: 0,
        duration: 0.36,
        delay: 0.05,
        ease: 'power2.inOut',
        overwrite: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  }, [open]);

  return (
    <div
      className="sm-qa"
      data-open={open ? '' : undefined}
      onPointerEnter={(e) => onHoverEnter(e.pointerType)}
      onPointerLeave={onHoverLeave}
    >
      <button type="button" aria-expanded={open} aria-controls={`qa-${i}`} onClick={onToggle}>
        <span>{q}</span>
        <span className="sm-qa-icon" aria-hidden="true" />
      </button>
      <div
        className="sm-qa-panel"
        id={`qa-${i}`}
        ref={panel}
        role="region"
        aria-label={q}
        aria-hidden={!open || undefined}
        style={{ height: initialOpen ? 'auto' : 0 }}
      >
        <p>
          <SplitWords text={a} />
          {privacyLink && LEGAL_PAGES_LIVE && (
            <>
              {' '}Read our <Link href="/privacy" tabIndex={open ? undefined : -1}>Privacy Policy</Link> for details.
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export function Faq({
  items = HOME_FAQ,
  headingAs = 'h2',
  pageTop = false,
  showLabel = true,
}: {
  items?: FaqEntry[];
  headingAs?: 'h1' | 'h2';
  pageTop?: boolean;
  showLabel?: boolean;
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const canHoverRef = useRef(false);
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      canHoverRef.current = mq.matches;
      if (!mq.matches) clearHoverTimer();
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      clearHoverTimer();
    };
  }, [clearHoverTimer]);

  const handleHoverEnter = (idx: number, pointerType: string) => {
    if (!canHoverRef.current || pointerType === 'touch') return;
    clearHoverTimer();
    if (openIndex === idx) return;
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      setOpenIndex(idx);
    }, HOVER_DELAY_MS);
  };

  const handleToggle = (idx: number) => {
    clearHoverTimer();
    setOpenIndex((cur) => (cur === idx ? null : idx));
  };

  return (
    <section
      className={`faq sm-faq${pageTop ? ' sm-sec--page-top' : ''}`}
      id="faq"
      aria-labelledby="faq-h"
    >
      <div className="wrap">
        {showLabel && <SectionMeta label="A few good questions" />}
        <div className="sm-faq-grid">
          <div className="sm-faq-left">
            <Display
              as={headingAs}
              id="faq-h"
              className="display sm-h2"
              parts={['Everything you need to know.']}
            />
            <p className="sm-body-sm" data-reveal>A little clarity before you begin.</p>
            <Link className="sm-btn" href="/#join" scroll={false} data-reveal>
              Join the Waitlist
            </Link>
          </div>

          <div className="sm-faq-list" onPointerLeave={clearHoverTimer}>
            {items.map(({ q, a, privacyLink }, i) => (
              <Item
                key={q}
                q={q}
                a={a}
                privacyLink={privacyLink}
                i={i}
                open={openIndex === i}
                onToggle={() => handleToggle(i)}
                onHoverEnter={(pointerType) => handleHoverEnter(i, pointerType)}
                onHoverLeave={clearHoverTimer}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
