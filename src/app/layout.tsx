import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import { Funnel_Display, Funnel_Sans } from 'next/font/google';
import { getSiteContent } from '@/lib/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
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

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  return {
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
    title: site.seo.title,
    description: site.seo.description,
    icons: { icon: '/brand/sooth.svg' },
    openGraph: { title: site.seo.title, description: site.seo.description, siteName: site.settings.siteName, type: 'website' },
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
        <Header siteName={site.settings.siteName} />
        <Suspense fallback={null}>
          <Motion />
        </Suspense>
        {children}
        <Footer site={site} />
      </body>
    </html>
  );
}
