import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import multer from 'multer';
import { getServerConfig, hasEmailCredentials, type ServerConfig } from './config';
import { persistEnquiryIfConfigured } from './db';
import {
  EmailConfigurationError,
  sendEnquiryEmail,
  type EmailSender,
} from './emailService';
import {
  MAX_FILE_SIZE_BYTES,
  MAX_FILES_COUNT,
  validateEnquiryPayload,
} from './validation';

export interface CreateAppOptions {
  config?: ServerConfig;
  emailSender?: EmailSender;
  disableRateLimit?: boolean;
}

export function createEnquiryApp(options: CreateAppOptions = {}) {
  const config = options.config ?? getServerConfig();
  const emailSender = options.emailSender ?? sendEnquiryEmail;
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet({ crossOriginResourcePolicy: false }));
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Track recent submission tokens for 10 minutes to prevent duplicate submissions
  const recentTokens = new Map<string, number>();

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_FILE_SIZE_BYTES,
      files: MAX_FILES_COUNT,
    },
  });

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: options.disableRateLimit ? 1000 : 12,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      ok: false,
      error: 'Too many project enquiries sent from this IP. Please try again in a few minutes.',
    },
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      emailConfigured: hasEmailCredentials(config),
      companyEmailSet: Boolean(config.companyEmail),
    });
  });

  app.post(
    '/api/project-enquiries',
    limiter,
    (req: Request, res: Response, next: NextFunction) => {
      upload.array('attachments', MAX_FILES_COUNT)(req, res, (err: unknown) => {
        if (!err) return next();
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
              ok: false,
              error: 'Each attached file must be 10 MB or smaller.',
              fieldErrors: { attachments: 'Each attached file must be 10 MB or smaller.' },
            });
          }
          if (err.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
              ok: false,
              error: `You can attach up to ${MAX_FILES_COUNT} files.`,
              fieldErrors: { attachments: `Maximum ${MAX_FILES_COUNT} files allowed.` },
            });
          }
          return res.status(400).json({ ok: false, error: err.message });
        }
        return next(err);
      });
    },
    async (req: Request, res: Response) => {
      try {
        const files = (req.files as Express.Multer.File[] | undefined) ?? [];
        const body = (req.body ?? {}) as Record<string, unknown>;

        const { errors, data } = validateEnquiryPayload(body, files);
        if (!data || Object.keys(errors).length > 0) {
          return res.status(400).json({
            ok: false,
            error:
              errors._spam ||
              'Please review the highlighted fields before submitting your enquiry.',
            fieldErrors: errors,
          });
        }

        // Prevent duplicate submissions using submissionToken
        const now = Date.now();
        for (const [token, expiresAt] of recentTokens.entries()) {
          if (expiresAt < now) recentTokens.delete(token);
        }
        if (data.submissionToken && recentTokens.has(data.submissionToken)) {
          return res.status(409).json({
            ok: false,
            error: 'This enquiry has already been submitted.',
          });
        }

        // Send email via real email provider
        const emailResult = await emailSender(data, config);

        // Lock token only after confirmed processing
        if (data.submissionToken) {
          recentTokens.set(data.submissionToken, now + 10 * 60 * 1000);
        }

        // Optional MongoDB persistence (non-fatal if DB fails after email succeeded)
        let storedInDb = false;
        try {
          storedInDb = await persistEnquiryIfConfigured(data, emailResult.messageId, config);
        } catch (dbErr) {
          console.error('[enquiry-db] Optional MongoDB insert failed:', dbErr);
        }

        return res.status(201).json({
          ok: true,
          referenceId: data.referenceId,
          provider: emailResult.provider,
          storedInDb,
          message: 'Your idea has been received!',
        });
      } catch (err) {
        if (err instanceof EmailConfigurationError) {
          return res.status(503).json({
            ok: false,
            error: err.message,
          });
        }
        const message =
          err instanceof Error ? err.message : 'Unable to send project enquiry right now.';
        console.error('[enquiry-api] Email delivery failed:', err);
        return res.status(502).json({
          ok: false,
          error: `Email delivery failed: ${message}`,
        });
      }
    }
  );

  return app;
}
