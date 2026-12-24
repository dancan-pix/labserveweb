import Image from 'next/image';
import Link from 'next/link';
import type { labserveArticles } from '@/config/labserve-articles';

export function ArticleCard({
  article,
}: {
  article: (typeof labserveArticles)[number];
}) {
  return (
    <Link
      href={article.href}
      className='group bg-surface-inset hover:bg-surface-hover flex h-full flex-col gap-4 overflow-hidden rounded-xl transition-colors'
    >
      {article.image && (
        <Image
          src={article.image}
          alt=''
          width={640}
          height={360}
          className='bg-surface-card aspect-video w-full object-contain'
        />
      )}
      <div className='flex flex-col gap-2 p-6'>
        <h3 className='type-h3 group-hover:text-fg-link'>{article.title}</h3>
        <p className='type-body-sm text-fg-secondary'>{article.body}</p>
      </div>
    </Link>
  );
}
