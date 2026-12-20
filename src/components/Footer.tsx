import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { INTERNSHIP_TRACKS } from '../data/tracks';
import { POPULAR_GUIDES } from '../data/content';

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Top 4-column navigation */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/">
              <Logo size={30} showDomain />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              Remote 4-week project internships reviewed by working engineers. Build real shipped
              work, earn verifiable credentials, and stand out to recruiters worldwide.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              hello@znexa.in
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
              Program
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/#how-it-works" className="hover:text-[var(--text)] transition">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="/internships" className="hover:text-[var(--text)] transition">
                  Internships
                </Link>
              </li>
              <li>
                <Link to="/internships/ai" className="hover:text-[var(--text)] transition">
                  Compare AI tracks
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-[var(--text)] transition">
                  Apply now
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-[var(--text)] transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
              Students
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/dashboard" className="hover:text-[var(--text)] transition">
                  Student dashboard
                </Link>
              </li>
              <li>
                <Link to="/apply?view=status" className="hover:text-[var(--text)] transition">
                  Check application status
                </Link>
              </li>
              <li>
                <Link to="/verify" className="hover:text-[var(--text)] transition">
                  Verify a certificate
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--text)] transition">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/privacy" className="hover:text-[var(--text)] transition">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[var(--text)] transition">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link to="/refunds" className="hover:text-[var(--text)] transition">
                  Cancellation & refunds
                </Link>
              </li>
              <li>
                <Link to="/contact#details" className="hover:text-[var(--text)] transition">
                  Organization details
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Directory SEO links */}
        <div
          className="mt-14 border-t pt-10"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Popular internships
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            {INTERNSHIP_TRACKS.map((track) => (
              <Link
                key={track.id}
                to={`/internships/${track.slug}`}
                className="transition hover:text-[var(--text)]"
              >
                {track.name}
              </Link>
            ))}
            <Link
              to="/internships/ai"
              className="font-medium text-orange-600 transition hover:text-orange-700 dark:text-orange-400"
            >
              AI Internships Guide →
            </Link>
          </div>

          <p className="mt-7 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Career guides
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            {POPULAR_GUIDES.map((g) => (
              <Link
                key={g.slug}
                to={`/internships/${g.trackSlug}`}
                className="transition hover:text-[var(--text)]"
              >
                {g.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border)' }}
        >
          <p>© 2026 Znexa.in · Demo & production-ready frontend template</p>
          <p>Remote internships for students & builders worldwide</p>
        </div>
      </div>
    </footer>
  );
}
