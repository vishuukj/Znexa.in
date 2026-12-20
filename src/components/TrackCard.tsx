import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { InternshipTrack } from '../types';
import { CATEGORY_META } from '../data/tracks';

export function TrackCard({
  track,
  compact = false,
}: {
  track: InternshipTrack;
  compact?: boolean;
}) {
  const meta = CATEGORY_META[track.category];

  return (
    <div className="surface-card group flex h-full flex-col rounded-2xl p-6 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.04] dark:hover:shadow-black/30">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: meta.dotColor }}
            aria-hidden="true"
          />
          {track.categoryLabel}
        </span>
        {track.isAI && (
          <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-orange-600 dark:text-orange-400">
            AI Track
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--text)] group-hover:text-[#dc2626] transition-colors">
        <Link to={`/internships/${track.slug}`}>{track.name}</Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        {compact ? track.tagline : track.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {track.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border)' }}>
        <Link
          to={`/internships/${track.slug}`}
          className="text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text)]"
        >
          View details
        </Link>
        <Link
          to={`/quiz?domain=${track.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] transition group-hover:translate-x-0.5"
        >
          Apply
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
