import { LinkButton } from '@/components/custom/link-button';
import { DisplayHeading } from '@/components/shared/display-heading';
import { Container } from '@/components/shared/section';
import { labserve, telHref } from '@/config/labserve';
import { sample, toPath } from '@/lib/chromatogram';

const trace = toPath(
  sample({
    peaks: [
      { at: 0.1, height: 0.3, width: 0.006 },
      { at: 0.24, height: 0.75, width: 0.007 },
      { at: 0.36, height: 0.2, width: 0.006 },
      { at: 0.55, height: 0.5, width: 0.007 },
      { at: 0.7, height: 0.9, width: 0.008 },
      { at: 0.83, height: 0.35, width: 0.007 },
    ],
  }),
  1600,
  140
);

/** The last thing on a page: one next step, and a phone number. */
export function CtaBand({
  title,
  body,
  action = { label: 'Book a free consultation', href: labserve.booking },
}: {
  title: string;
  body: string;
  action?: { label: string; href: string };
}) {
  return (
    <section
      data-ground='dark'
      className='bg-surface-dark-raised text-fg-on-dark relative overflow-hidden'
    >
      <svg
        data-reveal='draw'
        aria-hidden
        focusable='false'
        viewBox='0 0 1600 140'
        preserveAspectRatio='none'
        className='text-fg-on-dark-accent pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-30'
      >
        <path
          d={trace}
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          vectorEffect='non-scaling-stroke'
        />
      </svg>
      <Container className='relative flex flex-col gap-8 pt-14 pb-28 lg:flex-row lg:items-center lg:justify-between'>
        <div data-reveal='up' className='flex max-w-2xl flex-col gap-3'>
          <DisplayHeading onDark align='start'>
            {title}
          </DisplayHeading>
          <p className='type-body text-fg-on-dark-secondary'>{body}</p>
        </div>
        <div
          data-reveal='up'
          className='flex flex-wrap items-center gap-x-6 gap-y-4'
        >
          <LinkButton href={action.href} variant='outline' size='lg'>
            {action.label}
          </LinkButton>
          <a
            href={telHref}
            className='type-h4 underline-offset-4 hover:underline'
          >
            {labserve.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
