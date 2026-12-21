import type { Post } from './types';
import { post as calmDown } from './posts/calm-down-when-overwhelmed';
import { post as breathing } from './posts/breathing-exercises-for-anxiety';
import { post as panic } from './posts/what-to-do-during-a-panic-attack';
import { post as windDown } from './posts/evening-wind-down-routine';

// All published articles, newest first. To add one: create a file in ./posts and add it here.
export const POSTS: Post[] = [calmDown, breathing, panic, windDown].sort((a, b) =>
  (b.updated ?? b.published).localeCompare(a.updated ?? a.published),
);

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
