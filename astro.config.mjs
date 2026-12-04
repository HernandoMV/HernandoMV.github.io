// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hernandomv.github.io',
  integrations: [sitemap()],
  // Keep links to the old Jekyll site working
  redirects: {
    '/about': '/',
    '/resume': '/cv/',
    '/portfolio': '/software/',
  },
});
