import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE } from '../data/site';
import type { Theme } from '../hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/#work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/start-project' },
];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isServicesPage = pathname === '/services';
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  const isLinkActive = (to: string) => {
    if (to === '/services') return pathname === '/services';
    if (to === '/start-project') return pathname === '/start-project';
    if (to === '/') return pathname === '/' && !hash;
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
    return false;
  };

  return (
    <header
      className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: scrolled
          ? 'var(--bg-header-scroll)'
          : isServicesPage
            ? 'var(--bg-overlay)'
            : 'var(--bg-page)',
        borderColor: scrolled || isServicesPage ? 'var(--border-line)' : 'transparent',
      }}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--ink-primary)]"
          aria-label={`${SITE.name} home`}
        >
          <span
            className="neon-dot-glow inline-block h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: isDark ? 'var(--neon-green)' : 'var(--ink-primary)' }}
          />
          <span>{SITE.name}</span>
          <span className="hidden font-normal text-[var(--ink-subtle)] sm:inline">
            {SITE.wordmarkSuffix}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 text-[13.5px] font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[var(--accent-text)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--accent-text)]'
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-text)',
                      boxShadow: isDark ? '0 0 8px rgba(57, 255, 20, 0.7)' : 'none',
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-line)] bg-[var(--bg-card-soft)] px-3.5 text-[12px] font-medium text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--glow-green)]" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--neon-green)]">
                  Light
                </span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span className="font-mono text-[11px] uppercase tracking-wider">Dark</span>
              </>
            )}
          </button>

          <Link
            to="/start-project"
            className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--bg-card-soft)] text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[var(--neon-green)]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-soft)]"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-18 bottom-0 z-50 border-t border-[var(--border-line)] bg-[var(--bg-page)] px-6 py-10 md:hidden"
          >
            <nav className="flex flex-col divide-y divide-[var(--border-line)]" aria-label="Mobile">
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-5 text-2xl font-medium tracking-tight text-[var(--ink-primary)]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[var(--accent-text)]">0{idx + 1}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-10 space-y-4">
              <Link
                to="/start-project"
                onClick={() => setMenuOpen(false)}
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-mono text-xs text-[var(--ink-subtle)]">
                {SITE.availability} · {SITE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
