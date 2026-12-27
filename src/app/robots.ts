import type { MetadataRoute } from 'next';
import { indexable, siteUrl } from '@/config/site';

/** Closed to crawlers until NEXT_PUBLIC_ALLOW_INDEXING is 'true'. */
export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: siteUrl && siteUrl + '/sitemap.xml',
  };
}
