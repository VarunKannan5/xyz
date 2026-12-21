import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import {
  CASE_STUDIES,
  DISCIPLINES,
  SITE,
  type CaseStudy,
  type Discipline,
} from '../data/site';

interface WorkPageProps {
  onSelectProject: (study: CaseStudy) => void;
  onNavigate: (to: string) => void;
}

type ViewMode = 'grid' | 'index';

const EASE = [0.22, 1, 0.36, 1] as const;

export function WorkPage({ onSelectProject, onNavigate }: WorkPageProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<Discipline>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map = new Map<Discipline, number>();
    map.set('All', CASE_STUDIES.length);
    for (const d of DISCIPLINES) {
      if (d !== 'All') {
        map.set(d, CASE_STUDIES.filter((s) => s.category === d).length);
      }
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CASE_STUDIES.filter((study) => {
      const matchesDiscipline =
        activeDiscipline === 'All' || study.category === activeDiscipline;
      if (!matchesDiscipline) return false;
      if (!q) return true;
      const haystack = [
        study.title,
        study.client,
        study.category,
        study.summary,
        study.role,
        study.year,
        ...study.tags,
        ...study.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeDiscipline, query]);

  const resetFilters = () => {
    setActiveDiscipline('All');
    setQuery('');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-14 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-16 lg:px-12">
        <motion.button
          type="button"
          onClick={() => onNavigate('/')}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] transition-colors hover:text-[var(--accent-text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to home</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
              Work Archive · 2026
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.8vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]">
              Selected work and{' '}
              <span className="hero-highlight font-editorial text-[1.06em] font-normal italic tracking-[-0.01em]">
                shipped
              </span>{' '}
              systems.
            </h1>
          </div>

          <p className="text-[15.5px] leading-[1.7] text-[var(--ink-muted)] lg:col-span-4">
              A deeper look at the web platforms, AR experiences, games, and mobile apps we have
              engineered with ambitious teams.
          </p>
        </motion.div>

        {/* Quiet Archive Stats */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-line)] pt-7 sm:grid-cols-4"
        >
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Featured Studies
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              0{CASE_STUDIES.length}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Disciplines
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              {DISCIPLINES.length - 1}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Focus Areas
            </dt>
            <dd className="mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              Web, AR, Games, Apps
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Total Shipped
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              48+
            </dd>
          </div>
        </motion.dl>
      </section>

      {/* Filter, Search & View Mode Toolbar */}
      <section className="border-y border-[var(--border-line)] bg-[var(--bg-soft-tint)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          {/* Discipline Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter archive by discipline"
          >
            {DISCIPLINES.map((discipline) => {
              const active = activeDiscipline === discipline;
              const count = counts.get(discipline) ?? 0;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDiscipline(discipline)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                      : 'border border-[var(--border-line)] bg-[var(--bg-card-soft)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{discipline}</span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      active ? 'opacity-75' : 'text-[var(--ink-subtle)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-subtle)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, client, stack…"
                aria-label="Search case studies"
                className="h-9 w-full rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] pr-8 pl-9 text-[12.5px] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--neon-green)] focus:outline-none sm:w-56"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex rounded-full border border-[var(--border-line)] bg-[var(--bg-card)] p-0.5"
              role="group"
              aria-label="View layout"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Container */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-14 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mb-8 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
            Showing {filtered.length} of {CASE_STUDIES.length} case studies
          </p>
          {(activeDiscipline !== 'All' || query) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-text)] underline underline-offset-4 hover:opacity-80"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--bg-card-soft)] px-6 py-16 text-center">
            <p className="text-[17px] font-medium text-[var(--ink-primary)]">
              No projects match “{query || activeDiscipline}”.
            </p>
            <p className="mt-2 text-[14px] text-[var(--ink-muted)]">
              Try a different keyword (like React, Fintech, or AI) or reset the filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary mt-6 inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-medium"
            >
              Show all projects
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((study, idx) => (
                <motion.article
                  key={study.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(study)}
                    className="flex h-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-green)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-page)]"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)] transition-colors duration-300 group-hover:border-[var(--dark-green)]">
                      <img
                        src={study.image}
                        alt={study.imageAlt}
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

                    {/* Header Row */}
                    <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-[var(--border-line)] pb-4">
                      <div className="min-w-0">
                        <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                          {study.title}
                        </h2>
                        <p className="mt-0.5 text-[13px] text-[var(--ink-subtle)]">
                          {study.client} · {study.category} · {study.duration}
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

                    <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
                      {study.summary}
                    </p>

                    {/* Stack & Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-line)] bg-[var(--bg-card-soft)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--ink-subtle)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Index / List View */
          <div className="divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
            <div className="hidden grid-cols-12 gap-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)] md:grid">
              <span className="col-span-1">No.</span>
              <span className="col-span-4 lg:col-span-5">Project</span>
              <span className="col-span-2">Client</span>
              <span className="col-span-2 lg:col-span-1">Type</span>
              <span className="col-span-2">Impact</span>
              <span className="col-span-1 text-right">Year</span>
            </div>

            {filtered.map((study) => (
              <button
                key={study.id}
                type="button"
                onClick={() => onSelectProject(study)}
                className="group grid w-full grid-cols-12 items-center gap-4 py-6 text-left transition-colors hover:bg-[var(--bg-soft-tint)] sm:px-2"
              >
                <span className="col-span-2 font-mono text-[12px] text-[var(--accent-text)] md:col-span-1">
                  {study.index}
                </span>

                <div className="col-span-8 flex items-center gap-4 md:col-span-4 lg:col-span-5">
                  <div className="hidden h-12 w-18 shrink-0 overflow-hidden rounded-[2px] border border-[var(--border-line)] bg-[var(--bg-soft)] sm:block">
                    <img
                      src={study.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[17px] font-medium leading-snug tracking-[-0.015em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                      {study.title}
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-[var(--ink-subtle)] md:hidden">
                      {study.client} · {study.category}
                    </p>
                  </div>
                </div>

                <span className="hidden text-[13.5px] leading-snug text-[var(--ink-muted)] md:col-span-2 md:block">
                  {study.client}
                </span>

                <span className="hidden text-[13px] leading-snug text-[var(--ink-muted)] md:col-span-2 md:block lg:col-span-1">
                  {study.category}
                </span>

                <span className="hidden font-mono text-[11px] leading-snug text-[var(--accent-text)] md:col-span-2 md:block">
                  {study.impactMetric}
                </span>

                <div className="col-span-2 flex items-center justify-end gap-2 md:col-span-1">
                  <span className="font-mono text-[12px] text-[var(--ink-subtle)]">
                    {study.year}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Closing CTA Band */}
      <section className="border-t border-[var(--border-line)] bg-[var(--bg-soft-tint)] py-16 sm:py-22">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
              {SITE.availability}
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)]">
              Have a product worth building properly?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/#contact')}
            className="btn-primary inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
