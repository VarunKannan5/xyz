import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Clock, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { SITE, type TeamDepartment } from '../data/site';

interface TeamPageProps {
  onNavigate: (to: string) => void;
}

const DEPARTMENTS: TeamDepartment[] = ['All', 'Design', 'Engineering', 'AI'];
const EASE = [0.22, 1, 0.36, 1] as const;

export function TeamPage({ onNavigate }: TeamPageProps) {
  const [activeDepartment, setActiveDepartment] = useState<TeamDepartment>('All');

  const counts = useMemo(() => {
    const map = new Map<TeamDepartment, number>();
    map.set('All', SITE.about.team.length);
    for (const dept of DEPARTMENTS) {
      if (dept !== 'All') {
        map.set(dept, SITE.about.team.filter((m) => m.department === dept).length);
      }
    }
    return map;
  }, []);

  const filteredTeam = useMemo(() => {
    if (activeDepartment === 'All') return SITE.about.team;
    return SITE.about.team.filter((member) => member.department === activeDepartment);
  }, [activeDepartment]);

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
              People &amp; Craft · {SITE.location}
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.8vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]">
              Small team,{' '}
              <span className="hero-highlight font-editorial text-[1.06em] font-normal italic tracking-[-0.01em]">
                senior
              </span>{' '}
              hands on every build.
            </h1>
          </div>

          <p className="text-[15.5px] leading-[1.7] text-[var(--ink-muted)] lg:col-span-4">
            We stay deliberately compact so every client works directly with the designers,
            systems architects, and AI engineers writing the code.
          </p>
        </motion.div>

        {/* Quiet Team Stats */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-line)] pt-7 sm:grid-cols-4"
        >
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Core Team
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              0{SITE.about.team.length} Leads
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Headquarters
            </dt>
            <dd className="mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              Chennai
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Avg. Experience
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              10+ yrs
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
              Active Partnerships
            </dt>
            <dd className="tabular-nums mt-1 text-[19px] font-medium text-[var(--ink-primary)]">
              Max 3
            </dd>
          </div>
        </motion.dl>
      </section>

      {/* Department Filter Toolbar */}
      <section className="border-y border-[var(--border-line)] bg-[var(--bg-soft-tint)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-14">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter team by discipline"
          >
            {DEPARTMENTS.map((dept) => {
              const active = activeDepartment === dept;
              const count = counts.get(dept) ?? 0;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDepartment(dept)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                      : 'border border-[var(--border-line)] bg-[var(--bg-card-soft)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{dept}</span>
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

          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
            Showing {filteredTeam.length} of {SITE.about.team.length} members
          </p>
        </div>
      </section>

      {/* Team Directory Grid */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-14 py-14 sm:px-8 sm:py-20 lg:px-12">
        <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredTeam.map((member, idx) => (
              <motion.article
                key={member.name}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                className="flex flex-col justify-between rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-7 transition-colors duration-200 hover:border-[var(--dark-green)] sm:p-9"
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border font-editorial text-[22px] italic"
                        style={{
                          backgroundColor: 'var(--accent-chip-bg)',
                          borderColor: 'var(--accent-chip-border)',
                          color: 'var(--accent-chip-text)',
                        }}
                      >
                        {member.initials}
                      </span>
                      <div>
                        <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                          {member.name}
                        </h2>
                        <p className="mt-0.5 text-[13.5px] font-medium text-[var(--accent-text)]">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider"
                      style={{
                        backgroundColor: 'var(--accent-chip-bg)',
                        borderColor: 'var(--accent-chip-border)',
                        color: 'var(--accent-chip-text)',
                      }}
                    >
                      {member.department}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="mt-6 text-[15px] leading-[1.7] text-[var(--ink-body)]">
                    {member.bio}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[var(--ink-muted)]">
                    {member.background}
                  </p>

                  {/* Focus Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {member.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border-line)] bg-[var(--bg-soft-tint)] px-3 py-1 font-mono text-[11px] text-[var(--ink-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-line)] pt-5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--ink-subtle)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-[var(--accent-text)]" />
                      {member.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-[var(--accent-text)]" />
                      {member.timezone}
                    </span>
                    <span>{member.experience}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a>
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Studio Photo & How We Work */}
      <section className="border-t border-[var(--border-line)] bg-[var(--bg-soft-tint)] py-18 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)]">
                <img
                  src={SITE.about.image}
                  alt={SITE.about.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                How We Collaborate
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)]">
                One shared repository, zero agency layers.
              </h2>

              <div className="mt-7 divide-y divide-[var(--border-line)] border-t border-[var(--border-line)]">
                {SITE.about.principles.map((principle, idx) => (
                  <div key={principle.title} className="py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[var(--accent-text)]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[15.5px] font-medium text-[var(--ink-primary)]">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 pl-7 text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Time Zone Hubs */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[var(--border-line)] pt-12 md:grid-cols-3">
            {SITE.about.studioHubs.map((hub) => (
              <div
                key={hub.city}
                className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-medium text-[var(--ink-primary)]">{hub.city}</h3>
                  <span className="font-mono text-[11px] text-[var(--accent-text)]">
                    {hub.zone}
                  </span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                  {hub.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles / Join Us */}
      <section className="border-t border-[var(--border-line)] py-18 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                Open Roles
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.7rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
                Work alongside craft-obsessed builders.
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
              We always welcome thoughtful notes from senior designers and engineers—even outside
              active listings.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
            {SITE.about.openRoles.map((role) => (
              <div
                key={role.title}
                className="flex flex-col justify-between gap-5 py-7 md:flex-row md:items-center"
              >
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                      {role.title}
                    </h3>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider"
                      style={{
                        backgroundColor: 'var(--accent-chip-bg)',
                        borderColor: 'var(--accent-chip-border)',
                        color: 'var(--accent-chip-text)',
                      }}
                    >
                      {role.department}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                    {role.summary}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[var(--ink-subtle)]">
                    {role.location} · {role.type}
                  </p>
                </div>

                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Role inquiry: ${role.title}`)}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-all hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)] hover:text-[#050505]"
                >
                  <span>Apply / Introduce</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Closing Client CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-[var(--border-line)] bg-[var(--bg-soft)] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                Ready to work with our team?
              </h3>
              <p className="mt-1 text-[14.5px] text-[var(--ink-muted)]">
                {SITE.availability}. Reach out and talk directly with a founding partner.
              </p>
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
        </div>
      </section>
    </div>
  );
}
