'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/content/nav';

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="nav-links" aria-label="Sections">
      {NAV_ITEMS.map((item) => (
        <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
