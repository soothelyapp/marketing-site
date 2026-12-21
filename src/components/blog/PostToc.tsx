'use client';

import { useEffect, useId, useState } from 'react';
import type { HeadingItem } from '@/lib/blog';

export function PostToc({ headings }: { headings: readonly HeadingItem[] }) {
  const [activeId, setActiveId] = useState<string>(() => headings[0]?.id ?? '');
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!headings.length) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const visibleIds = new Set<string>();

    const pickByScroll = () => {
      const marker = window.innerHeight * 0.28;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= marker) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleIds.add(entry.target.id);
          else visibleIds.delete(entry.target.id);
        }

        if (visibleIds.size > 0) {
          const firstVisible = headings.find((h) => visibleIds.has(h.id));
          if (firstVisible) {
            setActiveId(firstVisible.id);
            return;
          }
        }
        pickByScroll();
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: [0, 1] },
    );

    elements.forEach((el) => io.observe(el));

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (visibleIds.size === 0) pickByScroll();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    pickByScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [headings]);

  if (!headings.length) return null;

  return (
    <aside className="blog-toc" aria-label="On this page">
      <p className="blog-toc-h">On this page</p>
      <button
        type="button"
        className="blog-toc-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>Contents</span>
        <svg
          className={`blog-toc-chevron${open ? ' is-open' : ''}`}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div id={panelId} className="blog-toc-panel" data-open={open ? '' : undefined}>
        <nav className="blog-toc-nav" aria-label="Article sections">
          <ol className="blog-toc-list">
            {headings.map((h) => {
              const isActive = activeId === h.id;
              return (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {h.text}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
}
