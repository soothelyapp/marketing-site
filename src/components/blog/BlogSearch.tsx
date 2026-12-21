'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
};
const getQuery = () => new URLSearchParams(window.location.search).get('q') ?? '';

/*
  Search box for the blog header. It keeps the query in the URL (?q=) and tells the list
  through a popstate event, so the header and the list stay separate components.
  Without JavaScript the form still submits to /blog?q=.
*/
export function BlogSearch() {
  const value = useSyncExternalStore(subscribe, getQuery, () => '');

  const update = (next: string) => {
    const url = new URL(window.location.href);
    if (next.trim()) url.searchParams.set('q', next);
    else url.searchParams.delete('q');
    window.history.replaceState(window.history.state, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <form
      className="blog-search"
      role="search"
      action="/blog"
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
    >
      <label htmlFor="blog-q" className="sr-only">
        Search articles
      </label>
      <svg className="blog-search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13.2 13.2 17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <input
        id="blog-q"
        name="q"
        type="search"
        autoComplete="off"
        placeholder="Search articles"
        value={value}
        onChange={(e) => update(e.target.value)}
      />
      <button type="submit" className="blog-search-btn">
        Search
      </button>
    </form>
  );
}
