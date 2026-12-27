import Image from 'next/image';
import { clientLogos } from '@/config/client-logos';
import { findSupplied } from '@/lib/media';

/** Client logos, or labelled slots until the official files are supplied. */
export function LogoStrip() {
  return (
    <ul
      data-reveal='stagger'
      className='grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6'
    >
      {clientLogos.map(logo => {
        const src = findSupplied('logos', logo.id, ['svg', 'webp', 'png']);
        return (
          <li key={logo.id} className='relative h-24'>
            {src ? (
              <Image
                src={src}
                alt={logo.name}
                fill
                unoptimized={src.endsWith('.svg')}
                sizes='12rem'
                className='object-contain p-3'
              />
            ) : (
              <div className='border-border-strong bg-surface-card flex h-full flex-col items-center justify-center rounded-lg border border-dashed text-center'>
                <span className='type-label text-fg-secondary'>
                  {logo.name}
                </span>
                <span className='type-caption text-fg-muted'>
                  320 × 160 px, SVG or PNG
                </span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
