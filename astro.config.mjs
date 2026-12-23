import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: process.env.SITE_URL || 'https://lumen-player-web.pages.dev',
  output: 'static',
  integrations: [mdx()],
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
  },
});
