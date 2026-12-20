import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  DollarSign,
  ExternalLink,
  FileCheck2,
  GitBranch,
  Mail,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import { CATEGORY_META, INTERNSHIP_TRACKS } from '../data/tracks';
import { WALL_OF_WORK } from '../data/content';
import { TrackCategory } from '../types';
import { HeroOfferCard } from '../components/HeroOfferCard';
import { TrackCard } from '../components/TrackCard';
import { SampleCertificate } from '../components/SampleCertificate';
import { FaqSection } from '../components/FaqSection';
import { Reveal } from '../components/Reveal';

const FEATURED_CTA_IDS = ['webdev', 'ai-engineer', 'python', 'datascience', 'devops'];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | TrackCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [ctaDomainId, setCtaDomainId] = useState('webdev');

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERNSHIP_TRACKS.filter((t) => {
      const catMatch = selectedCategory === 'all' || t.category === selectedCategory;
      const qMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        t.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedTracks = showAll || searchQuery || selectedCategory !== 'all'
    ? filteredTracks
    : filteredTracks.slice(0, 9);

  const selectedCtaTrack =
    INTERNSHIP_TRACKS.find((t) => t.id === ctaDomainId) || INTERNSHIP_TRACKS[0];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section id="hero" className="dot-grid-bg hero-glow relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div
                className="inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-sm"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" />
                <span className="text-[var(--text)]">Internships open</span>
                <span className="text-[var(--border-strong)]">|</span>
                <span className="text-[var(--text-muted)]">
                  Every application reviewed by a human
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-[58px]">
                Remote internship{' '}
                <span className="gradient-accent-text">with stipend.</span>
                <span className="mt-2 block text-2xl font-bold tracking-[-0.025em] text-[var(--text-secondary)] sm:text-3xl lg:text-[32px]">
                  Up to $100/month for top performers
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                A structured 4-week, project-based internship from anywhere in the world. Ship one
                real milestone every week and get feedback from working engineers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/internships"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#b91c1c] active:scale-[0.98]"
                >
                  Apply now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
                >
                  See how it works
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Hand-picked interns
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Stipend for top performers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-500" />
                  QR-verified credentials
                </span>
              </div>
            </div>

            {/* Right Visual Offer Card */}
            <div className="lg:col-span-5">
              <HeroOfferCard />
            </div>
          </div>

          {/* Program at a glance strip */}
          <div
            className="surface-card mt-16 grid grid-cols-2 divide-y rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
            style={{ borderColor: 'var(--border)' }}
          >
            {[
              { value: '5 min', label: 'To take the screening quiz' },
              { value: '4 weeks', label: 'One reviewed milestone a week' },
              { value: '20 tracks', label: 'From AI & Web to DevOps' },
              { value: '100% remote', label: '2–3 focused hours a week' },
            ].map((stat, idx) => (
              <div
                key={stat.value}
                className={`p-5 sm:p-6 ${idx % 2 === 1 ? 'border-l sm:border-l-0' : ''}`}
                style={{ borderColor: 'var(--border)' }}
              >
                <p className="font-mono text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Reviewer Strip */}
          <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Work reviewed by experienced engineers across product, cloud & AI teams
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[var(--text-secondary)]">
              <span>Full-Stack Reviewers</span>
              <span className="text-[var(--border-strong)]">•</span>
              <span>Applied AI Mentors</span>
              <span className="text-[var(--border-strong)]">•</span>
              <span>Systems & DevOps Engineers</span>
              <span className="text-[var(--border-strong)]">•</span>
              <span>Product & UX Leads</span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              Mentors review weekly work independently in a personal capacity.
            </p>
          </div>
        </div>
      </section>

      {/* 2. TRACK MARQUEE */}
      <div
        className="overflow-hidden border-y py-4"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="marquee-mask">
          <div className="marquee-track flex w-max animate-marquee items-center gap-3">
            {[...INTERNSHIP_TRACKS, ...INTERNSHIP_TRACKS].map((track, idx) => (
              <Link
                key={`${track.id}-${idx}`}
                to={`/internships/${track.slug}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[#dc2626]/40 hover:text-[var(--text)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: CATEGORY_META[track.category].dotColor }}
                />
                {track.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 3. STIPEND CALLOUT */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-15 blur-3xl"
                style={{ background: 'linear-gradient(135deg, #dc2626, #f97316)' }}
                aria-hidden="true"
              />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    Stipend
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Top performers get paid.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                    We do not hand out stipends just for registering. Top performers who ship all
                    4 weekly milestones with standout quality earn up to{' '}
                    <span className="font-semibold text-[var(--text)]">$100/month</span> (or INR
                    equivalent), refunded certificate processing, and priority referrals.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    to="/quiz"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                  >
                    Apply now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-t py-20 sm:py-24"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              How it works
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Five minutes to start. Four weeks to stand out.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Take the 5-min quiz',
                meta: '~5 min · 8 questions',
                desc: 'Pick your track and complete a short foundational screening quiz to confirm readiness.',
              },
              {
                step: '02',
                title: 'Get shortlisted',
                meta: 'Within 48 hrs',
                desc: 'Every submission is reviewed. Selected interns receive a verifiable offer letter ID on day one.',
              },
              {
                step: '03',
                title: 'Build & share weekly',
                meta: 'Weeks 1–4 · 2–3 hrs/wk',
                desc: 'Ship one concrete deliverable each week with a GitHub repo and concise public progress update.',
              },
              {
                step: '04',
                title: 'Get certified & referred',
                meta: 'After 3/4 approved',
                desc: 'Earn a QR-verifiable certificate, LOR, and eligibility for up to $100/mo stipend & referrals.',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 70}>
                <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#dc2626]">{item.step}</span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DOMAINS CATALOG PREVIEW */}
      <section id="domains" className="border-t py-20 sm:py-24" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  20 Internship Tracks
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Pick the internship for the job you want
                </h2>
              </div>
              <Link
                to="/internships/ai"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
              >
                <Sparkles className="h-4 w-4" />
                Compare all 5 AI tracks
              </Link>
            </div>
          </Reveal>

          {/* Filters + Search */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedCategory === 'all'
                    ? 'border-[var(--text)] bg-[var(--text)] text-[var(--bg)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                All <span className="opacity-70">{INTERNSHIP_TRACKS.length}</span>
              </button>
              {(Object.keys(CATEGORY_META) as TrackCategory[]).map((cat) => {
                const count = INTERNSHIP_TRACKS.filter((t) => t.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-[var(--text)] bg-[var(--text)] text-[var(--bg)]'
                        : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: CATEGORY_META[cat].dotColor }}
                    />
                    {CATEGORY_META[cat].label}
                    <span className="opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search, e.g. React, AWS, AI"
                className="w-full rounded-xl border bg-[var(--bg-card)] py-2 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedTracks.map((track) => (
              <TrackCard key={track.id} track={track} compact />
            ))}
          </div>

          {filteredTracks.length === 0 && (
            <div className="surface-card mt-8 rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
              No internships matched &ldquo;{searchQuery}&rdquo;. Try clearing your filter.
            </div>
          )}

          {selectedCategory === 'all' && !searchQuery && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
              >
                {showAll ? 'Show fewer internships' : 'Show all 20 internships'}
              </button>
            </div>
          )}

          {/* Helper Banner */}
          <div
            className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/12 text-orange-600 dark:text-orange-400">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">
                  Not sure which track to pick?
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Start the 5-minute screening quiz and pick or switch your track inside.
                </p>
              </div>
            </div>
            <Link
              to="/quiz"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              Start the quiz
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHAT YOU GET / BENEFITS */}
      <section
        id="benefits"
        className="border-t py-20 sm:py-24"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              What you get
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Things you can actually put on a resume
            </h2>
          </Reveal>

          {/* Featured Certificate Card */}
          <Reveal delay={60}>
            <div className="surface-card mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  QR + ID Verified
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  A certificate recruiters can actually check
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  No static PDF nobody trusts. Every Znexa.in credential carries a unique ID (
                  <code className="font-mono text-xs text-[var(--text)]">ZN-XXXX-XXXX-XXXX</code>)
                  and QR code backed by your approved weekly milestones.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/verify"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
                  >
                    Verify a certificate
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/internships"
                    className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    Explore tracks
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <SampleCertificate />
              </div>
            </div>
          </Reveal>

          {/* 5 Supporting Benefit Cards */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: Share2,
                title: 'Public proof of work',
                desc: 'Weekly shipped repos and updates anyone can inspect.',
              },
              {
                icon: Users,
                title: 'Referrals for top performers',
                desc: 'Standout builders qualify for warm hiring referrals.',
              },
              {
                icon: DollarSign,
                title: 'Stipend up to $100/mo',
                desc: 'Performance-based payout for top-ranked interns.',
              },
              {
                icon: FileCheck2,
                title: 'Offer letter on day one',
                desc: 'Issued with a verifiable ID once shortlisted.',
              },
              {
                icon: Award,
                title: 'Letter of Recommendation',
                desc: 'Earned after consistent milestone execution.',
              },
            ].map((b) => (
              <div key={b.title} className="surface-card rounded-2xl p-5">
                <b.icon className="h-5 w-5 text-[#dc2626]" />
                <h4 className="mt-3 text-sm font-bold text-[var(--text)]">{b.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRUST / LEGITIMACY */}
      <section id="trust" className="border-t py-20 sm:py-24" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Is it legit?
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Don&rsquo;t take our word for it. Check us yourself.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Transparent organization',
                desc: 'Clear program details, refund terms, and business registration fields ready for Znexa.in verification.',
                linkLabel: 'View details',
                to: '/contact#details',
              },
              {
                num: '02',
                title: 'Certificates anyone can verify',
                desc: 'Public lookup portal accepts certificate IDs, offer letter IDs, or QR links—no login required.',
                linkLabel: 'Try /verify',
                to: '/verify',
              },
              {
                num: '03',
                title: 'Interns’ work is public',
                desc: 'Weekly builds live on GitHub and LinkedIn—real repositories, real commits, real demos.',
                linkLabel: 'See wall of work',
                to: '/#wall-of-work',
              },
              {
                num: '04',
                title: 'The full plan, before you apply',
                desc: 'Every single week’s syllabus, deliverables, and review rubric is published openly on each track page.',
                linkLabel: 'Browse 20 syllabi',
                to: '/internships',
              },
              {
                num: '05',
                title: 'Honest about what we promise',
                desc: 'No fake “100% guaranteed job” slogans. Stipends and referrals are earned through shipped output.',
                linkLabel: 'Read terms',
                to: '/terms',
              },
              {
                num: '06',
                title: 'Real people you can reach',
                desc: 'Questions about eligibility, college NOCs, or reviews? Email us directly at hello@znexa.in.',
                linkLabel: 'Contact page',
                to: '/contact',
              },
            ].map((card) => (
              <div key={card.num} className="surface-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-orange-600 dark:text-orange-400">
                    {card.num}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[var(--text)]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.desc}
                  </p>
                </div>
                <Link
                  to={card.to}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text)] hover:text-[#dc2626] transition"
                >
                  {card.linkLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SELECTIVE BY DESIGN */}
      <section
        id="who"
        className="border-t py-20 sm:py-24"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Selective by design
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                We&rsquo;d rather take students who finish than fill seats.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Every quiz submission is read carefully—no instant auto-accept stamps. During the 4
                weeks, milestones below the bar get actionable revision notes rather than rubber
                stamps.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'At least 3 of 4 weekly milestones approved to graduate',
                  'Specific revision notes when a deliverable misses the bar',
                  'Public GitHub commits & demos checked by reviewers',
                  'Top performers evaluated fairly for stipend & referrals',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/quiz"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
              >
                I&rsquo;m in, apply now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-card rounded-2xl p-6 sm:p-7">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  This is not for you if
                </h3>
                <ul className="mt-5 space-y-4">
                  {[
                    'You just want a quick certificate PDF without building anything.',
                    'You plan to submit copied repositories or unverified tutorials.',
                    'You cannot spare 2–3 focused hours per week for four weeks.',
                    'You expect a guaranteed stipend purely for registering.',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WALL OF WORK */}
      <section id="wall-of-work" className="border-t py-20 sm:py-24" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Wall of work
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Real interns. Real, approved work.
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <GitBranch className="h-3.5 w-3.5" />
                Sample showcase entries
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WALL_OF_WORK.map((post) => (
              <div key={post.id} className="surface-card flex h-full flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${post.accentBg}`}
                    >
                      {post.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[var(--text)]">{post.name}</p>
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {post.college} · {post.city}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    Week {post.weekApproved} approved · {post.track}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.highlight}
                  </p>
                </div>

                <a
                  href={post.postUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[#dc2626]"
                >
                  View post on LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <FaqSection />

      {/* 11. FINAL APPLY CTA */}
      <section
        id="apply"
        className="dot-grid-bg hero-glow border-t py-20 sm:py-24"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Ready to build?
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
            Four weeks from now, you could be showing a recruiter real work.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Choose a track to pre-select it in the 5-minute screening quiz.
          </p>

          {/* Radio Track Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {FEATURED_CTA_IDS.map((id) => {
              const track = INTERNSHIP_TRACKS.find((t) => t.id === id);
              if (!track) return null;
              const active = ctaDomainId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCtaDomainId(id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-md shadow-red-600/20'
                      : 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--text)] hover:text-[var(--text)]'
                  }`}
                >
                  {track.shortName}
                </button>
              );
            })}
            <Link
              to="/internships"
              className="rounded-full border px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)] sm:text-sm"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
            >
              All 20 internships →
            </Link>
          </div>

          <div className="mt-8">
            <Link
              to={`/quiz?domain=${selectedCtaTrack.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-red-600/25 transition hover:bg-[#b91c1c] active:scale-[0.98]"
            >
              Start my {selectedCtaTrack.shortName} internship
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs font-medium text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Hand-picked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Stipend
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Verifiable
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Referrals
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-orange-500" /> hello@znexa.in
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
