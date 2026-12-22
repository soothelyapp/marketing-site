// Blog article format. Articles live as plain data in src/content/blog/posts/*.ts and are
// listed in src/content/blog/index.ts. No CMS yet: add a file, add it to the list, deploy.

// Pictures live in public/blog. Covers are 1600x900, each with a 1200x630 JPG at public/blog/share/<slug>.jpg for link previews.
export type BlogImage = { src: string; alt: string; width: number; height: number };

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'image'; image: BlogImage; caption?: string } // picture inside the article
  | { type: 'note'; text: string }; // soft highlighted aside (e.g. "Try this now")

export type Post = {
  slug: string; // URL: /blog/<slug>
  title: string; // H1 and <title>
  seoTitle?: string; // optional shorter/keyword-led <title>
  description: string; // meta description, ~150 to 160 characters
  excerpt: string; // one or two sentences for the blog list
  category: 'Anxiety' | 'Stress' | 'Sleep and rest' | 'Breathing' | 'Everyday calm' | 'Loneliness';
  keywords: string[];
  published: string; // ISO date, e.g. '2026-12-21'
  updated?: string;
  readingMinutes: number;
  cover?: BlogImage; // article picture; without one the category sketch is shown
  body: Block[];
  faq?: { q: string; a: string }[]; // optional, rendered at the end and as FAQPage data
};
