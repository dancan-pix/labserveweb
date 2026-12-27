import { CountUp } from '@/components/shared/count-up';

/**
 * A single large figure with a label.
 *
 * The figure is real text, and the label beneath it says
 * what it counts, so the number is never left to speak alone.
 */
export function StatFigure({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className='flex flex-col gap-2'>
      <span className='type-stat text-fg'>
        <CountUp value={value} />
      </span>
      <span className='type-label text-fg'>{label}</span>
      {note ? <span className='type-caption text-fg-muted'>{note}</span> : null}
    </div>
  );
}
