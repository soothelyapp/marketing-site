'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { Post } from '@/content/blog/types';
import { formatPostDate, getCategories } from '@/lib/blog';

type CategoryFilter = 'All' | Post['category'];

const subscribePopstate = (onChange: () => void) => {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
};

const getSearchCategory = () => new URLSearchParams(window.location.search).get('category');

export function BlogIndexList({ posts }: { posts: readonly Post[] }) {
  const categories = getCategories(posts);
  const urlCategory = useSyncExternalStore(subscribePopstate, getSearchCategory, () => null);
  const [chosen, setChosen] = useState<CategoryFilter | null>(null);

  if (!posts.length) {
    return (
      <div className="blog-empty">
        <p className="sm-body">New articles are on the way. Check back soon.</p>
      </div>
    );
  }

  const validUrlCategory =
    urlCategory && categories.includes(urlCategory as Post['category'])
      ? (urlCategory as Post['category'])
      : null;
  const selected: CategoryFilter = chosen ?? validUrlCategory ?? 'All';

  const visiblePosts =
    selected === 'All' ? posts : posts.filter((post) => post.category === selected);
  const [featured, ...rest] = visiblePosts;

  const filters: CategoryFilter[] = ['All', ...categories];

  return (
    <div className="blog-collection">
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

      <div aria-live="polite" aria-atomic="false">
        {featured && (
          <article className="blog-feature">
            <div className="blog-feature-meta">
              <span className="blog-cat">{featured.category}</span>
            </div>
            <div className="blog-feature-body">
              <h2 className="blog-feature-title">
                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="blog-feature-excerpt">{featured.excerpt}</p>
            </div>
            <div className="blog-feature-foot">
              <span className="blog-read-time">{featured.readingMinutes} min read</span>
              <time className="blog-date" dateTime={featured.published}>
                {formatPostDate(featured.published, 'short')}
              </time>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <ul className="blog-list">
            {rest.map((post) => (
              <li className="blog-row" key={post.slug}>
                <article className="blog-row-inner">
                  <div className="blog-row-meta">
                    <span className="blog-cat">{post.category}</span>
                    <span className="blog-sep" aria-hidden="true">·</span>
                    <span className="blog-read-time">{post.readingMinutes} min read</span>
                  </div>
                  <h2 className="blog-row-title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-row-excerpt">{post.excerpt}</p>
                  <time className="blog-date blog-row-date" dateTime={post.published}>
                    {formatPostDate(post.published, 'short')}
                  </time>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
