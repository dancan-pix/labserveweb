import { cn } from '@/lib/utils';

/** Steps that happen in order, on a line. */
export function ProcessSteps({
  steps,
  className,
}: {
  steps: { title: string; body: string }[];
  className?: string;
}) {
  return (
    <ol
      data-reveal='stagger'
      className={cn(
        'grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-6',
        className
      )}
    >
      {steps.map((step, i) => (
        <li
          key={step.title}
          className='relative flex flex-col gap-2 pb-1 pl-6 lg:pt-6 lg:pl-0'
        >
          <span
            aria-hidden
            data-step-line
            className='bg-border-strong absolute inset-y-0 left-0 w-px lg:inset-x-0 lg:bottom-auto lg:h-px lg:w-auto'
          />
          <span
            aria-hidden
            className='bg-accent-mark absolute top-1.5 -left-1.5 size-3 rounded-full lg:-top-1.5 lg:left-0'
          />
          <h3 className='type-h4 text-fg'>
            {i + 1}. {step.title}
          </h3>
          <p className='type-body-sm text-fg-secondary'>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
