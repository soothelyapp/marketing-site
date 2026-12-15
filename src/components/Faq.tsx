'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Display } from './Display';
import { FAQ } from '@/content/home';

function Item({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Opens on hover where there is a mouse; tap or click everywhere.
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function toggle() { setTo(!open); }
  function setTo(next: boolean) {
    if (next === open) return;
    setOpen(next);
    const el = panel.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.height = next ? 'auto' : '0'; return; }
    gsap.to(el, { height: next ? 'auto' : 0, duration: next ? 0.6 : 0.45, ease: next ? 'expo.out' : 'power2.inOut', overwrite: true, onComplete: () => ScrollTrigger.refresh() });
  }

  return (
    <div className="qa" data-open={open ? '' : undefined} onPointerEnter={() => { if (canHover()) setTo(true); }} onPointerLeave={() => { if (canHover()) setTo(false); }}>
      <button type="button" aria-expanded={open} aria-controls={`qa-${i}`} onClick={toggle}>{q}<i aria-hidden="true" /></button>
      <div className="a" id={`qa-${i}`} ref={panel} role="region" aria-label={q}><p>{a}</p></div>
    </div>
  );
}

export function Faq({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' } = {}) {
  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-h" data-roam="sit" data-roam-anchor=".sec-head" data-roam-at="0.2,1,0,56" data-roam-say="Questions? I’ve got answers.">
      <div className="wrap faq-grid">
        <div className="sec-head"><div className="eyebrow">FAQ</div><Display as={headingAs} id="faq-h" className="display h2" parts={['Questions, ', ['gently'], ' answered.']} /></div>
        <div className="faq-list" data-stagger>{FAQ.map(([q, a], i) => <Item key={q} q={q} a={a} i={i} />)}</div>
      </div>
    </section>
  );
}
