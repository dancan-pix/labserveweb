import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { sample, toPath } from '@/lib/chromatogram';
import { brand } from '@/styles/brand';

export const alt = 'LabServe Consulting: GC, LC and MS instrument service';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const trace = toPath(
  sample({
    peaks: [
      { at: 0.08, height: 0.5, width: 0.01 },
      { at: 0.25, height: 0.32, width: 0.01 },
      { at: 0.42, height: 0.95, width: 0.011 },
      { at: 0.6, height: 0.42, width: 0.011 },
      { at: 0.77, height: 0.7, width: 0.012 },
      { at: 0.92, height: 0.3, width: 0.012 },
    ],
    background: 0.03,
  }),
  1200,
  200
);

/** The card shown when a page is shared. */
export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), 'public/brand/labserve-logo.svg'),
    'base64'
  );
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: brand.primary,
        color: brand.ink,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '64px 72px 0',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 78,
            lineHeight: 1.05,
            width: 780,
          }}
        >
          When an instrument stops, your lab shouldn’t.
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img
          src={'data:image/svg+xml;base64,' + logo}
          width={210}
          height={210}
        />
      </div>
      <svg width='1200' height='204' viewBox='0 0 1200 204'>
        <path d={trace} fill='none' stroke={brand.ink} strokeWidth='4' />
      </svg>
    </div>,
    size
  );
}
