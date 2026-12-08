import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blog.aashishc.dev',
  integrations: [sitemap()],
  markdown: {
    // Highlighted at build time (no client JS); one theme per colour scheme.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, wrap: false },
  },
});
