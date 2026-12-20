import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  findApplicationByEmail,
  getSessionEmail,
  getStoredApplications,
  saveApplication,
  setSessionEmail,
} from '../utils/storage';
import { ApplicationRecord } from '../types';
import { SampleCertificate } from '../components/SampleCertificate';

export function DashboardPage() {
  const [sessionEmail, setLocalSession] = useState<string | null>(() => getSessionEmail());
  const [loginEmail, setLoginEmail] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('123456');
  const [loginError, setLoginError] = useState('');

  // Milestone submission modal/inline state
  const [activeWeek, setActiveWeek] = useState<number | null>(null);
  const [repoUrl, setRepoUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  const [appState, setAppState] = useState<ApplicationRecord | undefined>(() => {
    const email = getSessionEmail();
    return email ? findApplicationByEmail(email) : undefined;
  });

  const handleRequestCode = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findApplicationByEmail(loginEmail);
    if (!found) {
      setLoginError(
        'No local application found for this email yet. Complete the 5-min quiz to create one, or click "Load demo intern".'
      );
      return;
    }
    setLoginError('');
    setOtpStep(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findApplicationByEmail(loginEmail);
    if (!found) return;
    setSessionEmail(found.email);
    setLocalSession(found.email);
    setAppState(found);
    setOtpStep(false);
  };

  const handleLoadDemo = () => {
    const demo: ApplicationRecord = {
      email: 'demo@znexa.in',
      fullName: 'Aarav Rao (Demo)',
      college: 'VIT Vellore',
      graduationYear: '2027',
      githubOrLinkedin: 'https://github.com',
      domainSlug: 'ai-engineer',
      trackName: 'AI Engineer',
      quizScore: 7,
      quizTotal: 8,
      submittedAt: new Date().toISOString(),
      offerId: 'OF-ZN-2026-DEMO',
      certificateId: 'ZN-2026-DEMO-8K4M',
      status: 'In Progress',
      milestones: [
        {
          week: 1,
          title: 'Your First Tool-Calling LLM Call',
          status: 'approved',
          repoUrl: 'https://github.com',
          feedback: 'Clean JSON schema design and helpful trace logs.',
        },
        {
          week: 2,
          title: 'Multi-Tool Triage Agent',
          status: 'approved',
          repoUrl: 'https://github.com',
          feedback: 'Solid error recovery when mock tool inputs fail.',
        },
        {
          week: 3,
          title: 'RAG for Policy-Grounded Replies',
          status: 'pending',
        },
        {
          week: 4,
          title: 'API, Evals and Guardrails',
          status: 'pending',
        },
      ],
    };
    saveApplication(demo);
    setSessionEmail(demo.email);
    setLocalSession(demo.email);
    setAppState(demo);
  };

  const handleLogout = () => {
    setSessionEmail(null);
    setLocalSession(null);
    setAppState(undefined);
    setLoginEmail('');
    setOtpStep(false);
  };

  const handleSubmitMilestone = (e: React.FormEvent, weekNum: number) => {
    e.preventDefault();
    if (!appState) return;
    const updatedMilestones = appState.milestones.map((m) =>
      m.week === weekNum
        ? {
            ...m,
            status: 'approved' as const,
            repoUrl: repoUrl.trim() || 'https://github.com',
            linkedinUrl: linkedinUrl.trim() || 'https://linkedin.com',
            feedback: 'Auto-approved in interactive demo mode — ready for next milestone!',
          }
        : m
    );
    const approvedCount = updatedMilestones.filter((m) => m.status === 'approved').length;
    const updated: ApplicationRecord = {
      ...appState,
      status: approvedCount === 4 ? 'Completed' : 'In Progress',
      milestones: updatedMilestones,
    };
    saveApplication(updated);
    setAppState(updated);
    setActiveWeek(null);
    setRepoUrl('');
    setLinkedinUrl('');
  };

  if (!sessionEmail || !appState) {
    const existingApps = getStoredApplications();
    return (
      <div className="dot-grid-bg hero-glow min-h-[75vh] py-16 sm:py-20">
        <div className="mx-auto max-w-md px-4 sm:px-6">
          <div className="surface-card rounded-3xl p-7 sm:p-8">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Student Portal
            </p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              Log in with email
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Passwordless login using a one-time code. (Demo uses local browser storage.)
            </p>

            {!otpStep ? (
              <form onSubmit={handleRequestCode} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                    Application email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@college.edu"
                      className="w-full rounded-xl border bg-[var(--bg-subtle)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                  </div>
                </div>
                {loginError && <p className="text-xs text-red-500">{loginError}</p>}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                >
                  Get login code
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
                <p className="rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                  Demo OTP ready for <strong>{loginEmail}</strong>: use code <code>123456</code>.
                </p>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full rounded-xl border bg-[var(--bg-subtle)] px-4 py-2.5 text-center font-mono text-lg tracking-widest text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                  style={{ borderColor: 'var(--border)' }}
                />
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                >
                  Verify & enter dashboard
                </button>
              </form>
            )}

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--border)]" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                or explore now
              </span>
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>

            <button
              type="button"
              onClick={handleLoadDemo}
              className="flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              Load demo intern workspace
            </button>

            {existingApps.length > 0 && (
              <div className="mt-5 text-xs text-[var(--text-muted)]">
                Saved on this browser:{' '}
                {existingApps.map((a) => (
                  <button
                    key={a.email}
                    type="button"
                    onClick={() => {
                      setLoginEmail(a.email);
                      setSessionEmail(a.email);
                      setLocalSession(a.email);
                      setAppState(a);
                    }}
                    className="mr-2 font-mono text-[var(--text-secondary)] underline hover:text-[#dc2626]"
                  >
                    {a.email}
                  </button>
                ))}
              </div>
            )}

            <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
              Haven&rsquo;t applied yet?{' '}
              <Link to="/quiz" className="font-semibold text-[#dc2626] hover:underline">
                Take the 5-min quiz
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const approvedCount = appState.milestones.filter((m) => m.status === 'approved').length;
  const certUnlocked = approvedCount >= 3;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Student Dashboard · {appState.trackName}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text)]">
            Welcome back, {appState.fullName.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {appState.college} · {appState.email}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Milestones approved
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {approvedCount} / 4
          </p>
          <div className="mt-3 flex gap-1.5">
            {appState.milestones.map((m) => (
              <span
                key={m.week}
                className={`h-1.5 flex-1 rounded-full ${
                  m.status === 'approved' ? 'bg-emerald-500' : 'bg-[var(--bg-muted)]'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Offer Letter ID
          </p>
          <p className="mt-2 font-mono text-base font-bold text-[var(--text)]">
            {appState.offerId}
          </p>
          <Link
            to={`/verify?id=${appState.offerId}`}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#dc2626] hover:underline"
          >
            Verify live <ExternalLink className="h-3 w-3" />
          </Link>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Certificate status
          </p>
          <p className="mt-2 text-base font-bold text-[var(--text)]">
            {certUnlocked ? 'Unlocked & Verifiable' : `${3 - approvedCount} more needed`}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
            {certUnlocked ? appState.certificateId : 'Requires 3 / 4 approved'}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-xl font-bold text-[var(--text)]">Weekly milestones</h2>
          {appState.milestones.map((m) => {
            const approved = m.status === 'approved';
            const editing = activeWeek === m.week;
            return (
              <div key={m.week} className="surface-card rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                        approved
                          ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                          : 'bg-[var(--bg-muted)] text-[var(--text-secondary)]'
                      }`}
                    >
                      W{m.week}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[var(--text)]">{m.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {approved ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Approved
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3" /> Pending submission
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  {!approved && (
                    <button
                      type="button"
                      onClick={() => setActiveWeek(editing ? null : m.week)}
                      className="rounded-lg bg-[#dc2626] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#b91c1c]"
                    >
                      {editing ? 'Cancel' : 'Submit week'}
                    </button>
                  )}
                </div>

                {approved && m.feedback && (
                  <p className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                    <strong className="text-emerald-700 dark:text-emerald-400">Reviewer note:</strong>{' '}
                    {m.feedback}
                  </p>
                )}

                {editing && (
                  <form
                    onSubmit={(e) => handleSubmitMilestone(e, m.week)}
                    className="mt-4 space-y-3 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <input
                      type="url"
                      required
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      placeholder="GitHub repository URL (https://github.com/...)"
                      className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2 text-xs text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                    <input
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="LinkedIn progress post URL (optional)"
                      className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2 text-xs text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit & simulate approval
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-5">
            <h2 className="text-xl font-bold text-[var(--text)]">Credential preview</h2>
            <SampleCertificate
              name={appState.fullName}
              track={`${appState.trackName} Intern`}
              certId={appState.certificateId}
              milestones={`${approvedCount} / 4 Milestones Approved`}
            />
            {certUnlocked ? (
              <Link
                to={`/verify?id=${appState.certificateId}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <ShieldCheck className="h-4 w-4" />
                Verify my certificate live
              </Link>
            ) : (
              <div className="surface-card flex items-start gap-3 rounded-2xl p-4 text-xs text-[var(--text-secondary)]">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span>
                  Submit and pass <strong>{3 - approvedCount} more milestone(s)</strong> to unlock
                  your verifiable certificate ID (<code>{appState.certificateId}</code>) on{' '}
                  <code>/verify</code>.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
