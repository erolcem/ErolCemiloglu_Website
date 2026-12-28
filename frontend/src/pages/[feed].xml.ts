// The feed at /feed.xml, by which a reader's program learns of new posts. It exists once a post is published.
import rss from '@astrojs/rss';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getEntry } from 'astro:content';
import { getPosts, summaryOf } from '../content';
import { site } from '../site';

export const getStaticPaths = (async () =>
  (await getPosts()).length > 0 ? [{ params: { feed: 'feed' } }] : []) satisfies GetStaticPaths;

export const GET: APIRoute = async (context) =>
  rss({
    title: site.name,
    description: (await getEntry('pages', 'blog'))!.data.description,
    site: context.site!,
    trailingSlash: false,
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      link: `/blog/${post.id}`,
      pubDate: post.data.date,
      description: summaryOf(post),
    })),
  });
