import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/data/site.json' with { type: 'json' };

// Public URL of the site. This repo is mirrored to the GitHub user site
// alessandropisent.github.io, which is served from the domain root.
const off = Object.entries(site.sections).filter(([, on]) => !on).map(([name]) => `/${name}`);

export default defineConfig({
  site: 'https://alessandropisent.github.io',
  base: '/',
  integrations: [sitemap({ filter: (page) => !off.some((p) => new URL(page).pathname.startsWith(p)) })],
});
