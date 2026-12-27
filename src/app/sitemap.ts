import type { MetadataRoute } from 'next';

import { labserve } from '@/config/labserve';
import { siteUrl } from '@/config/site';
import { articles } from '@/content/articles';
import { policies } from '@/content/policies';

/** Every public page. Empty until NEXT_PUBLIC_SITE_URL says where the site is. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const pages = [
    '/',
    labserve.services,
    labserve.instruments,
    labserve.qualification,
    labserve.compliance,
    labserve.consulting,
    labserve.plans,
    labserve.power,
    labserve.testing,
    labserve.industries,
    labserve.area,
    labserve.about,
    labserve.resources,
    labserve.faq,
    labserve.contact,
    labserve.booking,
    '/newsletter',
    ...policies.map(policy => '/policies/' + policy.slug),
  ];
  return [
    ...pages.map(path => ({ url: siteUrl + (path === '/' ? '' : path) })),
    ...articles.map(article => ({
      url: siteUrl + '/resources/' + article.slug,
      lastModified: article.published,
    })),
  ];
}
