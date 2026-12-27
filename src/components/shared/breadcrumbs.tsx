import Link from 'next/link';
import { JsonLd } from '@/components/shared/json-ld';
import { absolute } from '@/config/site';

export type Crumb = { label: string; href: string };

/** The path to this page. The last item is the page itself. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const items = [{ label: 'Home', href: '/' }, ...trail];
  return (
    <nav aria-label='Breadcrumb'>
      <ol className='type-body-sm text-fg-muted flex flex-wrap gap-x-2 gap-y-1'>
        {items.map((item, i) => (
          <li key={item.href} className='flex gap-2'>
            {i > 0 && <span aria-hidden>/</span>}
            {i < items.length - 1 ? (
              <Link
                href={item.href}
                className='hover:text-fg underline-offset-4 hover:underline'
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current='page' className='text-fg-secondary'>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            item: absolute(item.href),
          })),
        }}
      />
    </nav>
  );
}
