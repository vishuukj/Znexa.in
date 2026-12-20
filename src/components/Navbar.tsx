import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isQuiz = location.pathname === '/quiz';
  const isDashboard = location.pathname === '/dashboard';

  if (isQuiz) {
    return (
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border)' }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="Znexa home">
              <Logo size={30} />
            </Link>
            <span className="h-5 w-px bg-[var(--border-strong)]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Screening quiz
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to="/internships"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" />
              Exit
            </Link>
          </div>
        </div>
      </header>
    );
  }

  const navLinks = [
    { label: 'How it works', to: '/#how-it-works' },
    { label: 'Internships', to: '/internships' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'Verify', to: '/verify' },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <Logo size={32} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const active =
              item.to === location.pathname ||
              (item.to === '/internships' && location.pathname.startsWith('/internships'));
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`text-sm font-medium transition ${
                  active
                    ? 'text-[var(--text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {isDashboard ? (
            <Link
              to="/contact"
              className="hidden text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text)] sm:inline-block"
            >
              Contact
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="hidden text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text)] sm:inline-block"
            >
              Log in
            </Link>
          )}

          <Link
            to={isDashboard ? '/quiz' : '/internships'}
            className="inline-flex items-center justify-center rounded-lg bg-[#dc2626] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b91c1c] active:scale-[0.98]"
          >
            Apply now
          </Link>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] md:hidden text-[var(--text)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="my-1 h-px bg-[var(--border)]" />
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
            >
              Student Dashboard
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
