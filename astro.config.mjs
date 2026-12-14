// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://liam-beyrouti.github.io/coco/
// With a custom domain later, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://liam-beyrouti.github.io',
  base: '/coco',
  trailingSlash: 'ignore',
});
