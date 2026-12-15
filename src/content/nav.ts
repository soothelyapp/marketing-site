// Main navigation. Plain module so both the server Header and the client NavLinks can import it.
export const NAV_ITEMS = [
  { href: '/features', label: 'Inside the app' },
  { href: '/your-day', label: 'Your day' },
  { href: '/safety', label: 'Safety' },
  { href: '/faq', label: 'FAQ' },
] as const;
