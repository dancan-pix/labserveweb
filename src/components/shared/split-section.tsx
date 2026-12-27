import type { ReactNode } from 'react';

import { MediaFrame } from '@/components/shared/media-frame';
import { Reveal } from '@/components/shared/reveal';
import { Container, Section } from '@/components/shared/section';
import type { MediaId } from '@/config/media';
import { cn } from '@/lib/utils';

/** A picture and the words that belong with it, side by side. */
export function SplitSection({
  id,
  title,
  image,
  imageSide = 'right',
  ground,
  contain,
  children,
}: {
  id?: string;
  title: string;
  image: MediaId;
  imageSide?: 'left' | 'right';
  ground?: 'canvas' | 'inset';
  contain?: boolean;
  children: ReactNode;
}) {
  return (
    <Section id={id} ground={ground} className='scroll-mt-20'>
      <Container className='grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
        <div className='flex flex-col items-start gap-5'>
          <h2 className='type-h2 text-balance'>{title}</h2>
          {children}
        </div>
        <Reveal className={cn(imageSide === 'left' && 'lg:order-first')}>
          <MediaFrame id={image} contain={contain} />
        </Reveal>
      </Container>
    </Section>
  );
}
