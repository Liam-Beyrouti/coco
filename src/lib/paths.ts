import type { Lang } from '../content/site';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the deploy base (e.g. /coco on GitHub Pages). */
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;

/** Link to a logical page path in the given language (French lives under /fr/). */
export const href = (lang: Lang, path = '') => url(lang === 'fr' ? `fr/${path}` : path);

/** Static paths for a page that exists in both languages. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'fr' }, props: { lang: 'fr' as Lang } },
];
