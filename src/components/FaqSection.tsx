import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

const CATEGORIES: Array<'All' | 'Program' | 'Certificates' | 'Placement'> = [
  'All',
  'Program',
  'Certificates',
  'Placement',
];

export function FaqSection() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | 'Program' | 'Certificates' | 'Placement'>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const qMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [search, category]);

  return (
    <section id="faq" className="border-t py-20 sm:py-24" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Before you apply
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Questions, answered
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Everything about selection, weekly milestones, certificates, and performance stipends.
            </p>

            <div className="relative mt-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search, e.g. certificate, stipend"
                className="w-full rounded-xl border bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#dc2626] focus:outline-none focus:ring-2 focus:ring-red-500/15"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>

            <div className="surface-card mt-6 rounded-2xl p-5">
              <p className="text-sm font-semibold text-[var(--text)]">Still unsure?</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Ask us directly about track choice, college NOC letters, or weekly schedules.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626] hover:underline"
              >
                Contact Znexa.in
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? FAQ_ITEMS.length
                    : FAQ_ITEMS.filter((i) => i.category === cat).length;
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-[var(--text)] bg-[var(--text)] text-[var(--bg)]'
                        : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {cat} <span className="ml-1 opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-3">
              {filtered.length === 0 ? (
                <div className="surface-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
                  No matching questions found. Try a different keyword.
                </div>
              ) : (
                filtered.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="surface-card overflow-hidden rounded-2xl transition"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-semibold text-[var(--text)] sm:text-[15px]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#dc2626]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t px-5 pb-5 pt-3 text-sm leading-relaxed text-[var(--text-secondary)]" style={{ borderColor: 'var(--border)' }}>
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
