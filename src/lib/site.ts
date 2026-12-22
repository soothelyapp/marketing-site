import { cacheLife, cacheTag } from 'next/cache';

/*
  Site settings the admin edits (backend: GET /v1/site/content, admin: /website/[section]).
  Shapes and defaults mirror backend/src/lib/site.ts, so the page renders the same with or
  without the API. Cached for hours and tagged 'site': the admin (or anyone with the secret)
  can refresh it at once through POST /api/revalidate.
*/
export type SiteContent = {
  settings: { siteName: string; tagline: string; contactEmail: string; contactPhone: string };
  social: { instagram: string; linkedin: string; x: string; youtube: string };
  seo: { title: string; description: string };
};

export const SITE_DEFAULTS: SiteContent = {
  settings: { siteName: 'Soothely', tagline: "Your companion for life's difficult moments.", contactEmail: 'support@soothely.app', contactPhone: '' },
  social: { instagram: '', linkedin: '', x: '', youtube: '' },
  seo: {
    title: 'Soothely | Emotional Well-being Companion App (Waitlist)',
    description: 'Soothely is an emotional well-being app with Soothe, a gentle turtle companion. Guided audio for stress, anxiety and hard moments. Join the waitlist.',
  },
};

function merge(data: Partial<SiteContent> | null): SiteContent {
  return {
    settings: { ...SITE_DEFAULTS.settings, ...(data?.settings ?? {}) },
    social: { ...SITE_DEFAULTS.social, ...(data?.social ?? {}) },
    seo: { ...SITE_DEFAULTS.seo, ...(data?.seo ?? {}) },
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  'use cache';
  cacheLife('hours');
  cacheTag('site');
  const api = process.env.SOOTHELY_API_URL;
  if (!api) return SITE_DEFAULTS;
  try {
    const res = await fetch(`${api.replace(/\/$/, '')}/v1/site/content`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return SITE_DEFAULTS;
    return merge((await res.json()) as Partial<SiteContent>);
  } catch {
    // The API is down or unreachable: the page still renders with the defaults.
    return SITE_DEFAULTS;
  }
}
