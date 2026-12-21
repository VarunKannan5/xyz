import crypto from 'node:crypto';
import path from 'node:path';

export const ALLOWED_PROJECT_TYPES = [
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

export const ALLOWED_PRIORITIES = [
  'Urgent',
  'Within 1 Month',
  'Within 3 Months',
  'Flexible',
] as const;

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_FILES_COUNT = 5;

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
]);

export interface ValidatedAttachment {
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}

export interface ValidatedEnquiry {
  referenceId: string;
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
  attachments: ValidatedAttachment[];
  submissionToken: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanText(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidOptionalUrl(raw: string): boolean {
  if (!raw) return true;
  try {
    const parsed = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizeOptionalUrl(raw: string): string {
  if (!raw) return '';
  return raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`;
}

function parseProjectTypes(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => cleanText(item, 80)).filter(Boolean);
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => cleanText(item, 80)).filter(Boolean);
        }
      } catch {
        // fall through to comma split
      }
    }
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function matchesMagicBytes(ext: string, buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === '.doc') {
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  if (ext === '.docx') {
    return (
      buffer[0] === 0x50 &&
      buffer[1] === 0x4b &&
      (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07)
    );
  }
  return false;
}

export function validateAttachmentFile(file: Express.Multer.File): string | null {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return `File "${file.originalname}" has an unsupported format. Allowed: PDF, DOC, DOCX, PNG, JPG.`;
  }
  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return `File "${file.originalname}" has an invalid MIME type (${file.mimetype}).`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `File "${file.originalname}" exceeds the 10 MB maximum size limit.`;
  }
  if (file.buffer && !matchesMagicBytes(ext, file.buffer)) {
    return `File "${file.originalname}" contents do not match its ${ext} extension.`;
  }
  return null;
}

export function generateReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `KST-${y}${m}${d}-${rand}`;
}

export function validateEnquiryPayload(
  body: Record<string, unknown>,
  files: Express.Multer.File[]
): { errors: Record<string, string>; data?: ValidatedEnquiry } {
  const errors: Record<string, string> = {};

  // Spam honeypot check
  const honeypot = cleanText(body.companyFax, 100);
  if (honeypot) {
    errors._spam = 'Submission flagged as automated spam.';
    return { errors };
  }

  // Minimum fill duration check if provided by form
  const formStartedAt = Number(body.formStartedAt || 0);
  if (formStartedAt > 0 && Date.now() - formStartedAt < 1200) {
    errors._spam = 'Please take a moment to complete the project enquiry form.';
    return { errors };
  }

  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 160).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const company = cleanText(body.company, 140);
  const country = cleanText(body.country, 100);
  const rawWebsite = cleanText(body.website, 260);
  const projectTypes = parseProjectTypes(body.projectTypes);
  const otherProjectType = cleanText(body.otherProjectType, 160);
  const description = cleanText(body.description, 5000);
  const preferredTechnologies = cleanText(body.preferredTechnologies, 500);
  const requiredFeatures = cleanText(body.requiredFeatures, 1500);
  const rawDesignRef = cleanText(body.designReferences, 400);
  const timeline = cleanText(body.timeline, 120);
  const budget = cleanText(body.budget, 120);
  const priority = cleanText(body.priority, 80);
  const submissionToken = cleanText(body.submissionToken, 128);

  if (fullName.length < 2) errors.fullName = 'Full name is required (at least 2 characters).';
  if (!EMAIL_RE.test(email)) errors.email = 'Please provide a valid email address.';
  if (phone.replace(/[^0-9+()\-\s]/g, '').length < 6) {
    errors.phone = 'Please provide a valid phone number.';
  }
  if (country.length < 2) errors.country = 'Country is required.';
  if (!isValidOptionalUrl(rawWebsite)) {
    errors.website = 'Please enter a valid business website URL.';
  }

  const validTypes = projectTypes.filter((t) =>
    (ALLOWED_PROJECT_TYPES as readonly string[]).includes(t)
  );
  if (validTypes.length === 0) {
    errors.projectTypes = 'Select at least one project type.';
  }
  if (validTypes.includes('Other') && otherProjectType.length < 2) {
    errors.otherProjectType = 'Please specify what you want to build under Other.';
  }

  if (description.length < 20) {
    errors.description = 'Please describe your project idea and expectations (at least 20 characters).';
  }
  if (!isValidOptionalUrl(rawDesignRef)) {
    errors.designReferences = 'Please enter a valid design reference URL.';
  }
  if (!timeline) errors.timeline = 'Please select an expected timeline.';
  if (!budget) errors.budget = 'Please select an estimated budget range.';
  if (!(ALLOWED_PRIORITIES as readonly string[]).includes(priority)) {
    errors.priority = 'Please select a project priority.';
  }

  if (files.length > MAX_FILES_COUNT) {
    errors.attachments = `You can attach up to ${MAX_FILES_COUNT} files per enquiry.`;
  } else {
    for (const file of files) {
      const fileError = validateAttachmentFile(file);
      if (fileError) {
        errors.attachments = fileError;
        break;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors: {},
    data: {
      referenceId: generateReferenceId(),
      fullName,
      email,
      phone,
      company,
      country,
      website: normalizeOptionalUrl(rawWebsite),
      projectTypes: validTypes,
      otherProjectType,
      description,
      preferredTechnologies,
      requiredFeatures,
      designReferences: normalizeOptionalUrl(rawDesignRef),
      timeline,
      budget,
      priority,
      submissionToken,
      attachments: files.map((file) => ({
        originalName: path.basename(file.originalname),
        mimeType: file.mimetype,
        size: file.size,
        buffer: file.buffer,
      })),
    },
  };
}
