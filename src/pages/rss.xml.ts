import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@lib/site';

export async function GET(context: APIContext) {
  const insights = await getCollection('insights');

  return rss({
    title: `${SITE.name} — Insights`,
    description:
      'Practical guides to medical device patents, freedom-to-operate, and medtech IP strategy.',
    site: context.site ?? SITE.url,
    items: insights
      .sort(
        (a, b) =>
          b.data.publishedDate.getTime() - a.data.publishedDate.getTime(),
      )
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.publishedDate,
        link: `/insights/${post.id}/`,
        author: 'John Behles, Esq.',
      })),
    customData: '<language>en-us</language>',
  });
}
