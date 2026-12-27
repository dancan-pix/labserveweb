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
      className={cn(
        'grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-6',
        className
      )}
    >
      {steps.map((step, i) => (
        <li
          key={step.title}
          className='border-border-strong relative flex flex-col gap-2 border-l pb-1 pl-6 lg:border-t lg:border-l-0 lg:pt-6 lg:pl-0'
        >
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
