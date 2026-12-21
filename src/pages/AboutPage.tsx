import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/site';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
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
              About {SITE.name} · Est. {SITE.founded}
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.8vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]">
              Software meant to{' '}
              <span className="hero-highlight font-editorial text-[1.06em] font-normal italic tracking-[-0.01em]">
                outlast
              </span>{' '}
              the hype.
            </h1>
          </div>

          <p className="text-[15.5px] leading-[1.7] text-[var(--ink-muted)] lg:col-span-4">
            We are an independent studio built around a simple belief: small, senior teams ship
            calmer, faster, and more resilient digital products.
          </p>
        </motion.div>

        {/* Quiet Studio Stats */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-line)] pt-7 sm:grid-cols-4"
        >
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Founded
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              {SITE.founded}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Shipped Products
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              48+
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Client Retention
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              86%
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Concurrent Clients
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              Max 3
            </dd>
          </div>
        </motion.dl>
      </section>

      {/* Studio Story + Photo */}
      <section className="border-t border-[var(--border-line)] bg-[var(--bg-soft-tint)] py-18 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-7"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)]">
                <img
                  src={SITE.about.image}
                  alt={SITE.about.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                {SITE.name} Studio · {SITE.location}
              </p>
            </motion.div>

            <div className="space-y-6 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                Our Story
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
                Built as the antidote to bloated agencies.
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.72] text-[var(--ink-muted)]">
                {SITE.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  Today we operate out of Chennai, India—embedding directly inside our clients’
                  repositories, Slack channels, and product rituals from day one.
                </p>
              </div>
            </div>
          </div>

          {/* Operating Principles */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--border-line)] pt-12 md:grid-cols-3 md:gap-12">
            {SITE.about.principles.map((principle, idx) => (
              <div key={principle.title} className="space-y-2.5">
                <span className="font-mono text-[11.5px] text-[var(--accent-text)]">
                  0{idx + 1}
                </span>
                <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                  {principle.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[var(--ink-muted)]">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Timeline / Milestones */}
      <section className="border-t border-[var(--border-line)] py-18 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
              Timeline
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
              Our first chapter in Chennai.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
            {SITE.about.milestones.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="font-mono text-[13px] font-medium text-[var(--accent-text)] md:col-span-2">
                  {item.year}
                </span>
                <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[var(--ink-primary)] md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)] md:col-span-6">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-t border-[var(--border-line)] bg-[var(--bg-soft-tint)] py-18 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                How We Partner
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.7rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
                Flexible engagements built around outcomes.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/#services')}
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--neon-green)]"
            >
              <span>Explore services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE.about.engagementModels.map((model) => (
              <div
                key={model.index}
                className="flex flex-col justify-between rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-7 transition-colors duration-200 hover:border-[var(--dark-green)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] text-[var(--accent-text)]">
                      {model.index}
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider"
                      style={{
                        backgroundColor: 'var(--accent-chip-bg)',
                        borderColor: 'var(--accent-chip-border)',
                        color: 'var(--accent-chip-text)',
                      }}
                    >
                      {model.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[21px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[var(--ink-muted)]">
                    {model.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[var(--border-line)] pt-4 text-[12.5px] text-[var(--ink-subtle)]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-primary)]">
                    Best for:
                  </span>{' '}
                  {model.bestFor}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Cross-Links Band */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                {SITE.availability}
              </p>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                Want to see how we work in practice?
              </h3>
              <p className="mt-1 text-[14.5px] text-[var(--ink-muted)]">
                Browse recent case studies, meet the people behind the work, or start a conversation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
              >
                <span>View work</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/team')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
              >
                <span>Meet the team</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/#contact')}
                className="btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
