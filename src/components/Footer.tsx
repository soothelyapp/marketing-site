import Link from 'next/link';
import { HELPLINE } from '@/content/home';
import { LEGAL_PAGES_LIVE } from '@/lib/seo';
import type { SiteContent } from '@/lib/site';
import { StoreBadges } from './StoreBadges';

const EXPLORE = [
  { href: '/blog', label: 'Blog' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About' },
  { href: '/safety', label: 'Safety' },
  { href: '/faq', label: 'FAQs' },
] as const;

export function Footer({ site }: { site: SiteContent }) {
  const email = site.settings.contactEmail.trim();

  return (
    <footer className="foot sm-foot" data-roam-say="Bye for now. Rest well.">
      <div className="wrap">
        <div className="sm-foot-grid">
          <div className="sm-foot-lead">
            <p className="sm-foot-signoff">
              <span className="sm-foot-signoff-line">Soothely.</span>{' '}
              <span className="sm-foot-signoff-line">Pause. Breathe. Restore.</span>
            </p>
            <p className="sm-foot-sub">
              If difficult feelings persist or interfere with daily life, consider speaking with a qualified mental health professional.
            </p>
            <StoreBadges />
          </div>

          <div className="sm-foot-col">
            <p className="sm-foot-h">Help in India</p>
            <p className="sm-foot-help">
              <a href={`tel:${HELPLINE.number}`}>
                {HELPLINE.name} <strong>{HELPLINE.number}</strong>
              </a>{' '}
              for mental health support. Call{' '}
              <a href={`tel:${HELPLINE.emergency}`}>
                <strong>{HELPLINE.emergency}</strong>
              </a>{' '}
              if you’re in immediate danger.
            </p>
          </div>

          <div className="sm-foot-col">
            <p className="sm-foot-h" id="foot-explore">Explore</p>
            <nav className="sm-foot-links" aria-labelledby="foot-explore">
              {EXPLORE.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="sm-foot-col">
            {email && (
              <>
                <p className="sm-foot-h">Contact</p>
                <div className="sm-foot-links">
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </>
            )}
            {LEGAL_PAGES_LIVE && (
              <>
                <p className="sm-foot-h" id="foot-legal">Legal</p>
                <nav className="sm-foot-links" aria-labelledby="foot-legal">
                  <Link href="/privacy">Privacy Policy</Link>
                  <Link href="/terms">Terms &amp; Conditions</Link>
                </nav>
              </>
            )}
          </div>
        </div>

        <div className="sm-foot-bottom">
          <p>© Soothely. All rights reserved.</p>
          <p>Soothely supports everyday emotional well-being. It does not provide medical advice, diagnosis, treatment or emergency services.</p>
        </div>
      </div>
    </footer>
  );
}
