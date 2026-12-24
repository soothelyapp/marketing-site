import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import { Funnel_Display, Funnel_Sans } from 'next/font/google';
import { getSiteContent } from '@/lib/site';
import { SITE_URL } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
import { Snow } from '@/components/Snow';
import '@/styles/tokens.css';
import '@/styles/soothe.css';
import '@/styles/phones.css';
import '@/styles/signup.css';
import '@/styles/roam.css';
import '@/styles/brand.css';
import '@/styles/home.css';
import './globals.css';

// Funnel Display (headlines, lowercase) and Funnel Sans (text), as in the app.
const display = Funnel_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const sans = Funnel_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

// Light or dark before the first paint: the visitor's saved choice, else their system setting.
const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('soothely-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)})()`;

// Mark motion-safe pages before first paint so reveal start states never flash and no-JS / reduced-motion stay visible.
const MOTION_SCRIPT = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ok')}}catch(e){}})()`;

const SAME_AS = (site: { social: Record<string, string> }) => Object.values(site.social).filter(Boolean);

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: site.seo.title,
    description: site.seo.description,
    applicationName: site.settings.siteName,
    keywords: ['emotional well-being', 'calm', 'anxiety', 'stress', 'guided audio', 'breathing exercises', 'self-care app', 'mental wellness India'],
    category: 'health',
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: { title: site.seo.title, description: site.seo.description, siteName: site.settings.siteName, type: 'website', locale: 'en_IN', url: '/' },
    twitter: { card: 'summary_large_image', title: site.seo.title, description: site.seo.description },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F1E5' },
    { media: '(prefers-color-scheme: dark)', color: '#161E33' },
  ],
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const site = await getSiteContent();
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body data-layout="classic" data-art="shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: site.settings.siteName, alternateName: ['Soothely app', 'soothely.app'], url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png`, width: 192, height: 192 }, image: `${SITE_URL}/opengraph-image`, description: 'Soothely is an emotional well-being app with Soothe, a gentle turtle companion, guiding short audio experiences for stress, anxiety, sadness and difficult moments.', disambiguatingDescription: 'Soothely is an emotional well-being app with a turtle companion named Soothe. It is a different product from other apps with similar names, such as tinnitus relief apps.', areaServed: { '@type': 'Country', name: 'India' }, email: site.settings.contactEmail || undefined, ...(SAME_AS(site).length ? { sameAs: SAME_AS(site) } : {}) },
                { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: site.settings.siteName, alternateName: 'Soothely app', url: SITE_URL, description: site.seo.description, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#org` } },
                { '@type': 'MobileApplication', '@id': `${SITE_URL}/#app`, name: 'Soothely', alternateName: 'Soothely: calm for difficult moments', url: SITE_URL, description: site.seo.description, disambiguatingDescription: 'Soothely is an emotional well-being app with a turtle companion named Soothe, offering guided audio for stress, anxiety, sadness and sleep. It is not a tinnitus app.', applicationCategory: 'HealthApplication', applicationSubCategory: 'Emotional well-being', inLanguage: 'en-IN', audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: 'India' } }, featureList: ['Soothe Me: guided audio experiences by emotion', 'Guided breathing exercises', 'Morning Mantra', 'Evening Wind Down'], image: `${SITE_URL}/opengraph-image`, publisher: { '@id': `${SITE_URL}/#org` }, author: { '@id': `${SITE_URL}/#org` } },
              ],
            }),
          }}
        />
        <Header siteName={site.settings.siteName} />
        <Suspense fallback={null}>
          <Motion />
        </Suspense>
        {children}
        <Footer site={site} />
        <Snow />
      </body>
    </html>
  );
}
