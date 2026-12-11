import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import profile from '../data/profile.json';
import { isOn } from '../lib/sections';

export async function GET(context) {
  const posts = !isOn('blog') ? [] : (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${profile.name}: blog`,
    description: profile.bio,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.summary,
      link: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/blog/${p.id}/` })),
  });
}
