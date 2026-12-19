import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { Display } from '@/components/Display';
import { Sea } from '@/components/Sea';
import { SectionMeta } from '@/components/home/SectionMeta';
import { NAV_ITEMS } from '@/content/nav';
import { HELPLINE } from '@/content/home';

export const metadata: Metadata = {
  title: 'Page not found — Soothely',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageTransition>
      <section className="nf-sec" aria-labelledby="nf-h">
        <div className="nf-stars" aria-hidden="true" />

        <div className="wrap nf-inner">
          <SectionMeta label="/ PAGE NOT FOUND" index="[404]" />

          <div className="nf-content">
            <Display
              as="h1"
              id="nf-h"
              className="display nf-h1"
              parts={['This page has ', ['drifted'], ' away.']}
            />

            <p className="nf-body">
              It&apos;s okay. Even the best currents take us somewhere unexpected. Let&apos;s take this one step at a time and find your way back.
            </p>

            <div className="nf-actions">
              <Link className="sm-btn" href="/" data-magnet>
                Back to home
              </Link>
              <Link className="sm-link" href="/#join" scroll={false}>
                Join the Waitlist
              </Link>
            </div>

            <nav className="nf-nav" aria-labelledby="nf-nav-label">
              <p className="sm-small-label" id="nf-nav-label">
                Or try one of these
              </p>
              <ul className="nf-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="nf-help">
              Need help right now? Call {HELPLINE.name}{' '}
              <a href={`tel:${HELPLINE.number}`}>{HELPLINE.number}</a> or{' '}
              <a href={`tel:${HELPLINE.emergency}`}>{HELPLINE.emergency}</a>.
            </p>
          </div>
        </div>

        <div className="nf-sea">
          <Sea
            config={{ base: 140, amp: 18, f: 2, speed: 0.8 }}
          />
        </div>
      </section>
    </PageTransition>
  );
}
