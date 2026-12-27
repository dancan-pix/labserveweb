import Link from 'next/link';
import type { ReactNode } from 'react';

import { MediaFrame } from '@/components/shared/media-frame';
import type { ArticleBlock } from '@/content/articles/types';

/** Turns [label](href) into links. Everything else is plain text. */
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const match = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (!match) return part;
    const className =
      'text-fg-link underline underline-offset-4 hover:text-fg-link-hover';
    return match[2].startsWith('/') ? (
      <Link key={i} href={match[2]} className={className}>
        {match[1]}
      </Link>
    ) : (
      <a key={i} href={match[2]} className={className}>
        {match[1]}
      </a>
    );
  });
}

/** An article or a policy, from its typed blocks. */
export function ContentBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className='type-prose text-fg-secondary flex flex-col gap-5'>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} className='type-h3 text-fg mt-6 text-balance'>
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className='type-h4 text-fg mt-2'>
                {block.text}
              </h3>
            );
          case 'note':
            return (
              <aside
                key={i}
                className='bg-surface-brand-soft text-fg type-body rounded-lg p-5'
              >
                {inline(block.text)}
              </aside>
            );
          case 'ul':
            return (
              <ul
                key={i}
                className='marker:text-fg-accent list-disc space-y-2 pl-6'
              >
                {block.items.map(item => (
                  <li key={item}>{inline(item)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol
                key={i}
                className='marker:text-fg-accent list-decimal space-y-2 pl-6'
              >
                {block.items.map(item => (
                  <li key={item}>{inline(item)}</li>
                ))}
              </ol>
            );
          case 'image':
            return (
              <figure key={i} className='my-4 flex flex-col gap-3'>
                <MediaFrame
                  id={block.media}
                  sizes='(min-width: 48rem) 44rem, 100vw'
                />
                {block.caption && (
                  <figcaption className='type-caption text-fg-muted'>
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          default:
            return <p key={i}>{inline(block.text)}</p>;
        }
      })}
    </div>
  );
}
