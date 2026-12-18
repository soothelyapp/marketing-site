import { cacheLife } from 'next/cache';
import Link from 'next/link';
import { HELPLINE } from '@/content/home';
import { NAV_ITEMS } from '@/content/nav';
import type { SiteContent } from '@/lib/site';

const SOCIAL: [keyof SiteContent['social'], string][] = [['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['x', 'X'], ['youtube', 'YouTube']];

async function getCurrentYear(): Promise<number> {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

// Contact details and social links come from the admin (site settings); empty ones are hidden.
export async function Footer({ site }: { site: SiteContent }) {
  const year = await getCurrentYear();
  const links = SOCIAL.filter(([k]) => site.social[k]);

  return (
    <footer className="foot" data-roam-say="Bye for now. Rest well.">
      <div className="wrap foot-wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="brand foot-logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
              <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
              {site.settings.siteName}
            </Link>
            <p className="foot-tagline">{site.settings.tagline}</p>
            <p className="foot-disclaimer">{site.settings.siteName} is a wellbeing app, not a medical service.</p>
          </div>

          <div className="foot-nav">
            <p className="foot-title" id="foot-pages">Pages</p>
            <nav className="foot-list" aria-labelledby="foot-pages">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}>{item.label}</Link>
              ))}
              <Link href="/#join" scroll={false}>Join the early list</Link>
            </nav>
          </div>

          <div className="foot-legal">
            <p className="foot-title" id="foot-legal">Legal</p>
            <nav className="foot-list" aria-labelledby="foot-legal">
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/delete-account">Delete account</Link>
            </nav>
          </div>

          <div className="foot-help">
            <p className="foot-title" id="foot-help">Need help now?</p>
            <div className="foot-helplines" aria-labelledby="foot-help">
              <a className="foot-phone" href={`tel:${HELPLINE.number}`}>
                <span>{HELPLINE.name}</span>{' '}
                <strong className="foot-num">{HELPLINE.number}</strong>
              </a>
              <a className="foot-phone" href={`tel:${HELPLINE.emergency}`}>
                <span>Emergency</span>{' '}
                <strong className="foot-num">{HELPLINE.emergency}</strong>
              </a>
            </div>
            {(site.settings.contactEmail || site.settings.contactPhone || links.length > 0) && (
              <div className="foot-contact">
                {site.settings.contactEmail && (
                  <a className="foot-email" href={`mailto:${site.settings.contactEmail}`}>
                    {site.settings.contactEmail}
                  </a>
                )}
                {site.settings.contactPhone && (
                  <a className="foot-email" href={`tel:${site.settings.contactPhone.replace(/\s/g, '')}`}>
                    {site.settings.contactPhone}
                  </a>
                )}
                {links.length > 0 && (
                  <div className="foot-social">
                    {links.map(([k, label]) => (
                      <a key={k} href={site.social[k]} rel="noopener noreferrer" target="_blank">
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="foot-bottom">
          <p className="foot-copy">© {year} {site.settings.siteName}</p>
        </div>
      </div>
    </footer>
  );
}
