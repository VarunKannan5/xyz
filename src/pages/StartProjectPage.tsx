import { useMemo, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  FileText,
  Loader2,
  Paperclip,
  Send,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { SITE } from '../data/site';

const EASE = [0.22, 1, 0.36, 1] as const;

const PROJECT_TYPE_OPTIONS = [
  'Business Website',
  'E-Commerce Website',
  'Portfolio Website',
  'Web Application',
  'Android Application',
  'iOS Application',
  'Cross-Platform Mobile Application',
  'AI / Machine Learning Application',
  'Custom Software',
  'Other',
] as const;

const PRIORITY_OPTIONS = ['Urgent', 'Within 1 Month', 'Within 3 Months', 'Flexible'] as const;

const TIMELINE_OPTIONS = [
  '2 – 4 Weeks',
  '1 – 2 Months',
  '2 – 4 Months',
  '4+ Months',
  'Ongoing Partnership',
] as const;

const BUDGET_OPTIONS = [
  '$5k – $15k',
  '$15k – $35k',
  '$35k – $75k',
  '$75k – $150k',
  '$150k+',
  'Not sure yet',
] as const;

const FEATURE_SUGGESTIONS = [
  'Authentication & Roles',
  'Payment Gateway',
  'Admin Dashboard',
  'REST / GraphQL API',
  'AI Copilot / RAG',
  'Push Notifications',
  'Real-Time Analytics',
  'CMS Integration',
] as const;

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 5;
const ALLOWED_EXT_RE = /\.(pdf|doc|docx|png|jpe?g)$/i;
const ALLOWED_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  'Website Development': 'Business Website',
  'Mobile Application Development': 'Cross-Platform Mobile Application',
  'UI/UX Design': 'Web Application',
  'E-Commerce Development': 'E-Commerce Website',
  'AI & Machine Learning Solutions': 'AI / Machine Learning Application',
  'Custom Software Development': 'Custom Software',
  'API Development & Integration': 'Custom Software',
  'Website Maintenance & Support': 'Business Website',
};

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  website: string;
  projectTypes: string[];
  otherProjectType: string;
  description: string;
  preferredTechnologies: string;
  requiredFeatures: string;
  designReferences: string;
  timeline: string;
  budget: string;
  priority: string;
  companyFax: string; // spam honeypot
}

function createSubmissionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function buildInitialState(preselectedType?: string): EnquiryFormState {
  return {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    website: '',
    projectTypes: preselectedType ? [preselectedType] : [],
    otherProjectType: '',
    description: '',
    preferredTechnologies: '',
    requiredFeatures: '',
    designReferences: '',
    timeline: TIMELINE_OPTIONS[1],
    budget: BUDGET_OPTIONS[2],
    priority: PRIORITY_OPTIONS[1],
    companyFax: '',
  };
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function StartProjectPage() {
  const location = useLocation();
  const routeState = (location.state as { preselectedService?: string } | null) ?? null;
  const preselectedType = routeState?.preselectedService
    ? SERVICE_TO_PROJECT_TYPE[routeState.preselectedService]
    : undefined;

  const [form, setForm] = useState<EnquiryFormState>(() => buildInitialState(preselectedType));
  const [attachments, setAttachments] = useState<File[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const formStartedAtRef = useRef<number>(Date.now());
  const submissionTokenRef = useRef<string>(createSubmissionToken());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedFeatureTags = useMemo(() => {
    return new Set(
      form.requiredFeatures
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    );
  }, [form.requiredFeatures]);

  const toggleProjectType = (option: string) => {
    setForm((prev) => {
      const exists = prev.projectTypes.includes(option);
      const next = exists
        ? prev.projectTypes.filter((item) => item !== option)
        : [...prev.projectTypes, option];
      return { ...prev.projectTypes, ...prev, projectTypes: next };
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.projectTypes;
      return next;
    });
  };

  const toggleFeatureTag = (tag: string) => {
    setForm((prev) => {
      const current = prev.requiredFeatures
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
      const exists = current.includes(tag);
      const updated = exists ? current.filter((item) => item !== tag) : [...current, tag];
      return { ...prev, requiredFeatures: updated.join(', ') };
    });
  };

  const handleFilesAdded = (incomingList: FileList | null) => {
    if (!incomingList || incomingList.length === 0) return;

    const nextFiles = [...attachments];
    let errorMsg = '';

    for (const file of Array.from(incomingList)) {
      if (nextFiles.length >= MAX_FILES) {
        errorMsg = `You can attach up to ${MAX_FILES} files per enquiry.`;
        break;
      }
      if (!ALLOWED_EXT_RE.test(file.name) || (file.type && !ALLOWED_MIMES.has(file.type))) {
        errorMsg = `"${file.name}" is not a supported format. Allowed: PDF, DOC, DOCX, PNG, JPG.`;
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        errorMsg = `"${file.name}" exceeds the 10 MB maximum file size.`;
        continue;
      }
      const duplicate = nextFiles.some(
        (existing) => existing.name === file.name && existing.size === file.size
      );
      if (!duplicate) nextFiles.push(file);
    }

    setAttachments(nextFiles);
    setFieldErrors((prev) => {
      const updated = { ...prev };
      if (errorMsg) updated.attachments = errorMsg;
      else delete updated.attachments;
      return updated;
    });
  };

  const removeAttachment = (idx: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== idx));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.attachments;
      return next;
    });
  };

  const validateClientForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
    if (form.phone.replace(/[^0-9+()\-\s]/g, '').length < 6) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (form.country.trim().length < 2) errors.country = 'Please enter your country.';
    if (form.website.trim()) {
      try {
        const parsed = new URL(
          form.website.trim().startsWith('http')
            ? form.website.trim()
            : `https://${form.website.trim()}`
        );
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          errors.website = 'Enter a valid http(s) URL.';
        }
      } catch {
        errors.website = 'Enter a valid website URL.';
      }
    }
    if (form.projectTypes.length === 0) {
      errors.projectTypes = 'Select at least one project type.';
    }
    if (form.projectTypes.includes('Other') && form.otherProjectType.trim().length < 2) {
      errors.otherProjectType = 'Please specify your custom project type.';
    }
    if (form.description.trim().length < 20) {
      errors.description = 'Please provide at least 20 characters describing your project idea.';
    }
    if (form.designReferences.trim()) {
      try {
        const parsed = new URL(
          form.designReferences.trim().startsWith('http')
            ? form.designReferences.trim()
            : `https://${form.designReferences.trim()}`
        );
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          errors.designReferences = 'Enter a valid reference URL.';
        }
      } catch {
        errors.designReferences = 'Enter a valid design reference URL.';
      }
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');
    const clientErrors = validateClientForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('fullName', form.fullName.trim());
      payload.append('email', form.email.trim());
      payload.append('phone', form.phone.trim());
      payload.append('company', form.company.trim());
      payload.append('country', form.country.trim());
      payload.append('website', form.website.trim());
      payload.append('projectTypes', JSON.stringify(form.projectTypes));
      payload.append('otherProjectType', form.otherProjectType.trim());
      payload.append('description', form.description.trim());
      payload.append('preferredTechnologies', form.preferredTechnologies.trim());
      payload.append('requiredFeatures', form.requiredFeatures.trim());
      payload.append('designReferences', form.designReferences.trim());
      payload.append('timeline', form.timeline);
      payload.append('budget', form.budget);
      payload.append('priority', form.priority);
      payload.append('companyFax', form.companyFax);
      payload.append('formStartedAt', String(formStartedAtRef.current));
      payload.append('submissionToken', submissionTokenRef.current);

      for (const file of attachments) {
        payload.append('attachments', file);
      }

      const response = await fetch('/api/project-enquiries', {
        method: 'POST',
        body: payload,
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !result?.ok || !result.referenceId) {
        if (result?.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError(
          result?.error ||
            'Unable to deliver your enquiry right now. Please verify the backend email server is running and try again.'
        );
        return;
      }

      // Confirmed backend processing & email delivery
      setReferenceId(result.referenceId);
      setForm(buildInitialState());
      setAttachments([]);
      setFieldErrors({});
      submissionTokenRef.current = createSubmissionToken();
      formStartedAtRef.current = Date.now();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        'Network error: could not reach the enquiry server. Please ensure the API server is running and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = async () => {
    if (!referenceId) return;
    try {
      await navigator.clipboard.writeText(referenceId);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const inputBaseClass =
    'mt-2 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-[14.5px] text-[var(--ink-primary)] placeholder:text-[var(--placeholder)] transition-colors duration-200 focus:border-[var(--neon-green)] focus:outline-none focus:ring-1 focus:ring-[var(--neon-green)]';

  return (
    <div className="min-h-screen bg-[var(--bg-page)] py-12 text-[var(--ink-primary)] transition-colors duration-300 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
        {/* Top Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-line)] bg-[var(--bg-card-soft)] px-4 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span>Back to Home</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
            Response SLA · {SITE.responseTime}
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          {referenceId ? (
            /* Confirmed Backend Success State */
            <motion.section
              key="enquiry-success"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-sm border border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center sm:p-14"
              style={{ boxShadow: 'var(--accent-glow-shadow)' }}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.12, type: 'spring', stiffness: 220, damping: 16 }}
                className="mx-auto flex h-18 w-18 items-center justify-center rounded-full border border-[var(--neon-green)] bg-[var(--neon-green)] text-[#050505]"
                style={{ boxShadow: '0 0 32px rgba(57, 255, 20, 0.45)' }}
              >
                <Check className="h-8 w-8 stroke-[2.5]" />
              </motion.div>

              <p className="mt-7 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[var(--accent-text)]">
                Enquiry Confirmed
              </p>
              <h1 className="mt-3 text-[clamp(1.8rem,4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--ink-primary)]">
                YOUR IDEA HAS BEEN RECEIVED!
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-[1.7] text-[var(--ink-muted)]">
                Our team will review your project requirements and get back to you shortly.
              </p>

              {/* Unique Enquiry Reference ID */}
              <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-sm border border-[var(--border-line)] bg-[var(--bg-page)] px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-subtle)]">
                  Reference ID
                </span>
                <span className="font-mono text-[14.5px] font-semibold tracking-wider text-[var(--accent-text)]">
                  {referenceId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyRef}
                  aria-label="Copy enquiry reference ID"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                >
                  {copiedRef ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setReferenceId(null);
                    submissionTokenRef.current = createSubmissionToken();
                    formStartedAtRef.current = Date.now();
                  }}
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium"
                >
                  <span>Submit another enquiry</span>
                </button>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3 text-[13.5px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--neon-green)] hover:text-[var(--accent-text)]"
                >
                  <span>Return to portfolio</span>
                </Link>
              </div>
            </motion.section>
          ) : (
            /* Project Enquiry Form */
            <motion.div
              key="enquiry-form"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <header className="mb-10">
                <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Start a Project · Client Enquiry</span>
                </div>
                <h1 className="mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--ink-primary)]">
                  Tell us what you want to{' '}
                  <span className="hero-highlight font-editorial font-normal italic">build</span>.
                </h1>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-[var(--ink-muted)]">
                  Share your technical scope, timeline, and reference files. Your brief is sent
                  directly to our engineering partners for review.
                </p>
              </header>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-10 rounded-sm border border-[var(--border-line)] bg-[var(--bg-card)] p-6 sm:p-10"
              >
                {/* Hidden Spam Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company-fax">Leave this field empty</label>
                  <input
                    id="company-fax"
                    name="companyFax"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyFax}
                    onChange={(e) => setForm({ ...form, companyFax: e.target.value })}
                  />
                </div>

                {/* Section 1: Client Information */}
                <section className="space-y-6">
                  <div className="border-b border-[var(--border-line)] pb-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                      01 — Client Information
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-fullName"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Alex Rivera"
                        className={inputBaseClass}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className={inputBaseClass}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (415) 555-0192"
                        className={inputBaseClass}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-country"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Country *
                      </label>
                      <input
                        id="enquiry-country"
                        type="text"
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        placeholder="United States / India / UK"
                        className={inputBaseClass}
                      />
                      {fieldErrors.country && (
                        <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.country}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-company"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Company / Organization Name (Optional)
                      </label>
                      <input
                        id="enquiry-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Labs Inc."
                        className={inputBaseClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-website"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Business Website (Optional)
                      </label>
                      <input
                        id="enquiry-website"
                        type="url"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        placeholder="https://company.com"
                        className={inputBaseClass}
                      />
                      {fieldErrors.website && (
                        <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.website}</p>
                      )}
                    </div>
                  </div>
                </section>

                {/* Section 2: Project Specifications */}
                <section className="space-y-6">
                  <div className="border-b border-[var(--border-line)] pb-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                      02 — Project Specifications
                    </p>
                  </div>

                  {/* What do you want to build? (Multi-select) */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      What do you want to build? * (Select one or more)
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {PROJECT_TYPE_OPTIONS.map((option) => {
                        const active = form.projectTypes.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleProjectType(option)}
                            aria-pressed={active}
                            className={`flex items-center justify-between rounded-sm border px-4 py-2.5 text-left text-[13.5px] font-medium transition-all duration-200 ${
                              active
                                ? 'border-[var(--neon-green)] bg-[var(--accent-chip-bg)] text-[var(--ink-primary)] shadow-[var(--accent-glow-shadow)]'
                                : 'border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            <span>{option}</span>
                            <span
                              className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-[var(--neon-green)] bg-[var(--neon-green)] text-[#050505]'
                                  : 'border-[var(--border-strong)]'
                              }`}
                            >
                              {active && <Check className="h-3 w-3 stroke-[2.5]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.projectTypes && (
                      <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.projectTypes}</p>
                    )}

                    {form.projectTypes.includes('Other') && (
                      <div className="mt-3">
                        <label
                          htmlFor="enquiry-other-type"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                        >
                          Specify Other Project Type *
                        </label>
                        <input
                          id="enquiry-other-type"
                          type="text"
                          value={form.otherProjectType}
                          onChange={(e) => setForm({ ...form, otherProjectType: e.target.value })}
                          placeholder="e.g., Desktop Electron app, Browser extension, IoT dashboard"
                          className={inputBaseClass}
                        />
                        {fieldErrors.otherProjectType && (
                          <p className="mt-1.5 text-[12px] text-red-500">
                            {fieldErrors.otherProjectType}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Project Requirements Textarea */}
                  <div>
                    <label
                      htmlFor="enquiry-description"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="enquiry-description"
                      rows={5}
                      required
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe your project idea, required functionality, and expectations."
                      className={inputBaseClass}
                    />
                    {fieldErrors.description && (
                      <p className="mt-1.5 text-[12px] text-red-500">{fieldErrors.description}</p>
                    )}
                  </div>

                  {/* Required Features (Quick chips + Custom input) */}
                  <div>
                    <label
                      htmlFor="enquiry-features"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                    >
                      Required Features
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {FEATURE_SUGGESTIONS.map((feature) => {
                        const active = selectedFeatureTags.has(feature);
                        return (
                          <button
                            key={feature}
                            type="button"
                            onClick={() => toggleFeatureTag(feature)}
                            className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                              active
                                ? 'bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)]'
                                : 'border border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {feature}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      id="enquiry-features"
                      type="text"
                      value={form.requiredFeatures}
                      onChange={(e) => setForm({ ...form, requiredFeatures: e.target.value })}
                      placeholder="Add or customize required features (comma-separated)"
                      className={inputBaseClass}
                    />
                  </div>

                  {/* Preferred Tech & Design Reference URL */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-tech"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Preferred Technologies (Optional)
                      </label>
                      <input
                        id="enquiry-tech"
                        type="text"
                        value={form.preferredTechnologies}
                        onChange={(e) =>
                          setForm({ ...form, preferredTechnologies: e.target.value })
                        }
                        placeholder="React, Next.js, Python, Node.js, AWS..."
                        className={inputBaseClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-design-ref"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Design References / Inspiration URL
                      </label>
                      <input
                        id="enquiry-design-ref"
                        type="url"
                        value={form.designReferences}
                        onChange={(e) => setForm({ ...form, designReferences: e.target.value })}
                        placeholder="https://linear.app or Figma link"
                        className={inputBaseClass}
                      />
                      {fieldErrors.designReferences && (
                        <p className="mt-1.5 text-[12px] text-red-500">
                          {fieldErrors.designReferences}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Timeline, Budget & Priority */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-timeline"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Expected Project Timeline *
                      </label>
                      <select
                        id="enquiry-timeline"
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className={inputBaseClass}
                      >
                        {TIMELINE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-budget"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]"
                      >
                        Estimated Budget *
                      </label>
                      <select
                        id="enquiry-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className={inputBaseClass}
                      >
                        {BUDGET_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                      Project Priority *
                    </span>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PRIORITY_OPTIONS.map((priority) => {
                        const active = form.priority === priority;
                        return (
                          <button
                            key={priority}
                            type="button"
                            onClick={() => setForm({ ...form, priority })}
                            aria-pressed={active}
                            className={`rounded-sm border px-3 py-2.5 text-[13px] font-medium transition-all ${
                              active
                                ? 'border-[var(--neon-green)] bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] shadow-[var(--accent-glow-shadow)]'
                                : 'border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--ink-muted)] hover:border-[var(--neon-green)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {priority}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Section 3: File Attachments */}
                <section className="space-y-4">
                  <div className="border-b border-[var(--border-line)] pb-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                      03 — Reference Attachments (Optional)
                    </p>
                  </div>

                  <div
                    onDragOver={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFilesAdded(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed px-6 py-8 text-center transition-colors ${
                      isDragging
                        ? 'border-[var(--neon-green)] bg-[var(--accent-chip-bg)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-page)] hover:border-[var(--neon-green)]'
                    }`}
                  >
                    <UploadCloud className="h-7 w-7 text-[var(--accent-text)]" />
                    <p className="mt-3 text-[14px] font-medium text-[var(--ink-primary)]">
                      Drag &amp; drop reference files here, or click to browse
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-subtle)]">
                      PDF, DOC, DOCX, PNG, JPG · Max 10 MB per file (up to {MAX_FILES} files)
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        handleFilesAdded(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                  </div>

                  {fieldErrors.attachments && (
                    <p className="text-[12.5px] text-red-500">{fieldErrors.attachments}</p>
                  )}

                  {attachments.length > 0 && (
                    <ul className="space-y-2">
                      {attachments.map((file, idx) => (
                        <li
                          key={`${file.name}-${file.size}`}
                          className="flex items-center justify-between gap-3 rounded-sm border border-[var(--border-line)] bg-[var(--bg-page)] px-4 py-2.5 text-[13px]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileText className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                            <span className="truncate font-medium text-[var(--ink-primary)]">
                              {file.name}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[var(--ink-subtle)]">
                              {formatFileSize(file.size)}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-red-500/10 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                {/* Error Alert Banner */}
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-sm border border-red-500/50 bg-red-500/10 p-4 text-[13.5px] text-red-400"
                  >
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-500" />
                    <p>{submitError}</p>
                  </div>
                )}

                {/* Submit Bar */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-line)] pt-6 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-[13.5px] font-semibold tracking-wide disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>SENDING ENQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT PROJECT</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-subtle)]">
                    <Paperclip className="h-3.5 w-3.5" />
                    <span>Encrypted direct delivery to our engineering inbox</span>
                  </span>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
