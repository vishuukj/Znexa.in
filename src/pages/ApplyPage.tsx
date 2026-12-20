import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Search } from 'lucide-react';
import { findApplicationByEmail } from '../utils/storage';
import { ApplicationRecord } from '../types';

export function ApplyPage() {
  const [searchParams] = useSearchParams();
  const view = searchParams.get('view');

  const [email, setEmail] = useState('');
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<ApplicationRecord | undefined>(undefined);

  if (view !== 'status') {
    return <Navigate to="/quiz" replace />;
  }

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(findApplicationByEmail(email));
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="eyebrow">
        <span className="eyebrow-dot" />
        Application status
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
        Check your application status
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
        Enter the email you used when completing the screening quiz on this browser.
      </p>

      <form onSubmit={handleLookup} className="surface-card mt-8 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            className="w-full rounded-xl border bg-[var(--bg-subtle)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
            style={{ borderColor: 'var(--border)' }}
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
        >
          Check status
        </button>
      </form>

      {searched && (
        <div className="mt-6">
          {result ? (
            <div className="surface-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {result.status}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[var(--text)]">{result.fullName}</h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {result.trackName} · {result.college}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Offer ID
                  </p>
                  <p className="font-mono text-sm font-bold text-[var(--text)]">{result.offerId}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)]"
                >
                  Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={`/verify?id=${result.offerId}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold text-[var(--text)]"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  Verify Offer ID
                </Link>
              </div>
            </div>
          ) : (
            <div className="surface-card rounded-2xl p-6 text-sm text-[var(--text-secondary)]">
              No local application found for <strong>{email}</strong>. Start the 5-minute quiz to
              apply on this browser.{' '}
              <Link to="/quiz" className="font-semibold text-[#dc2626] hover:underline">
                Take the quiz →
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 4-step post-submission timeline */}
      <div className="mt-14">
        <h2 className="text-xl font-bold text-[var(--text)]">What happens after you apply</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: CheckCircle2, step: '01', title: 'Quiz logged', desc: 'Your track choice & score are saved for human review.' },
            { icon: Clock, step: '02', title: 'Shortlist review', desc: 'Reviewers evaluate responses within 48 hours.' },
            { icon: CheckCircle2, step: '03', title: 'Offer letter issued', desc: 'Receive a verifiable OF-ZN-... offer ID.' },
            { icon: ArrowRight, step: '04', title: 'Week 1 unlocks', desc: 'Submit milestones inside your Student Dashboard.' },
          ].map((s) => (
            <div key={s.step} className="surface-card rounded-2xl p-5">
              <span className="font-mono text-xs font-bold text-[#dc2626]">{s.step}</span>
              <h3 className="mt-2 text-sm font-bold text-[var(--text)]">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
