import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { AI_TRACK_SLUGS, INTERNSHIP_TRACKS } from '../data/tracks';

const AI_FAQS = [
  {
    q: 'I only know basic Python. Which AI track should I start with?',
    a: 'Start with AI Engineer if you want to call LLM APIs and build tool-using apps, or Data Science if you prefer SQL, analysis, and business metrics.',
  },
  {
    q: 'What is the difference between AI Engineer and Generative AI?',
    a: 'AI Engineer focuses heavily on tool-calling agents, backend APIs, guardrails, and automated evaluation suites. Generative AI leans into document ingestion, semantic RAG search, streaming copilot UX, and multimodal synthesis.',
  },
  {
    q: 'Do I need a GPU to complete Machine Learning or AI tracks?',
    a: 'No. Every track is intentionally scoped to run smoothly on a regular laptop CPU or free-tier APIs/notebooks without expensive GPU hardware.',
  },
  {
    q: 'Is AI Product Management suitable for non-coding students?',
    a: 'Yes! AI PM centers on discovery memos, PRDs, evaluation rubrics, token unit economics, and clickable prototypes rather than heavy backend coding.',
  },
];

export function AiComparePage() {
  const aiTracks = AI_TRACK_SLUGS.map((slug) =>
    INTERNSHIP_TRACKS.find((t) => t.slug === slug)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div>
      {/* Header matching the editorial clean layout */}
      <section className="border-b py-14 sm:py-16" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="font-mono text-xs text-[var(--text-muted)]">
            <Link to="/" className="hover:text-[var(--text)]">Znexa</Link>
            <span className="mx-2">/</span>
            <Link to="/internships" className="hover:text-[var(--text)]">Internships</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--text)]">AI</span>
          </nav>

          <p className="eyebrow mt-5">
            <span className="eyebrow-dot" />
            5 AI Internships · 4 Weeks Each · Open Worldwide
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
            AI internships: remote, and which one to choose
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Znexa.in runs 5 remote AI internships, each 4 weeks with one reviewed milestone a week:
            AI Engineer, Generative AI, Machine Learning, Data Science, and AI Product Management.
            Choose by what you want to do: build LLM apps, ship copilots, train models, analyze
            data, or define AI products. Top performers earn a stipend of up to $100 a month.
          </p>
        </div>
      </section>

      {/* Compare Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">
            Compare the 5 AI internships
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {aiTracks.map((track) => (
              <div key={track.id} className="surface-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight text-[var(--text)]">
                    {track.name} internship
                  </h3>
                  <span className="rounded-full bg-orange-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                    4 wks
                  </span>
                </div>

                <div className="mt-5 rounded-xl border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    You build
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text)]">{track.projectName}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {track.projectSummary}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Best if
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">{track.bestIf}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                  <Link
                    to={`/internships/${track.slug}`}
                    className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    See 4-week syllabus
                  </Link>
                  <Link
                    to={`/quiz?domain=${track.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#b91c1c]"
                  >
                    Apply
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Quick decision guide */}
          <div className="surface-card mt-14 rounded-3xl p-7 sm:p-10">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              How to choose in 20 seconds
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Want backend LLM agents & evals?', track: 'AI Engineer', to: '/internships/ai-engineer' },
                { label: 'Want RAG search & copilot UI?', track: 'Generative AI', to: '/internships/generative-ai' },
                { label: 'Want scikit-learn, XGBoost & SHAP?', track: 'Machine Learning', to: '/internships/machine-learning' },
                { label: 'Want SQL, funnels & A/B testing?', track: 'Data Science', to: '/internships/data-science' },
                { label: 'Want PRDs, strategy & prototypes?', track: 'AI Product Management', to: '/internships/ai-product-management' },
              ].map((row) => (
                <Link
                  key={row.track}
                  to={row.to}
                  className="group rounded-xl border p-4 transition hover:border-[#dc2626]/50"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <p className="text-xs text-[var(--text-secondary)]">{row.label}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-[var(--text)] group-hover:text-[#dc2626]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {row.track}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* AI FAQ */}
          <div className="mt-14 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">
              AI track FAQ
            </h2>
            <div className="mt-6 space-y-3">
              {AI_FAQS.map((item, idx) => {
                const open = openIdx === idx;
                return (
                  <div key={item.q} className="surface-card overflow-hidden rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[var(--text)]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                          open ? 'rotate-180 text-[#dc2626]' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div
                        className="border-t px-5 pb-5 pt-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
