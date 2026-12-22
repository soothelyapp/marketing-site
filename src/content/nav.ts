// Main navigation. Plain module so both the server Header and client nav components can import it.
// The menu jumps to home page sections; the other pages are linked from the footer.
export type NavIconKey = 'soothe' | 'wave' | 'sun' | 'faq';

export const NAV_ITEMS: readonly { href: string; label: string; icon: NavIconKey }[] = [
  { href: '/#meet', label: 'Meet Soothe', icon: 'soothe' },
  { href: '/#how-it-works', label: 'How It Works', icon: 'wave' },
  { href: '/#practices', label: 'Everyday Practices', icon: 'sun' },
  { href: '/#faq', label: 'FAQs', icon: 'faq' },
];
