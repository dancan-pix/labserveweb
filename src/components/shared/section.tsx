import type { ComponentProps, ElementType } from 'react';

import { cn } from '@/lib/utils';

/**
 * Page width. One place, so no page invents its own measure.
 *
 * `container-page` carries the max width and the gutter together, from
 * `--layout-content-max` and `--layout-gutter` — which is why the gutter grows
 * at `md` without any page knowing about it.
 */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('container-page', className)} {...props} />;
}

type SectionProps = ComponentProps<'section'> & {
  as?: ElementType;
  /**
   * The ground this section sits on.
   *
   * `brand` is LabServe's primary, the field of the logo. Use it once on a
   * page, for the section that matters most.
   *
   * `dark` is the graphite band: it sets `data-ground='dark'`,
   * which switches the focus ring to white and tells nested components which
   * foreground tokens to use. It is not a theme — there is one palette.
   */
  ground?: 'canvas' | 'inset' | 'brand' | 'dark';
};

const grounds = {
  canvas: 'bg-surface-canvas text-fg',
  inset: 'bg-surface-inset text-fg',
  brand: 'bg-surface-brand text-fg',
  dark: 'bg-surface-dark text-fg-on-dark',
} as const;

/** A vertical band of the page. Rhythm comes from here, not from each page. */
export function Section({
  as: Tag = 'section',
  ground = 'canvas',
  className,
  ...props
}: SectionProps) {
  return (
    <Tag
      data-ground={ground === 'dark' ? 'dark' : undefined}
      className={cn('section-y', grounds[ground], className)}
      {...props}
    />
  );
}
