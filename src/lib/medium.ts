/**
 * Medium feed, fetched at BUILD time only (Medium blocks browser requests).
 *
 * - Fetches https://medium.com/feed/@<username> and keeps title, link and date,
 *   plus a one-line summary (the post's own first paragraph) and a read time
 *   (word count), both worked out from the post text in the feed.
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
  /** The post's first paragraph, shortened. Empty if none could be found. */
  summary: string;
  /** Estimated minutes to read, at least 1. */
  readMinutes: number;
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

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function toText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === '#') {
        const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : m;
      }
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

/** First real paragraph of the post, cut at a sentence or word boundary. */
function summarise(html: string, max = 170): string {
  for (const m of html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = toText(m[1]);
    if (text.length < 30) continue;
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    const sentence = cut.match(/^(.{60,}?[.!?])(\s|$)/);
    if (sentence) return sentence[1];
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\u2014-]+$/, '') + '…';
  }
  return '';
}

function readMinutes(html: string): number {
  const words = toText(html).split(' ').filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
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
    const html = item['content:encoded'] ?? item.content ?? '';
    posts.push({
      title: item.title.trim(),
      url: url.toString(),
      date,
      summary: summarise(html),
      readMinutes: readMinutes(html),
    });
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
