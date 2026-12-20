import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, Copy, Mail, Send } from 'lucide-react';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('hello@znexa.in');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="eyebrow">
        <span className="eyebrow-dot" />
        Contact Znexa.in
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
        Real people, quick answers
      </h1>
      <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
        Reach out for questions about internship tracks, weekly milestone reviews, college NOC /
        HOD confirmation letters, or certificate verification.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="surface-card rounded-2xl p-6">
            <Mail className="h-5 w-5 text-[#dc2626]" />
            <h2 className="mt-3 text-base font-bold text-[var(--text)]">Email support</h2>
            <p className="mt-1 font-mono text-sm text-[var(--text-secondary)]">hello@znexa.in</p>
            <div className="mt-4 flex gap-2">
              <a
                href="mailto:hello@znexa.in"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#dc2626] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b91c1c]"
              >
                Send email
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:bg-[var(--bg-muted)]"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div id="details" className="surface-card rounded-2xl p-6">
            <Building2 className="h-5 w-5 text-orange-500" />
            <h2 className="mt-3 text-base font-bold text-[var(--text)]">Organization details</h2>
            <dl className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
              <div>
                <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">Platform</dt>
                <dd className="mt-0.5 font-semibold text-[var(--text)]">Znexa.in</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">Registration</dt>
                <dd className="mt-0.5">Replace with your verified MSME / Company Registration ID before launch.</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-[var(--text-muted)]">Location</dt>
                <dd className="mt-0.5">India · Remote Worldwide</dd>
              </div>
            </dl>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-sm font-bold text-[var(--text)]">Quick links</h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/verify" className="inline-flex items-center gap-1 hover:text-[#dc2626]">
                  Verify a credential <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/apply?view=status" className="inline-flex items-center gap-1 hover:text-[#dc2626]">
                  Check application status <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/internships" className="inline-flex items-center gap-1 hover:text-[#dc2626]">
                  Browse all 20 tracks <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--text)]">Send us a message</h2>
            {sent ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 text-sm text-[var(--text-secondary)]">
                <p className="font-bold text-emerald-700 dark:text-emerald-400">
                  Message recorded (Demo)
                </p>
                <p className="mt-1">
                  Thanks, {name || 'there'}! Connect this form to your email API or Netlify Forms
                  in production.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-4 text-xs font-semibold text-[#dc2626] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@college.edu"
                      className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                      style={{ borderColor: 'var(--border)' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text)]">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[#dc2626] focus:outline-none"
                    style={{ borderColor: 'var(--border)' }}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c1c]"
                >
                  <Send className="h-4 w-4" />
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
