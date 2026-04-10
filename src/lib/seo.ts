import { SITE } from './site';

export type SEOProps = {
  title: string;
  description?: string;
  canonical?: string | URL;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
};

export type ResolvedSEO = {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType: 'website' | 'article' | 'profile';
  noindex: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
};

const TITLE_SUFFIX = ` · ${SITE.name}`;
const MAX_TITLE = 60;

export function resolveSEO(
  props: SEOProps,
  currentUrl: URL | string,
): ResolvedSEO {
  const url = typeof currentUrl === 'string' ? new URL(currentUrl) : currentUrl;

  const rawTitle = props.title?.trim() || SITE.name;
  const title =
    rawTitle === SITE.name
      ? `${SITE.name} — ${SITE.tagline}`
      : rawTitle.length + TITLE_SUFFIX.length <= MAX_TITLE
      ? `${rawTitle}${TITLE_SUFFIX}`
      : rawTitle;

  const description = (props.description || SITE.description).slice(0, 158);

  const canonical = props.canonical
    ? new URL(props.canonical.toString(), SITE.url).toString()
    : new URL(url.pathname, SITE.url).toString();

  const ogImage = new URL(props.ogImage || SITE.ogImage, SITE.url).toString();

  return {
    title,
    description,
    canonical,
    ogImage,
    ogType: props.ogType || 'website',
    noindex: Boolean(props.noindex),
    publishedTime: props.publishedTime,
    modifiedTime: props.modifiedTime,
    author: props.author,
  };
}
