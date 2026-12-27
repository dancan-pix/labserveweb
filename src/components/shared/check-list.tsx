import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function CheckList({
  items,
  className,
}: {
  items: ReactNode[];
  className?: string;
}) {
  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {items.map((item, i) => (
        <li key={i} className='type-body text-fg-secondary flex gap-3'>
          <Check aria-hidden className='text-fg-accent mt-1 size-4 shrink-0' />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
