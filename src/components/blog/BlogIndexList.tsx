'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { Post } from '@/content/blog/types';
import { formatPostDate, getCategories } from '@/lib/blog';
import { BlogCover } from './BlogCover';

type CategoryFilter = 'All' | Post['category'];

const subscribePopstate = (onChange: () => void) => {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
};

const getSearchCategory = () => new URLSearchParams(window.location.search).get('category');
const getSearchQuery = () => new URLSearchParams(window.location.search).get('q') ?? '';

const matches = (post: Post, query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = [post.title, post.excerpt, post.description, post.category, ...post.keywords].join(' ').toLowerCase();
  return words.every((w) => hay.includes(w));
};

export function BlogIndexList({ posts }: { posts: readonly Post[] }) {
  const categories = getCategories(posts);
  const urlCategory = useSyncExternalStore(subscribePopstate, getSearchCategory, () => null);
  const query = useSyncExternalStore(subscribePopstate, getSearchQuery, () => '');
  const [chosen, setChosen] = useState<CategoryFilter | null>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);

  const validUrlCategory =
    urlCategory && categories.includes(urlCategory as Post['category'])
      ? (urlCategory as Post['category'])
      : null;
  const selected: CategoryFilter = chosen ?? validUrlCategory ?? 'All';

  useEffect(() => {
    const container = listWrapRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll<HTMLElement>('.blog-pop-item'));
    if (!items.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    container.setAttribute('data-reveal-ready', '1');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    const vh = window.innerHeight || 800;
    items.forEach((el) => {
      if (el.classList.contains('is-in')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [selected, query, posts.length]);

  if (!posts.length) {
    return (
      <div className="blog-empty">
        <p className="sm-body">New articles are on the way. Check back soon.</p>
      </div>
    );
  }

  const visiblePosts = (selected === 'All' ? posts : posts.filter((post) => post.category === selected)).filter((post) =>
    matches(post, query),
  );

  const clearSearch = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('q');
    window.history.replaceState(window.history.state, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const [featured, ...rest] = visiblePosts;

  const filters: CategoryFilter[] = ['All', ...categories];

  return (
    <div className="blog-collection" id="articles">
      {categories.length > 0 && (
        <div className="blog-filter-bar" role="group" aria-label="Filter articles by category">
          {filters.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                className={`blog-filter-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setChosen(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div ref={listWrapRef} aria-live="polite" aria-atomic="false">
        {query.trim() && (
          <p className="blog-search-status">
            {visiblePosts.length
              ? `${visiblePosts.length} ${visiblePosts.length === 1 ? 'article' : 'articles'} for \u201c${query.trim()}\u201d`
              : `No articles for \u201c${query.trim()}\u201d yet. Try anxiety, sleep or breathing.`}{' '}
            <button type="button" className="blog-search-clear" onClick={clearSearch}>
              Clear search
            </button>
          </p>
        )}
        {featured && (
          <article className="blog-feature-wrap blog-pop-item" key={featured.slug}>
            <Link href={`/blog/${featured.slug}`} className="blog-feature">
              <div className="blog-feature-media">
                <BlogCover category={featured.category} size="lg" />
              </div>
              <div className="blog-feature-content">
                <div className="blog-row-meta">
                  <span className="blog-cat">{featured.category}</span>
                  <span className="blog-sep" aria-hidden="true">·</span>
                  <span className="blog-read-time">{featured.readingMinutes} min read</span>
                </div>
                <h2 className="blog-feature-title">
                  <span className="blog-title-line">{featured.title}</span>
                </h2>
                <p className="blog-feature-excerpt">{featured.excerpt}</p>
                <div className="blog-feature-foot">
                  <time className="blog-date" dateTime={featured.published}>
                    {formatPostDate(featured.published, 'short')}
                  </time>
                  <span className="blog-read-link">
                    Read the article
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {rest.length > 0 && (
          <ul className="blog-list">
            {rest.map((post, idx) => (
              <li
                className={`blog-row blog-pop-item${idx % 2 === 1 ? ' is-alt' : ''}`}
                key={post.slug}
              >
                <article className="blog-row-article">
                  <Link href={`/blog/${post.slug}`} className="blog-row-link">
                    <div className="blog-row-media">
                      <BlogCover category={post.category} size="md" />
                    </div>
                    <div className="blog-row-content">
                      <div className="blog-row-meta">
                        <span className="blog-cat">{post.category}</span>
                        <span className="blog-sep" aria-hidden="true">·</span>
                        <span className="blog-read-time">{post.readingMinutes} min read</span>
                      </div>
                      <h2 className="blog-row-title">
                        <span className="blog-title-line">{post.title}</span>
                      </h2>
                      <p className="blog-row-excerpt">{post.excerpt}</p>
                      <time className="blog-date blog-row-date" dateTime={post.published}>
                        {formatPostDate(post.published, 'short')}
                      </time>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
