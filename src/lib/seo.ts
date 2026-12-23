import type { Metadata } from 'next';

// One place for the site's public address, so canonical links, the sitemap and share
// cards all agree. soothely.app redirects to www, so www is the canonical host.
// Production always uses the real domain; previews and local dev use NEXT_PUBLIC_SITE_URL when set.
export const SITE_URL = (
  process.env.VERCEL_ENV === 'production' ? 'https://www.soothely.app' : process.env.NEXT_PUBLIC_SITE_URL || 'https://www.soothely.app'
).replace(/\/$/, '');
export const SITE_NAME = 'Soothely';
export const DEFAULT_DESCRIPTION =
  "Your companion for life's difficult moments. Guided audio experiences to help you navigate difficult emotions, find moments of calm and build healthier everyday habits.";

// The generated share card (app/opengraph-image.tsx).
const SHARE_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: "Soothely. Pause. Breathe. Restore." };

// Per-page metadata: title, description, canonical link and matching share card text.
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website', locale: 'en_IN', images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
  };
}

// Shows the links to /privacy, /terms and /delete-account. True on this branch because the pages
// are here; it goes live only when legal-pages is merged into main.
export const LEGAL_PAGES_LIVE: boolean = true;
