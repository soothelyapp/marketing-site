// Main navigation. Plain module so both the server Header and client nav components can import it.
// Every item opens its own page. The home page sections are reached by scrolling.
export type NavIconKey = 'soothe' | 'wave' | 'safety' | 'blog' | 'faq';

export const NAV_ITEMS: readonly { href: string; label: string; icon: NavIconKey }[] = [
  { href: '/how-it-works', label: 'How It Works', icon: 'wave' },
  { href: '/about', label: 'About', icon: 'soothe' },
  { href: '/safety', label: 'Safety', icon: 'safety' },
  { href: '/blog', label: 'Blog', icon: 'blog' },
  { href: '/faq', label: 'FAQs', icon: 'faq' },
];
