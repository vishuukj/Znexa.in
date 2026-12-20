import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { CATEGORY_META, INTERNSHIP_TRACKS } from '../data/tracks';
import { TrackCategory } from '../types';
import { TrackCard } from '../components/TrackCard';

const CATEGORY_ORDER: TrackCategory[] = [
  'web-design',
  'ai-data-python',
  'systems-core',
  'mobile-cloud',
];

export function InternshipsPage() {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TrackCategory>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERNSHIP_TRACKS.filter((t) => {
      const catMatch = categoryFilter === 'all' || t.category === categoryFilter;
      const qMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.projectName.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        t.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, categoryFilter]);

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((cat) => ({
      category: cat,
      meta: CATEGORY_META[cat],
      tracks: filtered.filter((t) => t.category === cat),
    })).filter((g) => g.tracks.length > 0);
  }, [filtered]);

  return (
    <div>
      {/* Header */}
      <section className="dot-grid-bg hero-glow border-b py-14 sm:py-16" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="font-mono text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--text)]">Znexa</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--text)]">Internships</span>
          </nav>

          <p className="eyebrow mt-5">
            <span className="eyebrow-dot" />
            20 Remote Tracks · 4 Weeks Each · Open Worldwide
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-5xl">
            Every internship track, with the full 4-week plan upfront
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Inspect each project, weekly deliverables, and review rubric before you take the
            5-minute screening quiz.
          </p>

          {/* Search + Category pills */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  categoryFilter === 'all'
                    ? 'border-[var(--text)] bg-[var(--text)] text-[var(--bg)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                All <span className="opacity-70">{INTERNSHIP_TRACKS.length}</span>
              </button>
              {CATEGORY_ORDER.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    categoryFilter === cat
                      ? 'border-[var(--text)] bg-[var(--text)] text-[var(--bg)]'
                      : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: CATEGORY_META[cat].dotColor }}
                  />
                  {CATEGORY_META[cat].label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search track, skill or project"
                className="w-full rounded-xl border bg-[var(--bg-card)] py-2 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>
          </div>

          {/* AI Comparison Callout */}
          <div className="surface-card mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/12 text-orange-600 dark:text-orange-400">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[var(--text)]">
                  Choosing between the 5 AI internships?
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Compare AI Engineer, Generative AI, ML, Data Science, and AI Product Management side by side.
                </p>
              </div>
            </div>
            <Link
              to="/internships/ai"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              Compare AI tracks
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Grouped Sections */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
          {grouped.length === 0 ? (
            <div className="surface-card rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-[var(--text)]">
                No tracks matched &ldquo;{query}&rdquo;
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-4 text-sm font-semibold text-[#dc2626] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            grouped.map(({ category, meta, tracks }) => (
              <div key={category} id={category}>
                <div className="flex flex-col justify-between gap-2 border-b pb-4 sm:flex-row sm:items-end" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: meta.dotColor }}
                      />
                      <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">
                        {meta.label}
                      </h2>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        ({tracks.length})
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{meta.description}</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {tracks.map((track) => (
                    <TrackCard key={track.id} track={track} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
