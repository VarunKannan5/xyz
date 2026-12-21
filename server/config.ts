import dotenv from 'dotenv';

dotenv.config();

export interface ServerConfig {
  port: number;
  companyEmail: string;
  resendApiKey: string;
  resendFromEmail: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  smtpFromEmail: string;
  mongodbUri: string;
  mongodbDb: string;
}

export function getServerConfig(): ServerConfig {
  return {
    port: Number(process.env.PORT || 3001),
    companyEmail: (process.env.COMPANY_EMAIL || '').trim(),
    resendApiKey: (process.env.RESEND_API_KEY || '').trim(),
    resendFromEmail: (
      process.env.RESEND_FROM_EMAIL || 'Kestrel Studio <onboarding@resend.dev>'
    ).trim(),
    smtpHost: (process.env.SMTP_HOST || '').trim(),
    smtpPort: Number(process.env.SMTP_PORT || 465),
    smtpSecure: (process.env.SMTP_SECURE || 'true').toLowerCase() === 'true',
    smtpUser: (process.env.SMTP_USER || '').trim(),
    smtpPass: (process.env.SMTP_PASS || '').trim(),
    smtpFromEmail: (process.env.SMTP_FROM_EMAIL || '').trim(),
    mongodbUri: (process.env.MONGODB_URI || '').trim(),
    mongodbDb: (process.env.MONGODB_DB || 'kestrel_portfolio').trim(),
  };
}

export function hasEmailCredentials(config: ServerConfig): boolean {
  const hasResend = Boolean(config.resendApiKey);
  const hasSmtp = Boolean(config.smtpUser && config.smtpPass);
  return Boolean(config.companyEmail && (hasResend || hasSmtp));
}
