import { getMediumPosts } from './medium';

/**
 * Post data for the Writing page and the side-menu count.
 * Comes from the Medium feed (cached in src/data/medium.json). If there is no
 * feed and no cache yet, obviously fake placeholders are shown instead.
 */
export interface Post {
  title: string;
  url: string;
  /** ISO date (YYYY-MM-DD...) or a placeholder string. */
  date: string;
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getMediumPosts();
  if (posts.length > 0) return posts;
  return Array.from({ length: 7 }, (_, i) => ({
    title: `[Post title ${i + 1}]`,
    url: '#',
    date: '[YYYY-MM-DD]',
  }));
}

/** Shows ISO dates as YYYY-MM-DD; passes placeholder text through untouched. */
export function formatDate(date: string): string {
  return /^\d{4}-\d{2}-\d{2}/.test(date) ? date.slice(0, 10) : date;
}

/** Where a post lives, for the right-hand column: "Medium" or the site's host. */
export function sourceOf(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return host === 'medium.com' ? 'Medium' : host;
  } catch {
    return '[Source]';
  }
}
