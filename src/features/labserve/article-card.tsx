import Link from 'next/link';

import { MediaFrame } from '@/components/shared/media-frame';
import type { ArticleCardData } from '@/content/articles/types';

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

export function ArticleCard({ article }: { article: ArticleCardData }) {
  return (
    <article className='card-lift group relative flex h-full flex-col gap-4'>
      {article.cover ? (
        <MediaFrame
          id={article.cover}
          ratio='16 / 10'
          compact
          decorative
          sizes='(min-width: 64rem) 27rem, (min-width: 40rem) 50vw, 100vw'
        />
      ) : (
        <div className='bg-surface-brand aspect-16/10 w-full rounded-xl' />
      )}
      <div className='flex flex-col gap-2'>
        <p className='type-caption text-fg-muted flex flex-wrap gap-x-4'>
          <span>{article.category}</span>
          <time dateTime={article.published}>
            {formatDate(article.published)}
          </time>
        </p>
        <h3 className='type-h3 text-balance'>
          <Link
            href={'/resources/' + article.slug}
            className='underline-offset-4 group-hover:underline after:absolute after:inset-0'
          >
            {article.title}
          </Link>
        </h3>
        <p className='type-body text-fg-secondary'>{article.summary}</p>
      </div>
    </article>
  );
}
