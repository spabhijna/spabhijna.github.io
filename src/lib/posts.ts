/**
 * Post data for the homepage Writing section and /writing.
 * PHASE 5 replaces getPosts() with the cached Medium feed (src/data/medium.json).
 * Until then it returns obviously fake placeholders.
 */
export interface Post {
  title: string;
  url: string;
  /** ISO date (YYYY-MM-DD...) or a placeholder string. */
  date: string;
}

export function getPosts(): Post[] {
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
