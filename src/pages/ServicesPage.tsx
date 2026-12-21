import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';
import { LiveNeonBackground } from '../components/LiveNeonBackground';
import {
  AGENCY_SERVICES,
  SERVICE_CATEGORIES,
  type AgencyService,
  type ServiceCategory,
} from '../data/services';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [selectedService, setSelectedService] = useState<AgencyService | null>(null);
  const [isGridInView, setIsGridInView] = useState(false);
  const gridSentinelRef = useRef<HTMLDivElement>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return AGENCY_SERVICES;
    return AGENCY_SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  // Subtle backdrop dimming only when scrolled into the service cards
  useEffect(() => {
    const el = gridSentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsGridInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation inside the Explore Service drawer
  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  const scrollToServices = () => {
    const target = document.getElementById('services-catalog');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300">
      {/* Live Futuristic Neon Wallpaper Layer */}
      <LiveNeonBackground contentDimmed={isGridInView} />

      {/* Foreground Content Layer */}
      <div className="relative z-10">
        {/* Hero Stage — leaves central isometric platform & top-right globe open */}
        <section className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-between px-6 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12">
          {/* Top Breadcrumb + Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--svc-border)] bg-[var(--svc-pill-bg)] px-4 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-primary)] backdrop-blur-md transition-colors hover:border-[var(--neon-green)] hover:text-[var(--svc-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--svc-accent)]" />
              <span>Home</span>
            </Link>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--svc-border)] bg-[var(--svc-pill-bg)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--svc-accent)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--neon-green)] opacity-75" />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full bg-[var(--neon-green)]"
                  style={{ boxShadow: '0 0 10px rgba(57, 255, 20, 0.85)' }}
                />
              </span>
              <span>Capabilities &amp; Engineering Matrix</span>
            </div>
          </motion.div>

          {/* Lower-Left Editorial Headline in open negative space */}
          <div className="mt-auto pt-36 sm:pt-44 lg:pt-52">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="max-w-2xl rounded-sm border border-[var(--svc-border)] p-6 backdrop-blur-md transition-colors duration-300 sm:p-8"
              style={{
                backgroundColor: 'var(--svc-hero-card-bg)',
                boxShadow: 'var(--svc-hero-shadow)',
              }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--svc-accent)]">
                02 — Software Development Services
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--ink-primary)]">
                Precision engineering for{' '}
                <span className="hero-highlight font-editorial font-normal italic">
                  next-generation
                </span>{' '}
                digital systems.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[var(--ink-muted)] sm:text-[16px]">
                From custom web platforms and mobile applications to production AI workflows and
                resilient APIs—senior product teams delivering end-to-end software under one roof.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToServices}
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                >
                  <span>Explore 8 core services</span>
                  <ArrowDown className="h-4 w-4" />
                </button>

                <Link
                  to="/start-project"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--neon-green)] hover:text-[var(--svc-accent)]"
                  style={{ backgroundColor: 'var(--svc-btn-secondary-bg)' }}
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Catalog Section */}
        <section
          id="services-catalog"
          ref={gridSentinelRef}
          className="scroll-mt-20 border-t border-[var(--svc-border)] py-16 backdrop-blur-[2px] transition-colors duration-300 sm:py-24"
          style={{ backgroundColor: 'var(--svc-section-bg)' }}
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
            {/* Section Header + Category Filters */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--svc-accent)]">
                  Core Capabilities · 01 — 08
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink-primary)]">
                  Full-spectrum software delivery.
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter services by category"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                        active
                          ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] shadow-[var(--accent-glow-shadow)]'
                          : 'border border-[var(--svc-border)] bg-[var(--svc-pill-bg)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8 Interactive Service Cards Grid */}
            <motion.div
              layout
              className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <motion.article
                      key={service.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.42, delay: idx * 0.04, ease: EASE }}
                      className="service-neon-card group relative flex flex-col justify-between rounded-sm border border-[var(--svc-border)] bg-[var(--svc-card-bg)] p-6 backdrop-blur-md hover:border-[var(--svc-border-hover)] hover:bg-[var(--svc-card-hover-bg)]"
                    >
                      {/* Top Accent Hairline on Hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-green)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />

                      <div>
                        {/* Icon + Index Row */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--svc-border)] bg-[var(--svc-icon-bg)] text-[var(--svc-accent)] transition-all duration-300 group-hover:border-[var(--neon-green)] group-hover:shadow-[0_0_16px_rgba(57,255,20,0.3)]">
                            <Icon className="h-5 w-5" strokeWidth={1.75} />
                          </div>
                          <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--svc-accent)]">
                            {service.index}
                          </span>
                        </div>

                        {/* Title & Description */}
                        <h3 className="mt-5 text-[18.5px] font-medium leading-snug tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--svc-accent)]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[var(--ink-muted)]">
                          {service.shortDescription}
                        </p>

                        {/* Technologies Used */}
                        <div className="mt-5 border-t border-[var(--svc-border-subtle)] pt-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                            Technologies
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {service.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-sm border border-[var(--svc-border)] bg-[var(--svc-surface-muted)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-body)] transition-colors group-hover:border-[var(--svc-border-hover)] group-hover:text-[var(--ink-primary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Explore Service Action */}
                      <div className="mt-6 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex w-full items-center justify-between rounded-sm border border-[var(--svc-border)] bg-[var(--svc-surface-muted)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)] hover:text-[#050505] hover:shadow-[0_0_18px_rgba(57,255,20,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-green)]"
                        >
                          <span>Explore Service</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Bottom Agency Engagement Banner */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mt-14 flex flex-col justify-between gap-6 rounded-sm border border-[var(--svc-border)] p-8 backdrop-blur-md transition-colors duration-300 md:flex-row md:items-center"
              style={{
                backgroundColor: 'var(--svc-card-bg)',
                boxShadow: 'var(--svc-hero-shadow)',
              }}
            >
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--svc-accent)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ready to build?</span>
                </div>
                <h3 className="mt-2.5 text-[24px] font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[28px]">
                  Need a dedicated engineering squad for your next release?
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
                  Partner directly with our principal designers and staff engineers. Scoped within
                  48 hours, shipping working code in week one.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--svc-accent)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </Link>
                <Link
                  to="/start-project"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold"
                >
                  <span>Book a technical call</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Interactive "Explore Service" Slide-Over Drawer */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 backdrop-blur-sm"
              style={{ backgroundColor: 'var(--bg-backdrop)' }}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: EASE }}
              className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--svc-border)] p-6 text-[var(--ink-primary)] shadow-2xl sm:p-10"
              style={{
                backgroundColor: 'var(--svc-drawer-bg)',
                boxShadow: 'var(--svc-drawer-shadow)',
              }}
            >
              <div className="flex items-center justify-between border-b border-[var(--svc-border-subtle)] pb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--svc-accent)]">
                  Service {selectedService.index} · {selectedService.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--svc-border)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--svc-accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-7 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[var(--svc-border-hover)] bg-[var(--svc-icon-bg)] text-[var(--svc-accent)] shadow-[0_0_16px_rgba(57,255,20,0.2)]">
                  <selectedService.icon className="h-6 w-6" />
                </div>
                <div>
                  <h2
                    id="service-drawer-title"
                    className="text-[24px] font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
                  >
                    {selectedService.title}
                  </h2>
                  <p className="text-[13.5px] text-[var(--svc-accent)]">{selectedService.tagline}</p>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-[1.72] text-[var(--ink-body)]">
                {selectedService.fullDescription}
              </p>

              {/* Key Metrics Row */}
              <div className="mt-7 grid grid-cols-2 gap-4 rounded-sm border border-[var(--svc-border)] bg-[var(--svc-surface-muted)] p-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Typical Timeline
                  </p>
                  <p className="mt-1 font-mono text-[14px] text-[var(--ink-primary)]">
                    {selectedService.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Target Benchmark
                  </p>
                  <p className="mt-1 font-mono text-[14px] text-[var(--svc-accent)]">
                    {selectedService.highlightMetric}
                  </p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="mt-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  Included Deliverables
                </p>
                <ul className="mt-3.5 space-y-3">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] text-[var(--ink-body)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--svc-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  Core Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedService.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[var(--svc-border)] bg-[var(--svc-surface-muted)] px-3 py-1 font-mono text-[11.5px] text-[var(--svc-accent)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-auto border-t border-[var(--svc-border-subtle)] pt-6">
                <Link
                  to="/start-project"
                  state={{ preselectedService: selectedService.title }}
                  onClick={() => setSelectedService(null)}
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold"
                >
                  <span>Start a {selectedService.title} project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
