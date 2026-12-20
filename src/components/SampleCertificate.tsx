import { Award, CheckCircle2, QrCode, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';

export function SampleCertificate({
  name = 'Your Full Name',
  track = 'AI Engineer Intern',
  certId = 'ZN-2026-AI01-8K4M',
  date = 'December 2026',
  milestones = '4 / 4 Milestones Approved',
}: {
  name?: string;
  track?: string;
  certId?: string;
  date?: string;
  milestones?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-xl shadow-black/[0.06] dark:border-zinc-700/70 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Subtle decorative corner glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-2xl"
        style={{ background: 'linear-gradient(135deg, #dc2626, #f97316)' }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <Logo size={26} showDomain />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="h-3 w-3" />
          Verified Preview
        </span>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          Certificate of Internship Completion
        </p>
        <h4 className="mt-2 text-2xl font-bold tracking-tight">{name}</h4>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Successfully completed the 4-week remote, project-based internship in{' '}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">{track}</span>,
          fulfilling all weekly engineering deliverables reviewed by Znexa.in.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Milestones</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            {milestones}
          </p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Issued</p>
          <p className="mt-0.5 text-xs font-semibold">{date}</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
            Credential ID
          </p>
          <p className="font-mono text-xs font-semibold tracking-wide text-zinc-900 dark:text-zinc-200">
            {certId}
          </p>
          <p className="mt-0.5 text-[10px] text-zinc-500">Check live at znexa.in/verify</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
          <QrCode className="h-7 w-7" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-[10px] text-zinc-400">
        <Award className="h-3 w-3 text-orange-500" />
        Sample layout shown for preview — real IDs are verified live at /verify.
      </div>
    </div>
  );
}
