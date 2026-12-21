import type { Block, Post } from '@/content/blog/types';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function formatPostDate(iso: string, style: 'short' | 'long' = 'short'): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return iso;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const months = style === 'long' ? MONTHS_LONG : MONTHS_SHORT;
  const month = months[monthIdx];
  if (!month || !day) return iso;
  return `${day} ${month} ${year}`;
}

export function slugifyHeading(text: string): string {
  const slug = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return slug || 'section';
}

export type HeadingItem = {
  id: string;
  text: string;
  blockIndex: number;
};

export function extractHeadings(body: readonly Block[]): {
  headings: HeadingItem[];
  idByIndex: Map<number, string>;
} {
  const headings: HeadingItem[] = [];
  const idByIndex = new Map<number, string>();
  const used = new Map<string, number>();

  body.forEach((block, blockIndex) => {
    if (block.type !== 'h2') return;
    const base = slugifyHeading(block.text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    headings.push({ id, text: block.text, blockIndex });
    idByIndex.set(blockIndex, id);
  });

  return { headings, idByIndex };
}

export function getCategories(posts: readonly Post[]): Post['category'][] {
  const seen = new Set<Post['category']>();
  const categories: Post['category'][] = [];
  for (const post of posts) {
    if (!seen.has(post.category)) {
      seen.add(post.category);
      categories.push(post.category);
    }
  }
  return categories;
}

export function getRelatedPosts(post: Post, allPosts: readonly Post[], limit = 3): Post[] {
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const differentCategory = others.filter((p) => p.category !== post.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
