import { Suspense } from 'react';
import Link from 'next/link';
import { NavLinks } from './NavLinks';
import { MobileMenu } from './MobileMenu';
import { NAV_ITEMS } from '@/content/nav';
import { ThemeToggle } from './ThemeToggle';

function NavLinksFallback() {
  return (
    <nav className="nav-links" aria-label="Sections">
      {NAV_ITEMS.map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function MobileMenuFallback() {
  return (
    <div className="nav-mobile">
      <button
        type="button"
        className="nav-menu-btn"
        aria-expanded={false}
        aria-controls="mobile-menu-panel"
        aria-label="Open menu"
        disabled
      >
        <svg className="nav-menu-wave-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 9c2.2-2.2 5.3-2.2 7.5 0s5.3 2.2 7.5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4.5 15c2.2-2.2 5.3-2.2 7.5 0s5.3 2.2 7.5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

export function Header({ siteName }: { siteName: string }) {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
            <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
          </span>
          <span className="brand-name">{siteName}</span>
        </Link>
        <div className="nav-end">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
          <ThemeToggle />
          <Link className="btn nav-cta" href="/#join" scroll={false} data-magnet aria-label="Join the Waitlist"><span className="nav-cta-long">Join the Waitlist</span><span className="nav-cta-short" aria-hidden="true">Join</span></Link>
          <Suspense fallback={<MobileMenuFallback />}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
