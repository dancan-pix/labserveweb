import type { Metadata } from 'next';
import { labserve } from '@/config/labserve';

/**
 * The public address. Set NEXT_PUBLIC_SITE_URL before launch: until then there
 * is no canonical address to publish, and pages say nothing about one.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');

/** Search engines stay out until this is switched on deliberately. */
export const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

/** Google Analytics measurement ID, such as G-XXXXXXX. Unset: no analytics. */
export const analyticsId = process.env.NEXT_PUBLIC_GA_ID;

export const absolute = (path: string) => (siteUrl ? siteUrl + path : path);

/** Title, description, canonical and social tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
  article,
}: {
  title: string;
  description: string;
  path: string;
  article?: { published: string };
}): Metadata {
  const full = title.includes(labserve.name)
    ? title
    : title + ' | ' + labserve.name;
  const social = {
    title: full,
    description,
    siteName: labserve.name,
    url: siteUrl ? path : undefined,
  };
  return {
    title: { absolute: full },
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: article
      ? { ...social, type: 'article', publishedTime: article.published }
      : { ...social, type: 'website' },
    twitter: { card: 'summary_large_image', title: full, description },
  };
}
