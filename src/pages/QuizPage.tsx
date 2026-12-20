import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { CATEGORY_META, getTrackBySlug, INTERNSHIP_TRACKS } from '../data/tracks';
import { GENERAL_QUIZ_QUESTIONS } from '../data/quiz';
import { generateId, saveApplication, setSessionEmail } from '../utils/storage';
import { ApplicationRecord } from '../types';

type Stage = 'select' | 'quiz' | 'details' | 'submitted';

export function QuizPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialDomain = searchParams.get('domain') || 'ai-engineer';
  const matched = getTrackBySlug(initialDomain);

  const [selectedId, setSelectedId] = useState<string>(matched?.id || 'ai-engineer');
  const [stage, setStage] = useState<Stage>('select');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Application form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [graduationYear, setGraduationYear] = useState('2027');
  const [githubOrLinkedin, setGithubOrLinkedin] = useState('');
  const [formError, setFormError] = useState('');
  const [createdApp, setCreatedApp] = useState<ApplicationRecord | null>(null);

  useEffect(() => {
    const param = searchParams.get('domain');
    if (param) {
      const hit = getTrackBySlug(param);
      if (hit) setSelectedId(hit.id);
    }
  }, [searchParams]);

  const selectedTrack =
    INTERNSHIP_TRACKS.find((t) => t.id === selectedId) || INTERNSHIP_TRACKS[0];

  const score = GENERAL_QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const question = GENERAL_QUIZ_QUESTIONS[currentQ];
  const answeredCurrent = answers[question.id] !== undefined;

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !college.trim()) {
      setFormError('Please fill in your full name, email, and college or institution.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');

    const shortCode = selectedTrack.id.replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase().padEnd(4, 'X');
    const offerId = generateId('OF-ZN-2026', shortCode);
    const certId = generateId('ZN-2026', shortCode);

    const record: ApplicationRecord = {
      email: email.trim().toLowerCase(),
      fullName: fullName.trim(),
      college: college.trim(),
      graduationYear,
      githubOrLinkedin: githubOrLinkedin.trim() || 'https://github.com',
      domainSlug: selectedTrack.slug,
      trackName: selectedTrack.name,
      quizScore: score,
      quizTotal: GENERAL_QUIZ_QUESTIONS.length,
      submittedAt: new Date().toISOString(),
      offerId,
      certificateId: certId,
      status: 'Shortlisted',
      milestones: selectedTrack.weeks.map((w, idx) => ({
        week: w.week,
        title: w.title,
        status: idx === 0 ? 'pending' : 'pending',
      })),
    };

    saveApplication(record);
    setSessionEmail(record.email);
    setCreatedApp(record);
    setStage('submitted');
  };

  if (stage === 'select') {
    return (
      <div className="pb-28">
        <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Step 1 of 2 · Choose your track
              </p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
                Pick a domain to start your screening quiz
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                All 20 domains are currently open. You can preview any track&rsquo;s 4-week plan first.
              </p>
            </div>
            <Link
              to="/apply?view=status"
              className="text-sm font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text)] hover:underline"
            >
              Already applied? Check status →
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              { icon: Sparkles, text: '8 questions' },
              { icon: Clock, text: '~5 minutes' },
              { icon: CheckCircle2, text: 'Instant result' },
              { icon: Users, text: 'Everyone eligible to apply' },
            ].map((pill) => (
              <span
                key={pill.text}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
              >
                <pill.icon className="h-3.5 w-3.5 text-orange-500" />
                {pill.text}
              </span>
            ))}
          </div>

          {/* 4-column 20-domain radio grid */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNSHIP_TRACKS.map((track) => {
              const selected = track.id === selectedId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedId(track.id)}
                  className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-[#dc2626] bg-red-500/[0.04] ring-2 ring-red-500/20'
                      : 'border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: CATEGORY_META[track.category].dotColor }}
                      />
                      {track.categoryLabel}
                    </span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        selected ? 'border-[#dc2626] bg-[#dc2626]' : 'border-[var(--border-strong)]'
                      }`}
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold text-[var(--text)]">{track.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {track.tags.join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Sticky bottom bar */}
        <div
          className="fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md"
          style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border)' }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Selected domain
              </p>
              <p className="truncate text-sm font-bold text-[var(--text)]">{selectedTrack.name}</p>
            </div>
            <button
              type="button"
              onClick={() => setStage('quiz')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#b91c1c]"
            >
              Start quiz
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'quiz') {
    const progressPct = Math.round(((currentQ + 1) / GENERAL_QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span>
            {selectedTrack.name} · Q{currentQ + 1} / {GENERAL_QUIZ_QUESTIONS.length}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#dc2626] to-[#f97316] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="surface-card mt-8 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-bold leading-snug text-[var(--text)] sm:text-2xl">
            {question.question}
          </h2>

          <div className="mt-6 space-y-3">
            {question.options.map((opt, idx) => {
              const picked = answers[question.id] === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [question.id]: idx,
                    }))
                  }
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm transition ${
                    picked
                      ? 'border-[#dc2626] bg-red-500/[0.06] font-medium text-[var(--text)]'
                      : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-bold ${
                      picked
                        ? 'border-[#dc2626] bg-[#dc2626] text-white'
                        : 'border-[var(--border-strong)] text-[var(--text-muted)]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between border-t pt-5" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={() => {
                if (currentQ === 0) setStage('select');
                else setCurrentQ((p) => p - 1);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            <button
              type="button"
              disabled={!answeredCurrent}
              onClick={() => {
                if (currentQ < GENERAL_QUIZ_QUESTIONS.length - 1) {
                  setCurrentQ((p) => p + 1);
                } else {
                  setStage('details');
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentQ === GENERAL_QUIZ_QUESTIONS.length - 1 ? 'See result & continue' : 'Next'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'details') {
    const passed = score >= 4;
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                <Trophy className="h-6 w-6" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {passed ? 'Ready for review' : 'Quiz completed'}
                </p>
                <h2 className="text-2xl font-bold text-[var(--text)]">
                  Score: {score} / {GENERAL_QUIZ_QUESTIONS.length}
                </h2>
              </div>
            </div>
            <span className="rounded-full border px-3 py-1 font-mono text-xs text-[var(--text-secondary)]" style={{ borderColor: 'var(--border)' }}>
              {selectedTrack.shortName}
            </span>
          </div>

          <p className="mt-5 text-sm text-[var(--text-secondary)]">
            Complete your application details below to receive your offer letter ID and unlock the
            local Student Dashboard demo. (Data stays in your browser&rsquo;s localStorage.)
          </p>

          <form onSubmit={handleSubmitApplication} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                  Full name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Riya Verma"
                  className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                  Email address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                  College / University *
                </label>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. NIT Jaipur"
                  className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                  style={{ borderColor: 'var(--border)' }}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                  Grad year
                </label>
                <select
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {['2025', '2026', '2027', '2028', '2029', 'Graduate'].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">
                GitHub or LinkedIn URL (optional)
              </label>
              <input
                type="url"
                value={githubOrLinkedin}
                onChange={(e) => setGithubOrLinkedin(e.target.value)}
                placeholder="https://github.com/yourusername"
                className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>

            {formError && <p className="text-xs font-medium text-red-500">{formError}</p>}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
            >
              Submit application & generate Offer ID
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="surface-card rounded-3xl p-7 text-center sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <p className="eyebrow mt-5 justify-center">
          <span className="eyebrow-dot" />
          Application recorded (Demo)
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)]">
          Welcome to Znexa.in, {createdApp?.fullName.split(' ')[0]}!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          You&rsquo;re registered in the <strong>{createdApp?.trackName}</strong> track. Your
          Offer Letter ID is saved locally and can already be checked in <code>/verify</code>.
        </p>

        <div className="mt-6 rounded-2xl border p-5 text-left" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Offer Letter ID
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-[var(--text)]">
                {createdApp?.offerId}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Quiz Score
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {createdApp?.quizScore} / {createdApp?.quizTotal}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
          >
            Open Student Dashboard
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to={`/verify?id=${createdApp?.offerId || ''}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            Verify offer ID
          </Link>
        </div>
      </div>
    </div>
  );
}
