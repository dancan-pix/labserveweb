import Link from 'next/link';
import type { ComponentProps } from 'react';
import type { VariantProps } from 'class-variance-authority';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type LinkButtonProps = ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>;

/**
 * A link that looks like a button.
 *
 * It applies `buttonVariants` to a real `next/link` rather than rendering the
 * Base UI `Button` with a `render` element. That matters for accessibility:
 * Base UI's Button applies `role="button"` to whatever it renders, which would
 * override the anchor's implicit link role — so a screen-reader user would be
 * told "button" about something that navigates, and it would be missing from
 * the links list. A control that changes the page is a link, and announces
 * itself as one.
 *
 * Wrappers live in components/custom; components/ui is generated and is never
 * hand-edited.
 */
export function LinkButton({
  className,
  variant,
  size,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant, size }),
        variant !== 'link' && 'lift',
        className
      )}
      {...props}
    />
  );
}
