// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://gosolarjamaica.com',
  trailingSlash: 'always',
  redirects: { '/tools/calculator/': '/tools/system-sizer/' },
  integrations: [
    sitemap({
      // Keep thank-you / spec / 404 style pages out of the index
      filter: (page) => !/\/(spec|404)\/?$/.test(page),
    }),
  ],
});
