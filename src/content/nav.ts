// Main navigation. Plain module so both the server Header and the client NavLinks can import it.
export const NAV_ITEMS = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/safety', label: 'Safety' },
  { href: '/about', label: 'About' },
  { href: '/help', label: 'Help' },
] as const;
