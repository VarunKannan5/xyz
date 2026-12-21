import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:px-12 lg:pt-28 lg:pb-32"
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

      {/* Main Editorial Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
        className="max-w-4xl text-[clamp(2.6rem,6.4vw,5.4rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]"
      >
        {SITE.hero.headlineStart}{' '}
        <span className="hero-highlight font-editorial text-[1.06em] font-normal italic tracking-[-0.01em]">
          {SITE.hero.headlineItalic}
        </span>{' '}
        {SITE.hero.headlineEnd}
      </motion.h1>

      {/* Subcopy + Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
        className="mt-10 flex flex-col justify-between gap-8 lg:mt-14 lg:flex-row lg:items-end"
      >
        <p className="max-w-xl text-[16.5px] leading-[1.68] text-[var(--ink-muted)] sm:text-[17.5px]">
          {SITE.hero.description}
        </p>

        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to="/start-project"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium"
          >
            <span>{SITE.hero.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-6 py-3 text-[13.5px] font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--neon-green)] hover:bg-[var(--bg-card)] hover:text-[var(--accent-text)]"
          >
            <span>{SITE.hero.secondaryCta}</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      {/* Quiet Editorial Metadata Strip */}
      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
        className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-line)] pt-8 sm:mt-20 sm:grid-cols-4"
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
