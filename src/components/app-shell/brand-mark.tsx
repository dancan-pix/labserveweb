import Image from 'next/image';
import { cn } from '@/lib/utils';

/** The supplied logo, unaltered. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src='/brand/labserve-logo.svg'
      alt=''
      width={400}
      height={400}
      unoptimized
      preload
      className={cn('size-12 md:size-14', className)}
    />
  );
}
