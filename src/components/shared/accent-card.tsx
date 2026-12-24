import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * The reference design's list card: a soft inset fill, generous padding, and
 * a coloured bar down the left edge.
 *
 * The bar is `aria-hidden` decoration — a card never relies on it to mean
 * anything, because a left edge in an accent colour is invisible to anyone
 * who cannot see it and to anyone printing in greyscale.
 */
export function AccentCard({
  title,
  body,
  href,
  meta,
  active = false,
  className,
}: {
  title: string;
  body: ReactNode;
  href?: string;
  /** A chip, a status, anything that belongs beside the title. */
  meta?: ReactNode;
  /** Draws the accent bar at full strength, for a selected or lead item. */
  active?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          'absolute inset-y-0 left-0 w-1 rounded-l-xl transition-colors',
          active
            ? 'bg-accent-mark'
            : 'bg-border-strong group-hover:bg-accent-mark'
        )}
      />
      <span className='flex flex-wrap items-center gap-3'>
        <span className='type-h3 text-fg'>{title}</span>
        {meta}
      </span>
      <span className='type-body-sm text-fg-muted'>{body}</span>
    </>
  );

  const classes = cn(
    'group relative flex flex-col gap-2 overflow-hidden rounded-xl bg-surface-inset py-5 pr-6 pl-7 transition-colors',
    href && 'hover:bg-surface-hover',
    className
  );

  return href ? (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  ) : (
    <div className={classes}>{inner}</div>
  );
}

/**
 * A single large figure with a label, set in the display gradient.
 *
 * The reference design uses these at 90px and weight 300. The figure is
 * decorative in weight only — it is real text, and the label beneath it says
 * what it counts, so the number is never left to speak alone.
 */
export function StatFigure({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className='flex flex-col gap-2'>
      <span className='type-stat text-gradient'>{value}</span>
      <span className='type-label text-fg'>{label}</span>
      {note ? <span className='type-caption text-fg-muted'>{note}</span> : null}
    </div>
  );
}
