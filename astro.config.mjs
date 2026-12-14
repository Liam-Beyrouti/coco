// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://liam-beyrouti.github.io/coco/
// With a custom domain later, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://liam-beyrouti.github.io',
  base: '/coco',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', fr: 'fr-FR' } },
    }),
  ],
});
