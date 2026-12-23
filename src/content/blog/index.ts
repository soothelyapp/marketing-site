import type { Post } from './types';
import { post as calmDown } from './posts/calm-down-when-overwhelmed';
import { post as breathing } from './posts/breathing-exercises-for-anxiety';
import { post as panic } from './posts/what-to-do-during-a-panic-attack';
import { post as windDown } from './posts/evening-wind-down-routine';
import { post as calmAnxiety } from './posts/how-to-calm-anxiety';
import { post as panicVsAnxiety } from './posts/panic-attack-vs-anxiety-attack';
import { post as panicDuration } from './posts/how-long-do-panic-attacks-last';
import { post as anxietyAtNight } from './posts/how-to-stop-anxiety-at-night';
import { post as examStress } from './posts/exam-stress-tips-for-students';
import { post as workStress } from './posts/how-to-manage-work-stress';
import { post as breathingPatterns } from './posts/4-7-8-and-box-breathing';
import { post as grounding54321 } from './posts/5-4-3-2-1-grounding-technique';

// All published articles, newest first. To add one: create a file in ./posts and add it here.
export const POSTS: Post[] = [
  calmDown,
  breathing,
  panic,
  windDown,
  calmAnxiety,
  panicVsAnxiety,
  panicDuration,
  anxietyAtNight,
  examStress,
  workStress,
  breathingPatterns,
  grounding54321,
].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published));

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
