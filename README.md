# coco: Cora Oudin's portfolio

Bilingual (EN/FR) portfolio built with [Astro](https://astro.build). Static site, deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/coco/
npm run build    # outputs dist/
```

## Where things live

Five pages, each in English (`/`) and French (`/fr/`): home, about, work (+ one page per project), experience, contact.

| What | File |
| --- | --- |
| All text (EN + FR), experience, projects | `src/content/site.ts` |
| Colors, fonts, layout | `src/styles/global.css` (palette at the top) |
| Reusable blocks (cards, band, titles, breadcrumbs) | `src/components/` |
| Pages | `src/pages/[...lang]/` (one file serves both languages) |
| Header, footer and site map | `src/layouts/Base.astro` |
| Photos | `src/assets/` |
| Résumé PDF, favicon, social share image | `public/` |

## Internal links in texts

In `src/content/site.ts`, write `[label](path)` inside a text to link another page, e.g.
`[Com’ d’Azur](work/com-dazur/)` or `[ESCCOM](experience/#education)`. The link follows the page language.

## Add a real visual to a case study

1. Drop the image in `public/work/` (e.g. `public/work/virage-feed.jpg`).
2. In `src/content/site.ts`, on the matching slot in `visuals`, add `image: 'work/virage-feed.jpg'`
   (do it in both `en` and `fr`).
3. The first visual of each project is also its cover on the project cards.

## Share images

Each page has its own preview image for LinkedIn, WhatsApp, etc. (`public/og/`).
After changing a title or a photo, regenerate them, then commit:

```bash
npm i -D playwright && npx playwright install chromium   # once
npm run og
```

The templates are in `src/pages/og/[card].astro` and are never published.

## Deploy (GitHub Pages)

1. Repo **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`: `.github/workflows/deploy.yml` builds and publishes to
   `https://liam-beyrouti.github.io/coco/`.

With a custom domain: set `site` to the domain in `astro.config.mjs`, remove `base`, and add the domain in Settings → Pages.
