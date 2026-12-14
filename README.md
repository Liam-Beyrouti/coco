# coco: Cora Oudin's portfolio

Bilingual (EN/FR) portfolio built with [Astro](https://astro.build). Static site, deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/coco/
npm run build    # outputs dist/
```

## Where things live

| What | File |
| --- | --- |
| All text (EN + FR), experience, case studies | `src/content/site.ts` |
| Colors, fonts, layout | `src/styles/global.css` (palette at the top) |
| Home page sections | `src/components/Home.astro` |
| Case study template | `src/components/CaseStudy.astro` |
| Portrait | `src/assets/cora.webp` |
| Résumé PDF, favicon, social share image | `public/` |

## Add a real visual to a case study

1. Drop the image in `public/work/` (e.g. `public/work/virage-feed.jpg`).
2. In `src/content/site.ts`, on the matching slot in `visuals`, add `image: 'work/virage-feed.jpg'`
   (do it in both `en` and `fr`).
3. The first visual of each case study is also used as its card image on the home page.

## Deploy (GitHub Pages)

1. Repo **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`: `.github/workflows/deploy.yml` builds and publishes to
   `https://liam-beyrouti.github.io/coco/`.

With a custom domain: set `site` to the domain in `astro.config.mjs`, remove `base`, and add the domain in Settings → Pages.
