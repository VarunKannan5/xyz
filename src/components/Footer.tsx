import { Link, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { SITE } from '../data/site';

interface FooterProps {
  onNavigate: (to: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const isServicesPage = pathname === '/services';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-line)] bg-[var(--bg-page)] py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              {SITE.name} {SITE.wordmarkSuffix} · Est. {SITE.founded}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-block rounded-[2px] font-editorial text-[clamp(2.2rem,5vw,3.6rem)] italic leading-none text-[var(--ink-primary)] transition-all hover:bg-[#39FF14] hover:px-2 hover:text-[#050505]"
            >
              {SITE.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13.5px] text-[var(--ink-muted)]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              Home
            </a>
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              Work
            </a>
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#services');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              Services
            </a>
            <a
              href="/team"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/team');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              Team
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              About
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#contact');
              }}
              className="transition-colors hover:text-[var(--accent-text)]"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border-line)] pt-6 text-[12.5px] text-[var(--ink-subtle)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <span>
              © {year} {SITE.name} {SITE.wordmarkSuffix}. All rights reserved.
            </span>
            <div className="flex items-center gap-4">
              {SITE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--accent-text)]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
