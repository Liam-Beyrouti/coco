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

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Turn "[label](path)" in a content string into internal links. */
export const rich = (lang: Lang, text: string) =>
  escape(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, path) => `<a href="${href(lang, path)}">${label}</a>`);

/** Remove the "[label](path)" markup, keeping the label (for plain-text uses). */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** File key of a page's share image: '' -> 'home', 'work/com-dazur/' -> 'work-com-dazur'. */
export const ogKey = (path: string) => path.replace(/\/$/, '').replace(/\//g, '-') || 'home';
