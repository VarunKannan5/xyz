import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, DISCIPLINES, SITE, type CaseStudy, type Discipline } from '../data/site';

interface WorkSectionProps {
  onSelectProject: (study: CaseStudy) => void;
  onNavigate: (to: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function WorkSection({ onSelectProject, onNavigate }: WorkSectionProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<Discipline>('All');

  const filtered = useMemo(() => {
    if (activeDiscipline === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeDiscipline);
  }, [activeDiscipline]);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              01 — {SITE.work.label}
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
              {SITE.work.title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--ink-muted)]">
              {SITE.work.subtitle}
            </p>
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--neon-green)]"
            >
              <span>Explore full archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Discipline Filters */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {DISCIPLINES.map((discipline) => {
              const active = activeDiscipline === discipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDiscipline(discipline)}
                  className={`relative rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                      : 'border border-[var(--border-line)] bg-[var(--bg-card-soft)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {discipline}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Studies Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((study, idx) => (
              <motion.article
                key={study.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                className={`group flex flex-col ${
                  activeDiscipline === 'All' && idx % 2 === 1 ? 'md:mt-14' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(study)}
                  className="flex h-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-green)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-page)]"
                >
                  {/* Visual Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)] transition-colors duration-300 group-hover:border-[var(--dark-green)]">
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <span
                      className="absolute top-4 left-4 rounded-full border border-[var(--border-line)] px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-wider text-[var(--ink-primary)] backdrop-blur-sm"
                      style={{ backgroundColor: 'var(--bg-overlay)' }}
                    >
                      {study.index} / {study.year}
                    </span>
                    <span className="absolute right-4 bottom-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-[var(--border-line)] pb-4">
                    <div className="min-w-0">
                      <h3 className="text-[21px] font-medium tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                        {study.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[var(--ink-subtle)]">
                        {study.client} · {study.category}
                      </p>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: 'var(--accent-chip-bg)',
                        borderColor: 'var(--accent-chip-border)',
                        color: 'var(--accent-chip-text)',
                      }}
                    >
                      {study.impactMetric}
                    </span>
                  </div>

                  <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[var(--ink-muted)]">
                    {study.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                    {study.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
