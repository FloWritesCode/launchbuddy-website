// @ts-check
import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';
import rehypeAppStoreCampaign from './src/plugins/rehype-app-store-campaign.mjs';
import rehypeGuideCta from './src/plugins/rehype-guide-cta.mjs';
import rehypeTableScroll from './src/plugins/rehype-table-scroll.mjs';
import {
  APP_STORE_PROVIDER_TOKEN,
  APP_STORE_URL,
  FREE_TIER_APPS,
  FREE_TIER_RELEASES,
  PRO_MONTHLY_PRICE,
  appStoreCampaignUrl,
  campaignForPath,
  isAppStoreListingLink,
} from './src/lib/site.ts';

const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);

/** Last-modified date per blog URL, from `updatedDate` or `pubDate` frontmatter. */
const blogLastmod = new Map(
  readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const frontmatter = readFileSync(new URL(file, BLOG_DIR), 'utf8').split('---')[1] ?? '';
      const date = (key) => frontmatter.match(new RegExp(`^${key}:\\s*["']?([\\d-]+)`, 'm'))?.[1];
      return [`/blog/${file.replace(/\.md$/, '')}/`, date('updatedDate') ?? date('pubDate')];
    }),
);
const newestPost = [...blogLastmod.values()].filter(Boolean).sort().at(-1);

/** Last-modified date per changelog URL. Bump the date when an entry is added. */
const changelogLastmod = new Map([
  ['/changelog/', '2026-11-06'],
  ['/changelog/7.3.0/', '2026-11-06'],
]);

// https://astro.build/config
export default defineConfig({
  site: 'https://launchbuddy.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod =
          blogLastmod.get(path) ?? changelogLastmod.get(path) ?? (path === '/blog/' ? newestPost : undefined);
        return lastmod ? { ...item, lastmod: new Date(lastmod).toISOString() } : item;
      },
    }),
  ],

  markdown: {
    rehypePlugins: [
      rehypeTableScroll,
      [
        rehypeGuideCta,
        {
          href: APP_STORE_URL,
          label: 'Download LaunchBuddy free',
          body: `Free for ${FREE_TIER_APPS} apps and ${FREE_TIER_RELEASES} releases, with taskboards, submission checklists, and iCloud sync. Pro starts at ${PRO_MONTHLY_PRICE} a month.`,
        },
      ],
      [
        rehypeAppStoreCampaign,
        {
          // Passed as a plain value so a new token changes Astro's config digest and clears cached post HTML.
          providerToken: APP_STORE_PROVIDER_TOKEN,
          matches: isAppStoreListingLink,
          hrefFor: (slug) => appStoreCampaignUrl(campaignForPath(`/blog/${slug}/`)),
        },
      ],
    ],
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
