import { getMediumPosts } from './medium';

/**
 * Post data for the homepage, About page and /writing.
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

/** Groups posts by year, newest year first. Placeholder dates group under "[Year]". */
export function groupByYear(posts: Post[]): { year: string; posts: Post[] }[] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    const year = /^\d{4}/.test(post.date) ? post.date.slice(0, 4) : '[Year]';
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups]
    .map(([year, posts]) => ({ year, posts }))
    .sort((a, b) => b.year.localeCompare(a.year));
}
