import type { ReactNode } from 'react';

import { Breadcrumbs, type Crumb } from '@/components/shared/breadcrumbs';
import { DisplayHeading } from '@/components/shared/display-heading';
import { MediaFrame } from '@/components/shared/media-frame';
import { Container } from '@/components/shared/section';
import { WaveField } from '@/components/shared/wave-field';
import type { MediaId } from '@/config/media';

/**
 * The top of a page: where you are, what it is, what to do.
 *
 * With an image, the image runs to the edge of the window on wide screens and
 * sits under the text on narrow ones. Without one, the dotted wave fills in.
 */
export function PageHero({
  trail,
  title,
  lead,
  image,
  children,
}: {
  trail: Crumb[];
  title: string;
  lead: ReactNode;
  image?: MediaId;
  children?: ReactNode;
}) {
  return (
    <section className='bg-wash-soft border-border-subtle relative isolate overflow-hidden border-b'>
      {!image && <WaveField className='opacity-70' />}
      <Container className='relative'>
        <div
          className={
            image
              ? 'rise-children flex flex-col items-start justify-center gap-5 py-10 lg:min-h-[32rem] lg:w-1/2 lg:py-16 lg:pr-16'
              : 'rise-children flex max-w-3xl flex-col items-start gap-5 py-12 md:py-16'
          }
        >
          <Breadcrumbs trail={trail} />
          <DisplayHeading as='h1' size='h1' align='start'>
            {title}
          </DisplayHeading>
          <div className='type-lead text-fg-secondary max-w-prose'>{lead}</div>
          {children && (
            <div className='flex flex-wrap items-center gap-3 pt-1'>
              {children}
            </div>
          )}
        </div>
      </Container>
      {image && (
        <div className='settle relative aspect-[4/3] w-full sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2'>
          <MediaFrame id={image} fill preload />
        </div>
      )}
    </section>
  );
}
