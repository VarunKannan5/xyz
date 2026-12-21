import { Link, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { SITE } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const isServicesPage = pathname === '/services';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`relative z-10 border-t border-[var(--border-line)] py-14 transition-colors duration-300 sm:py-16 ${
        isServicesPage ? 'bg-[var(--bg-overlay)] backdrop-blur-md' : 'bg-[var(--bg-page)]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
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
            <Link to="/" className="transition-colors hover:text-[var(--accent-text)]">
              Home
            </Link>
            <Link to="/#work" className="transition-colors hover:text-[var(--accent-text)]">
              Work
            </Link>
            <Link
              to="/services"
              className={`transition-colors ${
                isServicesPage ? 'text-[var(--accent-text)]' : 'hover:text-[var(--accent-text)]'
              }`}
            >
              Services
            </Link>
            <Link to="/#about" className="transition-colors hover:text-[var(--accent-text)]">
              About
            </Link>
            <Link to="/start-project" className="transition-colors hover:text-[var(--accent-text)]">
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
            onClick={scrollToTop}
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
