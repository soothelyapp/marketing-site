import { Suspense } from 'react';
import Link from 'next/link';
import { NavLinks } from './NavLinks';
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
          <Link className="btn" href="/#join" scroll={false} data-magnet>Join the early list</Link>
        </div>
      </div>
    </header>
  );
}
