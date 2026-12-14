import type { Lang } from '../content/site';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the deploy base (e.g. /coco on GitHub Pages). */
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;

export const homeHref = (lang: Lang) => (lang === 'en' ? url('') : url('fr/'));

export const caseHref = (lang: Lang, slug: string) =>
  lang === 'en' ? url(`work/${slug}/`) : url(`fr/work/${slug}/`);
