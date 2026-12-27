import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type Detail = { title: string; body: ReactNode; href?: string };

/**
 * Named things with an explanation, as ruled rows: the name on the left, the
 * detail on the right. Reads like a specification sheet and scans quickly.
 */
export function DetailRows({
  items,
  className,
}: {
  items: Detail[];
  className?: string;
}) {
  return (
    <dl
      data-reveal='stagger'
      className={cn('border-border-divider w-full border-t', className)}
    >
      {items.map(item => (
        <div
          key={item.title}
          className='border-border-divider grid gap-x-10 gap-y-1 border-b py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'
        >
          <dt className='type-h4 text-fg'>
            {item.href ? (
              <Link
                href={item.href}
                className='text-fg-link underline-offset-4 hover:underline'
              >
                {item.title}
              </Link>
            ) : (
              item.title
            )}
          </dt>
          <dd className='type-body text-fg-secondary max-w-prose'>
            {item.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}
