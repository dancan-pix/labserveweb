import type { MediaId } from '@/config/media';

export const articleCategories = [
  'Troubleshooting',
  'Maintenance',
  'Compliance',
  'Lab startup',
  'Lab operations',
  'Buying & contracts',
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

/** Inline links are written [label](href); nothing else is parsed. */
export type ArticleBlock =
  | { type: 'p' | 'h2' | 'h3' | 'note'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'image'; media: MediaId; caption?: string };

export type Article = {
  slug: string;
  title: string;
  /** The line under the title in the original post. */
  deck?: string;
  summary: string;
  /** ISO date of first publication. */
  published: string;
  category: ArticleCategory;
  service: 'instruments' | 'consulting' | 'compliance' | 'plans' | 'power';
  cover?: MediaId;
  blocks: ArticleBlock[];
};

export type ArticleCardData = Pick<
  Article,
  'slug' | 'title' | 'summary' | 'published' | 'category' | 'cover'
> & { keywords: string };
