import rss from '@astrojs/rss';
import { SITE } from '../config';
import { getPosts } from '../lib/posts';

// RSS feed of the Writing page. Items link to the posts on Medium.
export async function GET(context) {
  const posts = (await getPosts()).filter((p) => p.url.startsWith('http'));
  return rss({
    title: `${SITE.name}: writing`,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.title,
      link: p.url,
      pubDate: new Date(p.date),
      description: p.summary,
    })),
  });
}
