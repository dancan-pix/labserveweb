import Image from 'next/image';
import { ImagePlus } from 'lucide-react';

import { CopyButton } from '@/components/shared/copy-button';
import { fullPrompt, media, type MediaId } from '@/config/media';
import { findSupplied } from '@/lib/media';
import { sample, toPath } from '@/lib/chromatogram';
import { cn } from '@/lib/utils';

const placeholderTrace = toPath(
  sample({
    peaks: [
      { at: 0.16, height: 0.4, width: 0.012 },
      { at: 0.34, height: 0.85, width: 0.014 },
      { at: 0.52, height: 0.25, width: 0.012 },
      { at: 0.7, height: 0.6, width: 0.016 },
      { at: 0.86, height: 0.35, width: 0.014 },
    ],
  }),
  800,
  160
);

/**
 * One image from src/config/media.ts, held at its final proportions.
 *
 * If the file has not been supplied yet it draws a placeholder with the title,
 * the dimensions and the prompt to generate it from. Nothing moves when the
 * real image arrives.
 */
export function MediaFrame({
  id,
  sizes = '(min-width: 64rem) 50vw, 100vw',
  preload = false,
  fill = false,
  contain = false,
  compact = false,
  ratio,
  decorative = false,
  className,
  imageClassName,
}: {
  id: MediaId;
  sizes?: string;
  preload?: boolean;
  /** Fill a positioned parent instead of holding its own proportions. */
  fill?: boolean;
  /** Show the whole image, for product cut-outs. */
  contain?: boolean;
  /** Title and size only. Required inside a link, where a button cannot go. */
  compact?: boolean;
  /** Override the proportions, e.g. '16 / 9'. */
  ratio?: string;
  decorative?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const item = media[id];
  const src = findSupplied('generated', id) ?? item.src;
  const prompt = fullPrompt(item);

  return (
    <div
      data-slot='media'
      className={cn(
        'bg-surface-inset relative overflow-hidden',
        fill ? 'absolute inset-0 h-full w-full' : 'w-full rounded-xl',
        className
      )}
      style={
        fill
          ? undefined
          : { aspectRatio: ratio ?? `${item.width} / ${item.height}` }
      }
    >
      {src ? (
        <Image
          src={src}
          alt={decorative ? '' : item.alt}
          fill
          sizes={sizes}
          preload={preload}
          className={cn(
            contain ? 'object-contain p-6' : 'object-cover',
            imageClassName
          )}
        />
      ) : (
        <div className='bg-card-wash border-border-strong @container absolute inset-0 flex flex-col justify-between gap-3 overflow-hidden border border-dashed p-4 sm:p-6'>
          <div className='relative flex flex-col gap-1'>
            <p className='type-caption text-fg-muted flex items-center gap-2'>
              <ImagePlus aria-hidden className='size-4' />
              Image to come
            </p>
            <p className={cn(compact ? 'type-label' : 'type-h4', 'text-fg')}>
              {item.title}
            </p>
            <p className='type-caption text-fg-secondary'>
              {item.width} × {item.height} px
            </p>
          </div>
          <svg
            aria-hidden
            focusable='false'
            viewBox='0 0 800 160'
            preserveAspectRatio='none'
            className='text-accent-mark-subtle min-h-0 w-full flex-1'
          >
            <path
              d={placeholderTrace}
              fill='none'
              stroke='currentColor'
              strokeWidth='3'
              vectorEffect='non-scaling-stroke'
            />
          </svg>
          {!compact && prompt ? (
            <div className='relative flex flex-col items-start gap-3'>
              <p className='type-caption text-fg-secondary line-clamp-2 max-w-prose @sm:line-clamp-4 @lg:line-clamp-6'>
                {prompt}
              </p>
              <CopyButton text={prompt} label='Copy prompt' />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
