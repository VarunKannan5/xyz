import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, SITE, type CaseStudy } from '../data/site';

const EASE = [0.22, 1, 0.36, 1] as const;

interface HeroProps {
  onNavigate: (to: string) => void;
  onSelectProject: (study: CaseStudy) => void;
}

export function Hero({ onNavigate, onSelectProject }: HeroProps) {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1440px] px-6 pt-12 pb-18 sm:px-10 sm:pt-16 sm:pb-24 lg:px-14 lg:pt-20 lg:pb-28"
    >
      {/* Top Status Line */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mb-10 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-card-soft)] px-3.5 py-1.5 text-[12px] text-[var(--ink-muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--neon-green)] opacity-75" />
            <span
              className="neon-dot-glow relative inline-flex h-2 w-2 rounded-full bg-[var(--neon-green)]"
              style={{ boxShadow: '0 0 0 1px var(--dot-ring)' }}
            />
          </span>
          <span>{SITE.availability}</span>
        </div>

        <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
          {SITE.location}
        </p>
      </motion.div>

      {/* Main Split Editorial Hero */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Left Column: Headline, Description, CTAs */}
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
            className="text-[clamp(2.6rem,5.4vw,5.2rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]"
          >
            {SITE.hero.headlineStart}{' '}
            <span className="hero-highlight font-editorial text-[1.06em] font-normal italic tracking-[-0.01em]">
              {SITE.hero.headlineItalic}
            </span>{' '}
            {SITE.hero.headlineEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mt-8 max-w-2xl text-[16.5px] leading-[1.68] text-[var(--ink-muted)] sm:text-[18px]"
          >
            {SITE.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#contact');
              }}
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium"
            >
              <span>{SITE.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-6 py-3 text-[13.5px] font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--neon-green)] hover:bg-[var(--bg-card)] hover:text-[var(--accent-text)]"
            >
              <span>{SITE.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive 2x2 Discipline Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                type="button"
                onClick={() => onSelectProject(study)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)] text-left transition-all duration-300 hover:border-[var(--neon-green)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-green)]"
                aria-label={`View ${study.title} (${study.category})`}
              >
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent transition-opacity duration-300 group-hover:from-black/95" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-3.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#39FF14]">
                      {study.index} · {study.category}
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-medium leading-tight text-white sm:text-[13.5px]">
                      {study.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39FF14]" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
            <span>Capabilities Showcase</span>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="text-[var(--accent-text)] transition-opacity hover:opacity-80"
            >
              Full archive →
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quiet Editorial Metadata Strip */}
      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
        className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-line)] pt-8 sm:mt-18 sm:grid-cols-4"
      >
        {SITE.hero.stats.map((stat) => (
          <div key={stat.label} className="space-y-1.5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              {stat.label}
            </dt>
            <dd className="tabular-nums text-[18px] font-medium tracking-[-0.01em] text-[var(--ink-primary)] sm:text-[20px]">
              {stat.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
