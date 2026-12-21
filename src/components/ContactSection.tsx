import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Calendar, Check, Copy, Send } from 'lucide-react';
import { SITE } from '../data/site';

interface FormState {
  name: string;
  email: string;
  company: string;
  engagement: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  engagement: SITE.contact.engagementTypes[0],
  budget: SITE.contact.budgetRanges[1],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and a brief project note.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-contact-tint)' }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                04 — {SITE.contact.label}
              </p>
              <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)]">
                {SITE.contact.title}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.68] text-[var(--ink-muted)]">
                {SITE.contact.subtitle}
              </p>

              {/* Direct Email */}
              <div className="mt-9 space-y-5 border-t border-[var(--border-line)] pt-7">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                    Direct Email
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-[18px] font-medium tracking-[-0.01em] text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--neon-green)]"
                    >
                      {SITE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-soft)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[13.5px]">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                      Response Time
                    </p>
                    <p className="mt-1 text-[var(--ink-primary)]">{SITE.responseTime}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                      Studios
                    </p>
                    <p className="mt-1 text-[var(--ink-primary)]">{SITE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Call Card */}
            <div className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-6">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-text)]">
                <Calendar className="h-3.5 w-3.5" />
                <span>Intro Call</span>
              </div>
              <h3 className="mt-2 text-[17px] font-medium text-[var(--ink-primary)]">
                Prefer to talk live?
              </h3>
              <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                Book a focused 25-minute conversation directly with our founding partners.
              </p>
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-text)] hover:decoration-[var(--neon-green)]"
              >
                <span>Schedule a 25-min call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-7 sm:p-10">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-start justify-center space-y-5">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--neon-green)] text-[#050505]"
                    style={{ boxShadow: 'var(--accent-glow-shadow)' }}
                  >
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="text-[26px] font-medium tracking-[-0.025em] text-[var(--ink-primary)]">
                    Thank you, {form.name.split(' ')[0]}.
                  </h3>
                  <p className="max-w-md text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                    Your inquiry about{' '}
                    <span className="font-medium text-[var(--ink-primary)]">{form.engagement}</span>{' '}
                    has been noted. A founding partner will respond to{' '}
                    <span className="font-medium text-[var(--ink-primary)]">{form.email}</span>{' '}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-2 inline-flex items-center rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Rivera"
                        className="mt-2 w-full border-b border-[var(--border-strong)] bg-transparent pb-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--neon-green)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="mt-2 w-full border-b border-[var(--border-strong)] bg-transparent pb-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--neon-green)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                    >
                      Company / Product
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Inc."
                      className="mt-2 w-full border-b border-[var(--border-strong)] bg-transparent pb-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--neon-green)] focus:outline-none"
                    />
                  </div>

                  {/* Engagement Pills */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      How can we help?
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SITE.contact.engagementTypes.map((type) => {
                        const selected = form.engagement === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, engagement: type })}
                            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                              selected
                                ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                                : 'border border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Select */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      Estimated Budget
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SITE.contact.budgetRanges.map((range) => {
                        const selected = form.budget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setForm({ ...form, budget: range })}
                            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                              selected
                                ? 'border border-[var(--neon-green)] bg-[var(--neon-green)] text-[#050505]'
                                : 'border border-[var(--border-line)] bg-[var(--bg-card)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What are you building, where are you today, and what does a great outcome look like?"
                      className="mt-2 w-full resize-none border-b border-[var(--border-strong)] bg-transparent pb-2.5 text-[15px] leading-[1.6] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--neon-green)] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-[13px] font-medium text-red-500" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-[13.5px] font-medium"
                    >
                      <span>Send inquiry</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                    <p className="font-mono text-[11px] text-[var(--ink-subtle)]">
                      Demo form — connect Formspree, Resend, or your API
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
