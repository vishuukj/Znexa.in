import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  FileCheck2,
  Lock,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { verifyCredentialId } from '../utils/storage';
import { VerificationRecord } from '../types';
import { SEED_VERIFICATION_RECORDS } from '../data/content';

export function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'certificate' | 'offer'>('certificate');
  const [inputId, setInputId] = useState('');
  const [result, setResult] = useState<VerificationRecord | null>(null);
  const [checked, setChecked] = useState(false);

  const runCheck = (idToTest: string) => {
    const hit = verifyCredentialId(idToTest);
    setResult(hit);
    setChecked(true);
    if (hit) setTab(hit.type);
  };

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setInputId(paramId);
      runCheck(paramId);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCheck(inputId);
  };

  const sampleList = SEED_VERIFICATION_RECORDS.filter((r) => r.type === tab);

  return (
    <div className="dot-grid-bg hero-glow min-h-[78vh] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="eyebrow justify-center">
            <span className="eyebrow-dot" />
            Document verification
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
            Verify a credential
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Check the authenticity of any Znexa.in completion certificate, Letter of Recommendation,
            or internship offer letter in seconds.
          </p>
        </div>

        {/* Main Card */}
        <div className="surface-card mt-10 rounded-3xl p-6 shadow-xl shadow-black/[0.04] sm:p-8 dark:shadow-black/30">
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-2 rounded-xl border p-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
            <button
              type="button"
              onClick={() => {
                setTab('certificate');
                setChecked(false);
                setResult(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                tab === 'certificate'
                  ? 'bg-[var(--bg-card)] text-[var(--text)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Certificate
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('offer');
                setChecked(false);
                setResult(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                tab === 'offer'
                  ? 'bg-[var(--bg-card)] text-[var(--text)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Offer letter
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                placeholder={
                  tab === 'certificate'
                    ? 'Enter ZN-XXXX-XXXX-XXXX or paste QR URL'
                    : 'Enter OF-ZN-XXXX-XXXX'
                }
                className="w-full rounded-xl border bg-[var(--bg-subtle)] py-3 pl-10 pr-4 font-mono text-sm text-[var(--text)] placeholder:font-sans placeholder:text-[var(--text-muted)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#dc2626] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
            >
              Verify
            </button>
          </form>

          {/* Try sample IDs */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>Try sample ID:</span>
            {sampleList.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setInputId(s.id);
                  runCheck(s.id);
                }}
                className="rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[#dc2626]/50 hover:text-[var(--text)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
              >
                {s.id}
              </button>
            ))}
          </div>

          {/* Result Area */}
          {checked && (
            <div className="mt-7 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              {result ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        {result.type === 'certificate' ? (
                          <ShieldCheck className="h-6 w-6" />
                        ) : (
                          <FileCheck2 className="h-6 w-6" />
                        )}
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Authentic {result.type === 'certificate' ? 'Certificate' : 'Offer Letter'} · {result.status}
                        </span>
                        <h2 className="text-xl font-bold text-[var(--text)]">{result.name}</h2>
                      </div>
                    </div>
                    <span className="rounded-lg border border-emerald-500/25 bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text)]">
                      {result.id}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Internship Track
                      </p>
                      <p className="mt-0.5 font-semibold text-[var(--text)]">{result.track}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Institution
                      </p>
                      <p className="mt-0.5 font-semibold text-[var(--text)]">{result.college}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Issue Date
                      </p>
                      <p className="mt-0.5 font-semibold text-[var(--text)]">{result.issueDate}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Duration
                      </p>
                      <p className="mt-0.5 font-semibold text-[var(--text)]">{result.duration}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Milestones
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        {result.milestonesApproved}
                      </p>
                    </div>
                  </div>

                  {(result.lorIncluded || result.stipendEligible) && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-emerald-500/20 pt-4">
                      {result.lorIncluded && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text)]">
                          <Award className="h-3.5 w-3.5 text-orange-500" />
                          Letter of Recommendation included
                        </span>
                      )}
                      {result.stipendEligible && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text)]">
                          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                          Top performer honors
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-red-500/25 bg-red-500/[0.05] p-5 text-sm">
                  <div className="flex items-start gap-3">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                    <div>
                      <p className="font-bold text-[var(--text)]">No matching credential found</p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        Double-check the ID format (<code>ZN-XXXX-XXXX-XXXX</code> or{' '}
                        <code>OF-ZN-XXXX-XXXX</code>) or try one of the sample IDs above.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Helper & Trust Badges */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Checked live', desc: 'Instant validation against issued IDs.' },
            { icon: Lock, title: 'Private by design', desc: 'Never exposes email or phone publicly.' },
            { icon: QrCode, title: 'Free, no sign-up', desc: 'Recruiters verify in one click or scan.' },
          ].map((b) => (
            <div key={b.title} className="surface-card rounded-2xl p-4">
              <b.icon className="h-4 w-4 text-[#dc2626]" />
              <p className="mt-2 text-sm font-bold text-[var(--text)]">{b.title}</p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
