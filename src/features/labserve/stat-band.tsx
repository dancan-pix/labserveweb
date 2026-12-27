import { StatFigure } from '@/components/shared/stat-figure';
import { stats, type Stat, type StatId } from '@/config/labserve-stats';

/** Figures from labserve-stats.ts, with a note while any is unconfirmed. */
export function StatBand({ ids }: { ids: StatId[] }) {
  const shown: Stat[] = ids.map(id => stats[id]);
  return (
    <div className='flex flex-col gap-8'>
      <ul
        data-reveal='stagger'
        className='grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none'
      >
        {shown.map(stat => (
          <li key={stat.label}>
            <StatFigure
              value={stat.value}
              label={stat.label}
              note={stat.note}
            />
          </li>
        ))}
      </ul>
      {shown.some(stat => !stat.confirmed) && (
        <p className='type-caption text-fg-muted'>
          Figures from LabServe’s earlier website, pending confirmation.
        </p>
      )}
    </div>
  );
}
