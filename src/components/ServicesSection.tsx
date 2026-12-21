import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SITE } from '../data/site';

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-soft-tint)' }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              02 — {SITE.services.label}
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
              {SITE.services.title}
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[15.5px] leading-[1.65] text-[var(--ink-muted)]">
              {SITE.services.subtitle}
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-soft)] px-4 py-2 text-[12.5px] font-medium text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
            >
              <span>Explore dedicated Services Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Hairline Service Rows */}
        <div className="mt-14 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
          {SITE.services.items.map((service) => {
            const isOpen = openIndex === service.index;
            return (
              <div key={service.index} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? '' : service.index)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-12 items-center gap-4 py-6 text-left focus:outline-none"
                >
                  <span className="col-span-2 font-mono text-[12px] text-[var(--accent-text)] sm:col-span-1">
                    {service.index}
                  </span>
                  <div className="col-span-8 sm:col-span-5">
                    <h3 className="text-[21px] font-medium tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-[24px]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="hidden text-[14.5px] text-[var(--ink-muted)] sm:col-span-4 sm:block">
                    {service.tagline}
                  </p>
                  <span className="col-span-2 flex justify-end text-[var(--ink-primary)]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] transition-colors group-hover:border-[var(--neon-green)] group-hover:bg-[var(--bg-card)] group-hover:text-[var(--accent-text)]">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-12">
                        <div className="sm:col-start-2 sm:col-span-5">
                          <p className="text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                            {service.description}
                          </p>
                          <p
                            className="mt-5 inline-block rounded-full border px-3 py-1 font-mono text-[11.5px] uppercase tracking-[0.12em]"
                            style={{
                              backgroundColor: 'var(--accent-chip-bg)',
                              borderColor: 'var(--accent-chip-border)',
                              color: 'var(--accent-chip-text)',
                            }}
                          >
                            Typical engagement: {service.timeline}
                          </p>
                        </div>
                        <div className="sm:col-span-5 sm:col-start-8">
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                            Deliverables
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[14px] text-[var(--ink-body)]"
                              >
                                <span
                                  className="neon-dot-glow mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--neon-green)]"
                                  style={{ boxShadow: '0 0 0 1px var(--dot-ring)' }}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Process Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {SITE.services.process.map((phase) => (
            <div key={phase.step} className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                {phase.step}
              </p>
              <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                {phase.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">{phase.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
