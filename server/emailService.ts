import nodemailer from 'nodemailer';
import type { ServerConfig } from './config';
import type { ValidatedEnquiry } from './validation';

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailConfigurationError';
  }
}

export interface EmailSendResult {
  provider: 'resend' | 'smtp' | 'custom';
  messageId: string;
}

export type EmailSender = (
  enquiry: ValidatedEnquiry,
  config: ServerConfig
) => Promise<EmailSendResult>;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function buildEnquiryEmailPayload(enquiry: ValidatedEnquiry) {
  const projectTypeLabel = enquiry.projectTypes
    .map((type) =>
      type === 'Other' && enquiry.otherProjectType
        ? `Other (${enquiry.otherProjectType})`
        : type
    )
    .join(', ');

  const subject = sanitizeHeaderValue(
    `New Project Enquiry – ${enquiry.fullName} – ${projectTypeLabel}`
  );
  const replyTo = sanitizeHeaderValue(`"${enquiry.fullName.replace(/"/g, '')}" <${enquiry.email}>`);

  const attachmentSummary =
    enquiry.attachments.length > 0
      ? enquiry.attachments
          .map((file) => `- ${file.originalName} (${formatBytes(file.size)})`)
          .join('\n')
      : '- None attached';

  const text = [
    `Reference ID: ${enquiry.referenceId}`,
    '',
    'CLIENT INFORMATION',
    `- Name: ${enquiry.fullName}`,
    `- Email: ${enquiry.email}`,
    `- Phone: ${enquiry.phone}`,
    `- Company: ${enquiry.company || 'Not provided'}`,
    `- Country: ${enquiry.country}`,
    `- Website: ${enquiry.website || 'Not provided'}`,
    '',
    'PROJECT SPECIFICATIONS',
    `- Project Type: ${projectTypeLabel}`,
    `- Required Features: ${enquiry.requiredFeatures || 'Not specified'}`,
    `- Project Description:\n${enquiry.description}`,
    `- Preferred Technologies: ${enquiry.preferredTechnologies || 'Open / Studio recommendation'}`,
    `- Design References: ${enquiry.designReferences || 'Not provided'}`,
    `- Estimated Budget: ${enquiry.budget}`,
    `- Expected Timeline: ${enquiry.timeline}`,
    `- Priority: ${enquiry.priority}`,
    '',
    'ATTACHMENTS',
    attachmentSummary,
  ].join('\n');

  const html = `
  <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#050505; color:#ffffff; padding:32px;">
    <div style="max-width:680px; margin:0 auto; border:1px solid #182b18; background:#101010; padding:28px; border-radius:4px;">
      <p style="margin:0 0 8px; font-family:monospace; font-size:12px; letter-spacing:0.12em; color:#39FF14;">
        NEW PROJECT ENQUIRY · ${escapeHtml(enquiry.referenceId)}
      </p>
      <h1 style="margin:0 0 24px; font-size:22px; font-weight:600; color:#ffffff;">
        ${escapeHtml(enquiry.fullName)} — ${escapeHtml(projectTypeLabel)}
      </h1>

      <h2 style="margin:24px 0 10px; font-family:monospace; font-size:12px; letter-spacing:0.12em; color:#7CFF00; border-bottom:1px solid #182b18; padding-bottom:6px;">
        CLIENT INFORMATION
      </h2>
      <table style="width:100%; border-collapse:collapse; font-size:14px; color:#e5ece5;">
        <tr><td style="padding:5px 0; color:#a6b7a6; width:160px;">Name</td><td>${escapeHtml(enquiry.fullName)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Email</td><td><a href="mailto:${escapeHtml(enquiry.email)}" style="color:#39FF14;">${escapeHtml(enquiry.email)}</a></td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Phone</td><td>${escapeHtml(enquiry.phone)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Company</td><td>${escapeHtml(enquiry.company || 'Not provided')}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Country</td><td>${escapeHtml(enquiry.country)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Website</td><td>${escapeHtml(enquiry.website || 'Not provided')}</td></tr>
      </table>

      <h2 style="margin:24px 0 10px; font-family:monospace; font-size:12px; letter-spacing:0.12em; color:#7CFF00; border-bottom:1px solid #182b18; padding-bottom:6px;">
        PROJECT SPECIFICATIONS
      </h2>
      <table style="width:100%; border-collapse:collapse; font-size:14px; color:#e5ece5;">
        <tr><td style="padding:5px 0; color:#a6b7a6; width:160px;">Project Type</td><td>${escapeHtml(projectTypeLabel)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Priority</td><td style="color:#39FF14; font-weight:600;">${escapeHtml(enquiry.priority)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Estimated Budget</td><td>${escapeHtml(enquiry.budget)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Expected Timeline</td><td>${escapeHtml(enquiry.timeline)}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Preferred Tech</td><td>${escapeHtml(enquiry.preferredTechnologies || 'Open / Studio recommendation')}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Required Features</td><td>${escapeHtml(enquiry.requiredFeatures || 'Not specified')}</td></tr>
        <tr><td style="padding:5px 0; color:#a6b7a6;">Design References</td><td>${escapeHtml(enquiry.designReferences || 'Not provided')}</td></tr>
      </table>

      <div style="margin-top:16px; padding:14px; background:#050505; border:1px solid #182b18; border-radius:4px;">
        <p style="margin:0 0 6px; font-family:monospace; font-size:11px; color:#a6b7a6;">PROJECT DESCRIPTION</p>
        <p style="margin:0; font-size:14px; line-height:1.6; color:#ffffff; white-space:pre-wrap;">${escapeHtml(enquiry.description)}</p>
      </div>

      <h2 style="margin:24px 0 10px; font-family:monospace; font-size:12px; letter-spacing:0.12em; color:#7CFF00; border-bottom:1px solid #182b18; padding-bottom:6px;">
        ATTACHMENTS (${enquiry.attachments.length})
      </h2>
      <p style="margin:0; font-size:13.5px; color:#e5ece5; white-space:pre-line;">${escapeHtml(attachmentSummary)}</p>
    </div>
  </div>`;

  return { subject, replyTo, text, html };
}

export async function sendEnquiryEmail(
  enquiry: ValidatedEnquiry,
  config: ServerConfig
): Promise<EmailSendResult> {
  if (!config.companyEmail) {
    throw new EmailConfigurationError(
      'COMPANY_EMAIL environment variable is not configured on the server.'
    );
  }

  const { subject, replyTo, text, html } = buildEnquiryEmailPayload(enquiry);

  // 1. Prefer Resend API if RESEND_API_KEY is configured
  if (config.resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.resendFromEmail,
        to: [config.companyEmail],
        reply_to: replyTo,
        subject,
        text,
        html,
        attachments: enquiry.attachments.map((file) => ({
          filename: file.originalName,
          content: file.buffer.toString('base64'),
        })),
      }),
    });

    const result = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!response.ok || !result.id) {
      throw new Error(result.message || `Resend delivery failed with status ${response.status}.`);
    }

    return { provider: 'resend', messageId: result.id };
  }

  // 2. Fallback to SMTP via Nodemailer
  if (config.smtpUser && config.smtpPass) {
    const host =
      config.smtpHost ||
      (config.smtpUser.toLowerCase().endsWith('@gmail.com') ? 'smtp.gmail.com' : '');

    if (!host) {
      throw new EmailConfigurationError('SMTP_HOST is required when using SMTP credentials.');
    }

    const transporter = nodemailer.createTransport({
      host,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: config.smtpFromEmail || `"Kestrel Enquiries" <${config.smtpUser}>`,
      to: config.companyEmail,
      replyTo,
      subject,
      text,
      html,
      attachments: enquiry.attachments.map((file) => ({
        filename: file.originalName,
        content: file.buffer,
        contentType: file.mimeType,
      })),
    });

    return { provider: 'smtp', messageId: info.messageId };
  }

  // 3. Do NOT simulate delivery when unconfigured
  throw new EmailConfigurationError(
    'Email delivery is not configured. Set RESEND_API_KEY or SMTP_USER and SMTP_PASS in .env.'
  );
}
