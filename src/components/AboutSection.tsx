import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE } from '../data/site';

interface AboutSectionProps {
  onNavigate: (to: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Studio Story + Photo */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              03 — {SITE.about.label}
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.8vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
              {SITE.about.title}
            </h2>

            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.72] text-[var(--ink-muted)]">
              {SITE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--neon-green)]"
            >
              <span>Read our full story</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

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
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
              Studio space · {SITE.location}
            </p>
          </motion.div>
        </div>

        {/* Operating Principles */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--border-line)] pt-12 md:grid-cols-3 md:gap-12">
          {SITE.about.principles.map((principle, idx) => (
            <div key={principle.title} className="space-y-2">
              <span className="font-mono text-[11px] text-[var(--accent-text)]">0{idx + 1}</span>
              <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                {principle.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
                {principle.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Team Grid */}
        <div className="mt-20 border-t border-[var(--border-line)] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                Leadership &amp; Craft
              </p>
              <h3 className="mt-2 text-[24px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                The people building your product.
              </h3>
            </div>
            <a
              href="/team"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/team');
              }}
              className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--neon-green)]"
            >
              <span>Meet the full team</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.about.team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-sm border border-[var(--border-line)] bg-[var(--bg-card-soft)] p-6 transition-colors duration-200 hover:border-[var(--dark-green)] hover:bg-[var(--bg-card)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full border font-editorial text-[18px] italic"
                      style={{
                        backgroundColor: 'var(--accent-chip-bg)',
                        borderColor: 'var(--accent-chip-border)',
                        color: 'var(--accent-chip-text)',
                      }}
                    >
                      {member.initials}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                      {member.location}
                    </span>
                  </div>
                  <h4 className="mt-5 text-[16.5px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[var(--accent-text)]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
