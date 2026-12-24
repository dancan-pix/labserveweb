'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './chromatogram.css';

// An illustrative signal with narrow peaks and a slower return to baseline.
const trace =
  'M0 300 H58 C80 300 82 258 90 258 S98 300 125 300 H146 C176 300 173 124 185 124 C197 124 193 300 244 300 H269 C287 300 287 235 298 235 S307 300 332 300 H363 C389 300 389 22 404 22 C419 22 412 300 476 300 H492 C510 300 510 201 520 201 S530 300 557 300 H580 C609 300 608 95 621 95 C634 95 629 300 678 300 H700 C722 300 722 250 731 250 S742 300 774 300 H800';

export function Chromatogram() {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className='labserve-chromatogram flex min-w-0 flex-col items-end gap-2'
      data-paused={paused}
    >
      <svg
        aria-hidden='true'
        focusable='false'
        viewBox='0 0 800 340'
        className='text-accent-mark pointer-events-none w-full overflow-hidden'
      >
        <g
          className='labserve-trace'
          fill='none'
          stroke='currentColor'
          strokeWidth='4'
          strokeLinecap='round'
        >
          <path d={trace} />
          <path d={trace} transform='translate(800 0)' />
          <circle
            className='labserve-marker'
            cx='404'
            cy='22'
            r='8'
            fill='currentColor'
            stroke='none'
          />
          <circle
            className='labserve-marker'
            cx='1204'
            cy='22'
            r='8'
            fill='currentColor'
            stroke='none'
          />
        </g>
      </svg>
      <Button
        type='button'
        size='sm'
        variant='ghost'
        className='motion-reduce:hidden'
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        {paused ? 'Play animation' : 'Pause animation'}
      </Button>
    </div>
  );
}
