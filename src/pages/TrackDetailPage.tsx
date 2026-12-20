import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  DollarSign,
  FileCheck2,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CATEGORY_META, getTrackBySlug, INTERNSHIP_TRACKS } from '../data/tracks';
import { TrackCard } from '../components/TrackCard';

export function TrackDetailPage() {
  const { slug = '' } = useParams();
  const track = getTrackBySlug(slug);
  const [expandedWeek, setExpandedWeek] = useState<number>(1);
  const [showReviewWeek, setShowReviewWeek] = useState<number | null>(null);

  if (!track) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          Track not found
        </p>
        <h1 className="mt-4 text-3xl font-bold text-[var(--text)]">
          We couldn&rsquo;t find that internship track.
        </h1>
        <Link
          to="/internships"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b91c1c]"
        >
          Browse all 20 tracks
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const meta = CATEGORY_META[track.category];
  const related = INTERNSHIP_TRACKS.filter(
    (t) => t.id !== track.id && (t.category === track.category || t.isAI === track.isAI)
  ).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="dot-grid-bg hero-glow border-b py-14 sm:py-16" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="font-mono text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--text)]">Znexa</Link>
            <span className="mx-2">/</span>
            <Link to="/internships" className="hover:text-[var(--text)]">Internships</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--text)]">{track.name}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Remote Internship · 4 Weeks · Open Worldwide
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.dotColor }} />
              {meta.label}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
            {track.name} Internship
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {track.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {track.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to={`/quiz?domain=${track.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#b91c1c]"
            >
              Apply for this internship
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#weeks"
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
            >
              See the 4 weeks
            </a>
          </div>

          {/* 4-column glance strip */}
          <div className="surface-card mt-12 grid grid-cols-2 divide-y rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0" style={{ borderColor: 'var(--border)' }}>
            {[
              { value: '4 weeks', label: '1 milestone / week' },
              { value: '2–3 hrs', label: 'Expected per week' },
              { value: 'Remote', label: 'Async, worldwide' },
              { value: 'Up to $100', label: 'Top-performer stipend' },
            ].map((s, idx) => (
              <div key={s.value} className={`p-5 ${idx % 2 === 1 ? 'border-l sm:border-l-0' : ''}`} style={{ borderColor: 'var(--border)' }}>
                <p className="font-mono text-lg font-bold text-[var(--text)]">{s.value}</p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Overview Card */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                In short
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                One cohesive project across 4 milestones
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {track.bestIf} Instead of disconnected toy exercises, each week layers a real
                engineering capability onto the same portfolio project.
              </p>

              <div className="mt-6 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  This internship fits you if
                </p>
                {track.fitBullets.map((b) => (
                  <div key={b} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  <Layers className="h-3 w-3" />
                  What you build
                </span>
                <h3 className="mt-4 text-2xl font-bold text-[var(--text)]">{track.projectName}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {track.projectSummary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {track.weeks.map((w) => (
                    <button
                      key={w.week}
                      type="button"
                      onClick={() => {
                        setExpandedWeek(w.week);
                        document.getElementById('weeks')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-xl border p-3.5 text-left transition hover:border-[#dc2626]/40"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#dc2626]">
                        W{w.week} · {w.hours}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[var(--text)]">{w.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Week-by-Week Syllabus */}
      <section
        id="weeks"
        className="border-t py-16"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Week-by-week syllabus
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)]">
            Every milestone, deliverable & rubric
          </h2>

          <div className="mt-8 space-y-4">
            {track.weeks.map((w) => {
              const isOpen = expandedWeek === w.week;
              const showingReview = showReviewWeek === w.week;
              return (
                <div key={w.week} className="surface-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setExpandedWeek(isOpen ? 0 : w.week)}
                    className="flex w-full flex-wrap items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 font-mono text-sm font-bold text-[#dc2626]">
                        W{w.week}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[var(--text)] sm:text-lg">
                          {w.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-muted)]">
                          <span>{w.level}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {w.hours}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[var(--text-muted)] transition-transform ${
                        isOpen ? 'rotate-180 text-[#dc2626]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t px-6 pb-6 pt-5" style={{ borderColor: 'var(--border)' }}>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {w.summary}
                      </p>

                      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text)]">
                            What you learn
                          </p>
                          <ul className="mt-3 space-y-2">
                            {w.learn.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text)]">
                            What you submit
                          </p>
                          <ul className="mt-3 space-y-2">
                            {w.submit.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                        <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span>
                            <strong className="text-[var(--text)]">Stretch goal:</strong> {w.stretchGoal}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowReviewWeek(showingReview ? null : w.week)}
                          className="font-mono text-xs font-medium text-[#dc2626] hover:underline"
                        >
                          {showingReview ? 'Hide review notes' : `How Week ${w.week} is reviewed →`}
                        </button>
                      </div>

                      {showingReview && (
                        <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {w.reviewNotes}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resume Bullets + Included */}
      <section className="border-t py-16" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Resume outcomes
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                What you can put on your resume
              </h2>
              <div className="mt-6 space-y-3">
                {track.resumeBullets.map((b) => (
                  <div
                    key={b}
                    className="surface-card flex items-start gap-3 rounded-xl px-4 py-3.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-card sticky top-24 rounded-3xl p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Included with every internship
                </p>
                <ul className="mt-5 space-y-4 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-3">
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
                    <span>Verifiable Offer Letter issued on day one (`OF-ZN-...`).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
                    <span>QR-verified Completion Certificate after 3/4 approved milestones.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
                    <span>Letter of Recommendation for standout completion.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <DollarSign className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" />
                    <span>Stipend eligibility up to $100/month for top performers.</span>
                  </li>
                </ul>

                <Link
                  to={`/quiz?domain=${track.id}`}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                >
                  Start {track.shortName} quiz
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-center font-mono text-[11px] text-[var(--text-muted)]">
                  8 questions · ~5 min · Instant result
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tracks */}
      <section className="border-t py-16" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">Related tracks</h2>
            {track.isAI && (
              <Link
                to="/internships/ai"
                className="text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
              >
                Compare all 5 AI tracks →
              </Link>
            )}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <TrackCard key={t.id} track={t} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
