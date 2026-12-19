'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Display } from './Display';
import { SectionMeta } from './home/SectionMeta';
import { FAQ } from '@/content/faq';

function Item({ q, a, i, defaultOpen = false }: { q: string; a: string; i: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panel = useRef<HTMLDivElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    const el = panel.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.height = next ? 'auto' : '0';
      return;
    }
    gsap.to(el, {
      height: next ? 'auto' : 0,
      duration: next ? 0.5 : 0.38,
      ease: next ? 'expo.out' : 'power2.inOut',
      overwrite: true,
      onComplete: () => ScrollTrigger.refresh(),
    });
  }

  return (
    <div className="sm-qa" data-open={open ? '' : undefined}>
      <button type="button" aria-expanded={open} aria-controls={`qa-${i}`} onClick={toggle}>
        <span>{q}</span>
        <span className="sm-qa-icon" aria-hidden="true" />
      </button>
      <div
        className="sm-qa-panel"
        id={`qa-${i}`}
        ref={panel}
        role="region"
        aria-label={q}
        style={{ height: defaultOpen ? 'auto' : 0 }}
      >
        <p>{a}</p>
      </div>
    </div>
  );
}

export function Faq({
  headingAs = 'h2',
  indexLabel = '[005]',
  pageTop = false,
}: {
  headingAs?: 'h1' | 'h2';
  indexLabel?: string;
  pageTop?: boolean;
} = {}) {
  return (
    <section
      className={`faq sm-faq${pageTop ? ' sm-sec--page-top' : ''}`}
      id="faq"
      aria-labelledby="faq-h"
    >
      <div className="wrap">
        <SectionMeta label="/ A FEW GOOD QUESTIONS" index={indexLabel} />
        <div className="sm-faq-grid">
          <div className="sm-faq-left">
            <Display
              as={headingAs}
              id="faq-h"
              className="display sm-h2"
              parts={['Everything you need to know.']}
            />
            <p className="sm-body-sm">A little clarity before you begin.</p>
            <Link className="sm-btn" href="/#join" scroll={false}>
              Join the Waitlist
            </Link>
          </div>

          <div className="sm-faq-list">
            {FAQ.map(([q, a], i) => (
              <Item key={q} q={q} a={a} i={i} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
