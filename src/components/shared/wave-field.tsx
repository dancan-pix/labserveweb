import { cn } from '@/lib/utils';

/**
 * The flowing dotted wave that bleeds off the edge of the reference design's
 * hero sections.
 *
 * Drawn rather than imported: it is a mathematical form, so generating it
 * costs a few lines and keeps it token-coloured, resolution-independent and
 * free of a 200 KB download. Each strand is a sine wave sampled into dots
 * whose size and opacity fall off toward the edges.
 *
 * Decorative, `aria-hidden`, and never behind body text — it sits beside or
 * beyond the reading column so nothing is measured against it.
 */
export function WaveField({
  strands = 26,
  className,
}: {
  strands?: number;
  className?: string;
}) {
  const width = 640;
  const height = 720;

  return (
    <svg
      aria-hidden
      focusable='false'
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio='xMidYMid slice'
      className={cn(
        'text-accent-mark pointer-events-none absolute inset-y-0 right-0 h-full w-[min(55vw,40rem)]',
        className
      )}
    >
      {Array.from({ length: strands }, (_, strand) => {
        const t = strand / (strands - 1);
        // Strands fan out from a tight bundle at the top right.
        const amplitude = 40 + t * 150;
        const phase = t * 1.5;
        const baseY = 90 + t * 430;
        const dots = 44;

        return (
          <g key={strand} opacity={0.1 + (1 - Math.abs(t - 0.45) * 1.6) * 0.3}>
            {Array.from({ length: dots }, (__, dot) => {
              const u = dot / (dots - 1);
              const x = u * width;
              const y =
                baseY + Math.sin(u * Math.PI * 1.15 + phase) * amplitude;
              // Dots thin out toward the left, so the field dissolves rather
              // than ending in a hard edge beside the text.
              const r = 0.8 + u * 1.9;
              return (
                <circle
                  key={dot}
                  cx={x.toFixed(1)}
                  cy={y.toFixed(1)}
                  r={r.toFixed(2)}
                  fill='currentColor'
                  opacity={(0.15 + u * 0.85).toFixed(2)}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
