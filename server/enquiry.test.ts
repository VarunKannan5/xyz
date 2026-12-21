import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createEnquiryApp } from './app';
import type { ServerConfig } from './config';
import { buildEnquiryEmailPayload } from './emailService';
import type { ValidatedEnquiry } from './validation';

const BASE_CONFIG: ServerConfig = {
  port: 0,
  companyEmail: 'varun13926@gmail.com',
  resendApiKey: '',
  resendFromEmail: 'Kestrel <onboarding@resend.dev>',
  smtpHost: '',
  smtpPort: 465,
  smtpSecure: true,
  smtpUser: '',
  smtpPass: '',
  smtpFromEmail: '',
  mongodbUri: '',
  mongodbDb: 'test',
};

function startTestServer(app: ReturnType<typeof createEnquiryApp>) {
  return new Promise<{ url: string; close: () => Promise<void> }>((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') throw new Error('Invalid address');
      resolve({
        url: `http://127.0.0.1:${addr.port}`,
        close: () => new Promise<void>((res) => server.close(() => res())),
      });
    });
  });
}

function buildValidFormData(token = `tok-${Date.now()}-${Math.random()}`) {
  const fd = new FormData();
  fd.append('fullName', 'Maya Lin');
  fd.append('email', 'maya.lin@example.com');
  fd.append('phone', '+1 415 555 0144');
  fd.append('company', 'Horizon Robotics');
  fd.append('country', 'United States');
  fd.append('website', 'https://horizon.example.com');
  fd.append('projectTypes', JSON.stringify(['Web Application', 'AI / Machine Learning Application']));
  fd.append(
    'description',
    'We need an operations portal with role-based dashboards and citation-backed AI workflow tools.'
  );
  fd.append('preferredTechnologies', 'React, TypeScript, Node.js');
  fd.append('requiredFeatures', 'Authentication & Roles, AI Copilot / RAG');
  fd.append('designReferences', 'https://linear.app');
  fd.append('timeline', '1 – 2 Months');
  fd.append('budget', '$35k – $75k');
  fd.append('priority', 'Within 1 Month');
  fd.append('formStartedAt', String(Date.now() - 5000));
  fd.append('submissionToken', token);
  return fd;
}

test('returns 503 when email credentials are not configured (never simulates success)', async () => {
  const app = createEnquiryApp({ config: BASE_CONFIG, disableRateLimit: true });
  const srv = await startTestServer(app);
  try {
    const res = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: buildValidFormData(),
    });
    const body = (await res.json()) as { ok: boolean; error: string };
    assert.equal(res.status, 503);
    assert.equal(body.ok, false);
    assert.match(body.error, /not configured/i);
  } finally {
    await srv.close();
  }
});

test('validates missing required fields, spam honeypot, and bad attachments', async () => {
  const app = createEnquiryApp({
    config: BASE_CONFIG,
    disableRateLimit: true,
    emailSender: async () => ({ provider: 'custom', messageId: 'msg-1' }),
  });
  const srv = await startTestServer(app);
  try {
    // 1. Missing required fields
    const emptyRes = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: new FormData(),
    });
    const emptyBody = (await emptyRes.json()) as {
      ok: boolean;
      fieldErrors: Record<string, string>;
    };
    assert.equal(emptyRes.status, 400);
    assert.equal(emptyBody.ok, false);
    assert.ok(emptyBody.fieldErrors.fullName);
    assert.ok(emptyBody.fieldErrors.email);
    assert.ok(emptyBody.fieldErrors.projectTypes);

    // 2. Spam honeypot filled
    const spamFd = buildValidFormData();
    spamFd.set('companyFax', 'bot-filled');
    const spamRes = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: spamFd,
    });
    assert.equal(spamRes.status, 400);

    // 3. Invalid disguised PDF attachment (wrong magic bytes)
    const badFileFd = buildValidFormData();
    badFileFd.append(
      'attachments',
      new Blob(['not-a-real-pdf'], { type: 'application/pdf' }),
      'fake.pdf'
    );
    const badFileRes = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: badFileFd,
    });
    const badFileBody = (await badFileRes.json()) as {
      ok: boolean;
      fieldErrors?: Record<string, string>;
    };
    assert.equal(badFileRes.status, 400);
    assert.match(badFileBody.fieldErrors?.attachments || '', /do not match/i);
  } finally {
    await srv.close();
  }
});

test('delivers multipart enquiry with valid PDF, formats subject/Reply-To, and blocks duplicate token', async () => {
  let capturedEnquiry: ValidatedEnquiry | null = null;
  const app = createEnquiryApp({
    config: BASE_CONFIG,
    disableRateLimit: true,
    emailSender: async (enquiry) => {
      capturedEnquiry = enquiry;
      return { provider: 'custom', messageId: 'msg-test-123' };
    },
  });
  const srv = await startTestServer(app);
  try {
    const token = 'unique-token-abc';
    const fd = buildValidFormData(token);
    fd.append(
      'attachments',
      new Blob(['%PDF-1.4\n1 0 obj\n<<>>\nendobj\n'], { type: 'application/pdf' }),
      'requirements.pdf'
    );

    const res = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: fd,
    });
    const body = (await res.json()) as { ok: boolean; referenceId: string };
    assert.equal(res.status, 201);
    assert.equal(body.ok, true);
    assert.match(body.referenceId, /^KST-\d{6}-[A-F0-9]{6}$/);
    assert.ok(capturedEnquiry);
    assert.equal(capturedEnquiry.attachments.length, 1);
    assert.equal(capturedEnquiry.attachments[0].originalName, 'requirements.pdf');

    const formatted = buildEnquiryEmailPayload(capturedEnquiry);
    assert.equal(
      formatted.subject,
      'New Project Enquiry – Maya Lin – Web Application, AI / Machine Learning Application'
    );
    assert.equal(formatted.replyTo, '"Maya Lin" <maya.lin@example.com>');
    assert.match(formatted.text, /CLIENT INFORMATION/);
    assert.match(formatted.text, /PROJECT SPECIFICATIONS/);
    assert.match(formatted.text, /ATTACHMENTS/);
    assert.match(formatted.text, /requirements\.pdf/);

    // Duplicate submission token rejected with 409
    const dupRes = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: buildValidFormData(token),
    });
    assert.equal(dupRes.status, 409);
  } finally {
    await srv.close();
  }
});

test('returns 502 error if email provider rejects delivery', async () => {
  const app = createEnquiryApp({
    config: BASE_CONFIG,
    disableRateLimit: true,
    emailSender: async () => {
      throw new Error('SMTP authentication failed');
    },
  });
  const srv = await startTestServer(app);
  try {
    const res = await fetch(`${srv.url}/api/project-enquiries`, {
      method: 'POST',
      body: buildValidFormData(),
    });
    const body = (await res.json()) as { ok: boolean; error: string };
    assert.equal(res.status, 502);
    assert.equal(body.ok, false);
    assert.match(body.error, /SMTP authentication failed/);
  } finally {
    await srv.close();
  }
});
