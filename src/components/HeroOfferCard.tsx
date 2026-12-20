import { useEffect, useState } from 'react';
import { CheckCircle2, DollarSign, ShieldCheck } from 'lucide-react';
import { LIVE_ACTIVITY_FEED } from '../data/content';
import { Logo } from './Logo';

export function HeroOfferCard() {
  const [tickerIdx, setTickerIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % LIVE_ACTIVITY_FEED.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const current = LIVE_ACTIVITY_FEED[tickerIdx];

  return (
    <div className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0">
      {/* Floating Top Badge */}
      <div className="animate-float absolute -left-3 -top-5 z-20 hidden rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 shadow-xl shadow-black/[0.08] sm:flex sm:items-center sm:gap-2.5 dark:border-zinc-700/80 dark:bg-zinc-900">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-zinc-900 dark:text-white">Week 2 approved</p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Reviewed by a working engineer
          </p>
        </div>
      </div>

      {/* Main Dark Offer Letter Card */}
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-[#1a0f0d] p-6 text-white shadow-2xl shadow-black/25 sm:p-7">
        {/* Ambient corner gradient */}
        <div
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #f97316, #dc2626 70%)' }}
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo size={26} />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            Offer Letter Preview
          </span>
        </div>

        <div className="relative mt-7 border-t border-white/10 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange-400">
            Selected Intern · Sample
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">Your Name</h3>
          <p className="mt-1 text-sm text-zinc-300">Full Stack Engineer Intern</p>

          <div className="mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Duration</p>
              <p className="mt-1 font-mono text-xs font-semibold text-white">4 weeks</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Format</p>
              <p className="mt-1 font-mono text-xs font-semibold text-white">Remote</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Effort</p>
              <p className="mt-1 font-mono text-xs font-semibold text-white">2–3 hrs/wk</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Milestones approved</span>
              <span className="font-mono font-semibold text-emerald-400">2 / 4</span>
            </div>
            <div className="mt-2 flex gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-emerald-400" />
              <span className="h-1.5 flex-1 rounded-full bg-emerald-400" />
              <span className="h-1.5 flex-1 rounded-full bg-white/15" />
              <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] text-zinc-400">
            <span>ID: OF-ZN-2026-1042</span>
            <span>Verify at znexa.in/verify</span>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Right Stipend Badge */}
      <div className="animate-float-delayed absolute -bottom-5 -right-2 z-20 hidden rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 shadow-xl shadow-black/[0.08] sm:flex sm:items-center sm:gap-2.5 dark:border-zinc-700/80 dark:bg-zinc-900">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/12 text-orange-600 dark:text-orange-400">
          <DollarSign className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-zinc-900 dark:text-white">
            Up to $100 / month
          </p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">For top performers</p>
        </div>
      </div>

      {/* Live Activity Ticker */}
      <div className="surface-card mt-8 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse-dot" />
          <div className="min-w-0 truncate text-xs">
            <span className="font-semibold text-[var(--text)]">{current.name}</span>{' '}
            <span className="text-[var(--text-muted)]">({current.college}) ·</span>{' '}
            <span className="text-emerald-600 dark:text-emerald-400">{current.action}</span>
          </div>
        </div>
        <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)]">
          {current.time}
        </span>
      </div>
    </div>
  );
}
