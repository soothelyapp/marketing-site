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
        <span className="nav-menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
        <span className="nav-menu-text">Menu</span>
      </button>
    </div>
  );
}

export function Header({ siteName }: { siteName: string }) {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- brand mark SVG */}
          <img src="/brand/sooth.svg" alt="" width={1336} height={775} />
          {siteName}
        </Link>
        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>
        <div className="nav-end">
          <ThemeToggle />
          <Link className="btn nav-cta" href="/#join" scroll={false} data-magnet>Join the Waitlist</Link>
          <Suspense fallback={<MobileMenuFallback />}>
            <MobileMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
