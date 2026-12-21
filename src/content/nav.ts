// Main navigation. Plain module so both the server Header and client nav components can import it.
export type NavIconKey = 'wave' | 'lighthouse' | 'soothe' | 'faq' | 'blog';

export const NAV_ITEMS: readonly { href: string; label: string; icon: NavIconKey }[] = [
  { href: '/how-it-works', label: 'How it works', icon: 'wave' },
  { href: '/safety', label: 'Safety', icon: 'lighthouse' },
  { href: '/about', label: 'About', icon: 'soothe' },
  { href: '/faq', label: 'FAQ', icon: 'faq' },
  { href: '/blog', label: 'Blog', icon: 'blog' },
];

