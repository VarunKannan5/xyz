import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/site';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onNavigate: (study: CaseStudy) => void;
  onNavigateRoute: (to: string) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onNavigate,
  onNavigateRoute,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;

    const currentIndex = CASE_STUDIES.findIndex((item) => item.id === study.id);
    const prevStudy = CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
    const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate(prevStudy);
      if (event.key === 'ArrowRight') onNavigate(nextStudy);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose, onNavigate]);

  const currentIndex = study ? CASE_STUDIES.findIndex((item) => item.id === study.id) : -1;
  const prevStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : null;
  const nextStudy =
    currentIndex >= 0 ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length] : null;

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: 'var(--bg-backdrop)' }}
          />

          {/* Slide-over Editorial Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[var(--border-line)] bg-[var(--bg-page)] shadow-2xl"
          >
            {/* Top Bar */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-line)] px-6 py-4 backdrop-blur-md sm:px-10"
              style={{ backgroundColor: 'var(--bg-header-scroll)' }}
            >
              <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                Case Study {study.index} — {study.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)] hover:text-[#050505]"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 px-6 py-10 sm:px-10 sm:py-12">
              <p
                className="inline-block rounded-full border px-3 py-1 font-mono text-[11.5px] uppercase tracking-[0.12em]"
                style={{
                  backgroundColor: 'var(--accent-chip-bg)',
                  borderColor: 'var(--accent-chip-border)',
                  color: 'var(--accent-chip-text)',
                }}
              >
                {study.category}
              </p>
              <h2
                id="case-study-title"
                className="mt-3 text-[clamp(2rem,4.5vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                {study.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[var(--ink-muted)]">
                {study.summary}
              </p>

              {/* Hero Image */}
              <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)]">
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Meta Grid */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[var(--border-line)] py-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Client
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium text-[var(--ink-primary)]">
                    {study.client}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Duration
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium text-[var(--ink-primary)]">
                    {study.duration}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Role
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium text-[var(--ink-primary)]">
                    {study.role}
                  </dd>
                </div>
              </dl>

              {/* Outcomes */}
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {study.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-5"
                  >
                    <p className="tabular-nums text-[28px] font-medium tracking-[-0.03em] text-[var(--accent-text)]">
                      {outcome.value}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Narrative */}
              <div className="mt-12 space-y-9">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Overview
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[var(--ink-body)]">
                    {study.overview}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    The Challenge
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[var(--ink-body)]">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Our Approach
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[var(--ink-body)]">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Stack */}
              <div className="mt-10 border-t border-[var(--border-line)] pt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  Technology &amp; Craft
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11.5px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Inquiry CTA */}
              <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[15px] font-medium text-[var(--ink-primary)]">
                    Building something in a similar space?
                  </p>
                  <p className="mt-0.5 text-[13.5px] text-[var(--ink-muted)]">
                    We can share deeper architecture notes on a quick call.
                  </p>
                </div>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigateRoute('/#contact');
                  }}
                  className="btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium"
                >
                  <span>Discuss your project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-[var(--border-line)] bg-[var(--bg-page)] px-6 py-4 sm:px-10">
              {prevStudy ? (
                <button
                  type="button"
                  onClick={() => onNavigate(prevStudy)}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">{prevStudy.title}</span>
                  <span className="sm:hidden">Previous</span>
                </button>
              ) : (
                <span />
              )}

              {nextStudy ? (
                <button
                  type="button"
                  onClick={() => onNavigate(nextStudy)}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <span className="hidden sm:inline">{nextStudy.title}</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <span />
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
