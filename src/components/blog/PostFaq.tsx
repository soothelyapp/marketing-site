'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitWords } from '@/components/SplitWords';

type FaqItem = { q: string; a: string };

function wordStagger(count: number) {
  return Math.min(0.025, 0.32 / Math.max(1, count - 1));
}

function BlogQaItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: FaqItem;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(open);
  const [initialOpen] = useState(open);

  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    const el = panelRef.current;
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
        },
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

  const panelId = `blog-qa-${index}`;

  return (
    <div className="sm-qa" data-open={open ? '' : undefined}>
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span>{item.q}</span>
        <span className="sm-qa-icon" aria-hidden="true" />
      </button>
      <div
        className="sm-qa-panel"
        id={panelId}
        ref={panelRef}
        role="region"
        aria-label={item.q}
        aria-hidden={!open || undefined}
        style={{ height: initialOpen ? 'auto' : 0 }}
      >
        <p>
          <SplitWords text={item.a} />
        </p>
      </div>
    </div>
  );
}

export function PostFaq({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="sm-faq-list">
      {items.map((item, i) => (
        <BlogQaItem
          key={item.q}
          item={item}
          index={i}
          open={openIndex === i}
          onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
        />
      ))}
    </div>
  );
}
