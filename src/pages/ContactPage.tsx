import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { ContactLiveBackground } from '../components/ContactLiveBackground';
import { SITE } from '../data/site';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least a brief message (10+ characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setReferenceId(`KST-${Math.floor(1000 + Math.random() * 9000)}`);
      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    setReferenceId('');
  };

  return (
    <section
      aria-label="Contact us"
      className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-[#080B08] text-white"
    >
      {/* Continuously Animated Live Futuristic Background */}
      <ContactLiveBackground />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-6xl flex-col justify-center px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Top Back Link & Status */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 lg:mb-14">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="group inline-flex items-center gap-2 rounded-full border border-[#1c331c] bg-[#0c140c]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a6b7a6] backdrop-blur-md transition-colors hover:border-[#39FF14]/70 hover:text-[#39FF14]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to home</span>
          </button>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#008f11]/60 bg-[#0b170b]/80 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#7cff00] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#39FF14] opacity-75" />
              <span
                className="relative inline-flex h-2 w-2 rounded-full bg-[#39FF14]"
                style={{ boxShadow: '0 0 10px rgba(57, 255, 20, 0.9)' }}
              />
            </span>
            <span>{SITE.availability}</span>
          </div>
        </div>

        {/* Premium Two-Column Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Editorial Copy & Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#39FF14]">
              <span
                className="inline-block h-px w-7 bg-[#39FF14]"
                style={{ boxShadow: '0 0 8px rgba(57, 255, 20, 0.7)' }}
              />
              <span>GET IN TOUCH</span>
            </p>

            <h1 className="mt-5 text-[clamp(2.55rem,5.2vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.032em] text-white">
              Let&apos;s build something{' '}
              <span className="contact-neon-heading-glow font-editorial text-[1.08em] font-normal italic tracking-[-0.01em] text-[#39FF14]">
                extraordinary.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-[15.5px] leading-[1.72] text-[#a9baa9]">
              Have a product idea, platform challenge, or technical question? Send us a message and
              a founding partner will respond directly within one business day.
            </p>

            {/* Contact Info List */}
            <div className="mt-10 space-y-5 border-t border-[#1c331c]/90 pt-8">
              {/* Email */}
              <div className="group flex items-start justify-between gap-4 rounded-sm border border-[#182b18] bg-[#0b120b]/65 p-4 backdrop-blur-md transition-colors hover:border-[#39FF14]/45">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#008f11]/60 bg-[#0d1d0d] text-[#39FF14]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#789078]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-0.5 block text-[15.5px] font-medium text-white transition-colors hover:text-[#39FF14]"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#1e381e] bg-[#090f09] px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#a6b7a6] transition-colors hover:border-[#39FF14] hover:text-[#39FF14]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#39FF14]" />
                      <span className="text-[#39FF14]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 rounded-sm border border-[#182b18] bg-[#0b120b]/65 p-4 backdrop-blur-md transition-colors hover:border-[#39FF14]/45">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#008f11]/60 bg-[#0d1d0d] text-[#39FF14]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#789078]">
                    Phone
                  </p>
                  <a
                    href={`tel:${SITE.phone.replace(/[^\d+]/g, '')}`}
                    className="mt-0.5 block tabular-nums text-[15.5px] font-medium text-white transition-colors hover:text-[#39FF14]"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#789078]">
                Connect
              </span>
              {SITE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 rounded-full border border-[#1c331c] bg-[#0c140c]/75 px-3.5 py-1.5 text-[12.5px] font-medium text-[#d8e6d8] backdrop-blur-md transition-all hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.18)]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Dark Glass Contact Form with Ambient Neon Glow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="relative lg:col-span-7"
          >
            {/* Subtle Animated Ambient Lighting Behind Card */}
            <div
              aria-hidden="true"
              className="contact-form-ambient pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[86%] w-[92%] rounded-full blur-[95px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(57, 255, 20, 0.24) 0%, rgba(0, 143, 17, 0.18) 45%, transparent 75%)',
              }}
            />

            {/* Dark Glass Card */}
            <div className="relative overflow-hidden rounded-sm border border-[#39FF14]/22 bg-[#0b130b]/72 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-10">
              {/* Delicate Top Edge Neon Hairline Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(57, 255, 20, 0.55) 50%, transparent 100%)',
                }}
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="flex min-h-[430px] flex-col items-start justify-center space-y-5"
                  >
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#39FF14] text-[#050505]"
                      style={{ boxShadow: '0 0 26px rgba(57, 255, 20, 0.55)' }}
                    >
                      <Check className="h-5 w-5 stroke-[2.5]" />
                    </span>

                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#39FF14]">
                      Message received · {referenceId}
                    </p>

                    <h2 className="text-[28px] font-medium tracking-[-0.025em] text-white sm:text-[32px]">
                      Thank you, {form.name.split(' ')[0]}.
                    </h2>

                    <p className="max-w-md text-[15px] leading-[1.7] text-[#a9baa9]">
                      Your message regarding{' '}
                      <span className="font-medium text-white">{form.subject}</span> has been sent.
                      We&apos;ll reply to{' '}
                      <span className="font-medium text-white">{form.email}</span> within one
                      business day.
                    </p>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#39FF14]/60 bg-[#0d1a0d] px-6 py-2.5 text-[13px] font-medium text-[#39FF14] transition-all hover:bg-[#39FF14] hover:text-[#050505] hover:shadow-[0_0_22px_rgba(57,255,20,0.4)]"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="flex items-center justify-between border-b border-[#1c331c]/80 pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a6b7a6]">
                        Send a message
                      </span>
                      <span className="font-mono text-[10.5px] text-[#789078]">
                        {SITE.responseTime}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="glass-name"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8fa38f]"
                        >
                          Name <span className="text-[#39FF14]">*</span>
                        </label>
                        <input
                          id="glass-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Alex Rivera"
                          aria-invalid={Boolean(errors.name)}
                          className={`mt-2 w-full rounded-sm border bg-[#060b06]/75 px-4 py-3 text-[14.5px] text-white placeholder:text-[#4e634e] transition-all focus:border-[#39FF14] focus:shadow-[0_0_0_1px_rgba(57,255,20,0.35),0_0_18px_rgba(57,255,20,0.12)] focus:outline-none ${
                            errors.name ? 'border-red-500/80' : 'border-[#1d341d]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-[12px] text-red-400" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="glass-email"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8fa38f]"
                        >
                          Email <span className="text-[#39FF14]">*</span>
                        </label>
                        <input
                          id="glass-email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="alex@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`mt-2 w-full rounded-sm border bg-[#060b06]/75 px-4 py-3 text-[14.5px] text-white placeholder:text-[#4e634e] transition-all focus:border-[#39FF14] focus:shadow-[0_0_0_1px_rgba(57,255,20,0.35),0_0_18px_rgba(57,255,20,0.12)] focus:outline-none ${
                            errors.email ? 'border-red-500/80' : 'border-[#1d341d]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[12px] text-red-400" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="glass-subject"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8fa38f]"
                      >
                        Subject <span className="text-[#39FF14]">*</span>
                      </label>
                      <input
                        id="glass-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => {
                          setForm({ ...form, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: undefined });
                        }}
                        placeholder="New product build, redesign, or inquiry"
                        aria-invalid={Boolean(errors.subject)}
                        className={`mt-2 w-full rounded-sm border bg-[#060b06]/75 px-4 py-3 text-[14.5px] text-white placeholder:text-[#4e634e] transition-all focus:border-[#39FF14] focus:shadow-[0_0_0_1px_rgba(57,255,20,0.35),0_0_18px_rgba(57,255,20,0.12)] focus:outline-none ${
                          errors.subject ? 'border-red-500/80' : 'border-[#1d341d]'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-[12px] text-red-400" role="alert">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="glass-message"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8fa38f]"
                      >
                        Message <span className="text-[#39FF14]">*</span>
                      </label>
                      <textarea
                        id="glass-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Tell us about your project, timeline, and goals..."
                        aria-invalid={Boolean(errors.message)}
                        className={`mt-2 w-full resize-none rounded-sm border bg-[#060b06]/75 px-4 py-3 text-[14.5px] leading-[1.65] text-white placeholder:text-[#4e634e] transition-all focus:border-[#39FF14] focus:shadow-[0_0_0_1px_rgba(57,255,20,0.35),0_0_18px_rgba(57,255,20,0.12)] focus:outline-none ${
                          errors.message ? 'border-red-500/80' : 'border-[#1d341d]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-[12px] text-red-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Neon Submit Button */}
                    <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#39FF14] px-8 py-3.5 text-[13.5px] font-semibold text-[#050505] shadow-[0_0_24px_rgba(57,255,20,0.3)] transition-all duration-200 hover:bg-[#7cff00] hover:shadow-[0_0_34px_rgba(57,255,20,0.52)] disabled:cursor-not-allowed disabled:opacity-75"
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#050505] border-t-transparent" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit message</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <p className="text-center font-mono text-[10.5px] text-[#789078] sm:text-right">
                        Demo form — connect Formspree or Resend
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
