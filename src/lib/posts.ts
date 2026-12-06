import { getMediumPosts } from './medium';

/**
 * Post data for the Writing page and the latest posts on About.
 * Comes from the Medium feed (cached in src/data/medium.json). If there is no
 * feed and no cache yet, obviously fake placeholders are shown instead.
 */
export interface Post {
  title: string;
  url: string;
  /** ISO date (YYYY-MM-DD...) or a placeholder string. */
  date: string;
  /** One line from the post itself. */
  summary: string;
  /** "4 min read", or a placeholder. */
  read: string;
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getMediumPosts();
  if (posts.length > 0) {
    return posts.map((p) => ({
      title: p.title,
      url: p.url,
      date: p.date,
      summary: p.summary ?? '', // caches from before summaries existed have none
      read: p.readMinutes ? `${p.readMinutes} min read` : '',
    }));
  }
  return Array.from({ length: 7 }, (_, i) => ({
    title: `[Post title ${i + 1}]`,
    url: '#',
    date: '[YYYY-MM-DD]',
    summary: '[One-line summary]',
    read: '[N min read]',
  }));
}

/** Shows ISO dates as "12 Nov 2026"; passes placeholder text through untouched. */
export function formatDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}/.test(date)) return date;
  return new Date(date.slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** The year a post belongs under, or the placeholder text. */
export function yearOf(date: string): string {
  return /^\d{4}/.test(date) ? date.slice(0, 4) : '[YYYY]';
}
