import { Link } from 'react-router-dom';

type LegalType = 'privacy' | 'terms' | 'refunds';

const LEGAL_CONTENT: Record<
  LegalType,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Znexa.in handles applicant details, submissions, and public verification.',
    sections: [
      {
        heading: '1. Information we collect',
        body: 'When you apply to Znexa.in, we collect your name, email, institution, chosen internship track, quiz responses, and optional public portfolio links (GitHub/LinkedIn).',
      },
      {
        heading: '2. Public verification privacy',
        body: 'Our /verify portal only displays the credential holder’s name, track, institution, issue date, and milestone completion status. Personal email addresses and phone numbers are never shown publicly.',
      },
      {
        heading: '3. Demo storage notice',
        body: 'In this starter build, application records and login sessions are persisted locally inside your browser’s localStorage so you can explore the full flow without external servers.',
      },
      {
        heading: '4. Contact',
        body: 'To request data removal or corrections, contact hello@znexa.in.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Fair participation guidelines for Znexa.in remote project internships.',
    sections: [
      {
        heading: '1. Authentic work only',
        body: 'Every weekly milestone must represent your own original work. Plagiarized or copied submissions may be rejected and disqualified from certificates, stipends, and referrals.',
      },
      {
        heading: '2. Participation & credentials',
        body: 'Applying, completing the screening quiz, and participating in the 4-week project internship are free. Earning a completion certificate requires passing at least 3 of 4 approved weekly milestones.',
      },
      {
        heading: '3. Performance stipends & referrals',
        body: 'Stipends (up to $100/month or equivalent) and hiring referrals are strictly merit-based for top performers and are not guaranteed to every participant.',
      },
      {
        heading: '4. Reviewer capacity',
        body: 'Industry reviewers evaluate milestones independently in a personal capacity to provide constructive engineering feedback.',
      },
    ],
  },
  refunds: {
    title: 'Cancellation & Refunds',
    subtitle: 'Clear policy covering optional certificate processing fees.',
    sections: [
      {
        heading: '1. Free internship participation',
        body: 'There is no upfront charge to apply, take the screening quiz, receive an offer letter, or submit weekly project milestones.',
      },
      {
        heading: '2. Optional certificate processing',
        body: 'If you unlock the optional verified Certificate & Letter of Recommendation processing fee after completing 3 of 4 approved milestones, payment details should be integrated via your chosen gateway (e.g. Razorpay/Stripe) before production launch.',
      },
      {
        heading: '3. Top-performer fee waiver / refund',
        body: 'Interns selected for merit-based stipends receive a full refund of any optional certificate processing fee paid.',
      },
      {
        heading: '4. Support',
        body: 'For billing or cancellation queries, email hello@znexa.in with your Offer or Certificate ID.',
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalType }) {
  const doc = LEGAL_CONTENT[type];
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <nav className="font-mono text-xs text-[var(--text-muted)]">
        <Link to="/" className="hover:text-[var(--text)]">Znexa</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--text)]">{doc.title}</span>
      </nav>

      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
        {doc.title}
      </h1>
      <p className="mt-2 text-base text-[var(--text-secondary)]">{doc.subtitle}</p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
        Last updated: December 20, 2026
      </p>

      <div className="mt-10 space-y-6">
        {doc.sections.map((s) => (
          <div key={s.heading} className="surface-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[var(--text)]">{s.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
