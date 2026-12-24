import type { ReactNode } from 'react';

import { Eyebrow } from '@/components/shared/eyebrow';
import { Container, Section } from '@/components/shared/section';
import { WaveField } from '@/components/shared/wave-field';

/**
 * The top of every page below the homepage: eyebrow, title, lead, and
 * whatever actions belong with them.
 *
 * One `h1` per page lives here, so no page can forget it and no page can have
 * two (docs/ACCESSIBILITY.md).
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  dummy = false,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  /** The page stands on data Client has not supplied; marks the eyebrow. */
  dummy?: boolean;
  children?: ReactNode;
}) {
  return (
    <Section className='bg-wash-soft relative isolate overflow-hidden pb-10 md:pb-14'>
      {/* The same wave as the homepage, still. The motion belongs to the
          front door; here it would loop forever behind something a reader is
          working through. */}
      <WaveField className='opacity-70' />
      <div
        aria-hidden
        className='to-surface-canvas absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent'
      />
      <Container className='relative flex max-w-5xl flex-col items-start gap-4'>
        <Eyebrow dummy={dummy}>{eyebrow}</Eyebrow>
        <h1 className='type-h1 text-fg'>{title}</h1>
        {lead ? (
          <div className='type-lead text-fg-secondary max-w-prose'>{lead}</div>
        ) : null}
        {children}
      </Container>
    </Section>
  );
}
