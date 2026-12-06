/**
 * Medium feed, fetched at BUILD time only (Medium blocks browser requests).
 *
 * - Fetches https://medium.com/feed/@<username> and keeps title, link and date.
 * - On success, saves the result to src/data/medium.json (the cache).
 * - On any failure (network, timeout, bad XML, empty feed), the build keeps going
 *   and uses the cache from the last successful fetch.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import Parser from 'rss-parser';

export const MEDIUM_USERNAME = 'abhijnasp1';
const FEED_URL = `https://medium.com/feed/@${MEDIUM_USERNAME}`;
const CACHE_PATH = join(process.cwd(), 'src', 'data', 'medium.json');

export interface MediumPost {
  title: string;
  url: string;
  /** ISO 8601 date-time. */
  date: string;
}

interface Cache {
  fetchedAt: string | null;
  posts: MediumPost[];
}

function readCache(): MediumPost[] {
  try {
    const cache = JSON.parse(readFileSync(CACHE_PATH, 'utf8')) as Cache;
    return Array.isArray(cache.posts) ? cache.posts : [];
  } catch {
    return [];
  }
}

function writeCache(posts: MediumPost[]) {
  // Leave the file alone when nothing changed, so the daily build does not
  // create an empty "update cache" commit just for a new timestamp.
  if (JSON.stringify(readCache()) === JSON.stringify(posts)) return;
  const cache: Cache = { fetchedAt: new Date().toISOString(), posts };
  writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n');
}

async function fetchFresh(): Promise<MediumPost[]> {
  const res = await fetch(FEED_URL, {
    headers: { 'User-Agent': 'portfolio-build' },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const feed = await new Parser().parseString(await res.text());

  const posts: MediumPost[] = [];
  for (const item of feed.items) {
    const date = item.isoDate ?? (item.pubDate ? new Date(item.pubDate).toISOString() : '');
    if (!item.title || !item.link || !date) continue;
    // Drop Medium's tracking query string (?source=rss-...).
    const url = new URL(item.link);
    url.search = '';
    posts.push({ title: item.title.trim(), url: url.toString(), date });
  }
  posts.sort((a, b) => b.date.localeCompare(a.date));
  return posts;
}

let pending: Promise<MediumPost[]> | undefined;

/** Fresh posts if Medium answers, otherwise the cached ones. Runs once per build. */
export function getMediumPosts(): Promise<MediumPost[]> {
  pending ??= (async () => {
    try {
      const posts = await fetchFresh();
      if (posts.length === 0) throw new Error('feed contained no posts');
      writeCache(posts);
      console.log(`[medium] fetched ${posts.length} posts`);
      return posts;
    } catch (err) {
      const cached = readCache();
      console.warn(
        `[medium] fetch failed (${err instanceof Error ? err.message : err}); using ${cached.length} cached posts`,
      );
      return cached;
    }
  })();
  return pending;
}
