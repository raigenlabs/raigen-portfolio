import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import {
  validateAndSendBookingEmail,
  validateAndSendReviewEmail,
} from './server/resendService.ts';

dotenv.config({ path: '.env.local' });
dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

function extractClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function extractWebsiteSource(req: Request): string | undefined {
  const origin = req.headers.origin;
  if (typeof origin === 'string' && origin.trim()) return origin.trim();
  const referer = req.headers.referer;
  if (typeof referer === 'string' && referer.trim()) return referer.trim();
  return undefined;
}

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(express.json({ limit: '16kb' }));

  // Handle malformed JSON or oversized body errors cleanly as JSON
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object') {
      const e = err as { type?: string; status?: number };
      if (e.type === 'entity.too.large' || e.status === 413) {
        res.status(413).json({
          ok: false,
          code: 'PAYLOAD_TOO_LARGE',
          error: 'Submission exceeds maximum allowed payload size.',
        });
        return;
      }
      if (e.type === 'entity.parse.failed' || e.status === 400) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_JSON',
          error: 'Malformed JSON request body.',
        });
        return;
      }
    }
    next(err);
  });

  app.post('/api/book-meeting', async (req: Request, res: Response) => {
    try {
      const result = await validateAndSendBookingEmail(req.body, {
        ip: extractClientIp(req),
        websiteSource: extractWebsiteSource(req),
      });

      if (!result.ok && result.retryAfterSeconds) {
        res.setHeader('Retry-After', String(result.retryAfterSeconds));
      }

      res.status(result.status).json(result);
    } catch {
      res.status(500).json({
        ok: false,
        code: 'INTERNAL_SERVER_ERROR',
        error: 'An unexpected server error occurred. Please try again.',
      });
    }
  });

  app.all('/api/book-meeting', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Method not allowed. Use POST.',
    });
  });

  app.post('/api/website-review', async (req: Request, res: Response) => {
    try {
      const result = await validateAndSendReviewEmail(req.body, {
        ip: extractClientIp(req),
        websiteSource: extractWebsiteSource(req),
      });

      if (!result.ok && result.retryAfterSeconds) {
        res.setHeader('Retry-After', String(result.retryAfterSeconds));
      }

      res.status(result.status).json(result);
    } catch {
      res.status(500).json({
        ok: false,
        code: 'INTERNAL_SERVER_ERROR',
        error: 'An unexpected server error occurred. Please try again.',
      });
    }
  });

  app.all('/api/website-review', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Method not allowed. Use POST.',
    });
  });

  return app;
}

async function startServer() {
  const app = createApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

// Start HTTP listener when run directly (skip if imported by tests)
const isEntryPoint =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(import.meta.filename);

if (isEntryPoint) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
