import Link from 'next/link';
import { HELPLINE } from '@/content/home';
import type { SiteContent } from '@/lib/site';

const EXPLORE = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About' },
  { href: '/safety', label: 'Safety' },
  { href: '/faq', label: 'FAQs' },
  { href: '/blog', label: 'Blog' },
] as const;

export function Footer({ site }: { site: SiteContent }) {
  const email = site.settings.contactEmail.trim();

  return (
    <footer className="foot sm-foot" data-roam-say="Bye for now. Rest well.">
      <div className="wrap">
        <div className="sm-foot-grid">
          <div className="sm-foot-lead">
            <p className="sm-foot-signoff">
              <span className="sm-foot-signoff-line">Make space for a</span>{' '}
              <span className="sm-foot-signoff-line">little calm.</span>
            </p>
            <p className="sm-foot-sub">
              Life can be difficult. You don&apos;t have to navigate every moment alone.
            </p>
            <Link className="sm-btn sm-btn--light" href="/#join" scroll={false}>
              Join the Waitlist
            </Link>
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
            <p className="sm-foot-h" id="foot-legal">Legal</p>
            <nav className="sm-foot-links" aria-labelledby="foot-legal">
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/delete-account">Delete account</Link>
            </nav>
          </div>

          <div className="sm-foot-col">
            <p className="sm-foot-h" id="foot-help">Need help now?</p>
            <div className="sm-foot-links" aria-labelledby="foot-help">
              <a href={`tel:${HELPLINE.number}`}>
                {HELPLINE.name}
                <strong className="sm-foot-num">{HELPLINE.number}</strong>
              </a>
              <a href={`tel:${HELPLINE.emergency}`}>
                Emergency
                <strong className="sm-foot-num">{HELPLINE.emergency}</strong>
              </a>
            </div>
          </div>

          <div className="sm-foot-col sm-foot-brand-note">
            <p className="sm-foot-brand-name">Soothely</p>
            <p className="sm-foot-brand-line">Pause. Breathe. Restore.</p>
            <p className="sm-foot-brand-desc">Your companion for life&apos;s difficult moments.</p>
            {email && (
              <div className="sm-foot-links">
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            )}
          </div>
        </div>

        <div className="sm-foot-bottom">
          <p>© Soothely. All rights reserved.</p>
          <p>Soothely is an emotional well-being companion, not a medical service.</p>
        </div>
      </div>
    </footer>
  );
}
