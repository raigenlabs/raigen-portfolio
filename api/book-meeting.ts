import type { IncomingMessage, ServerResponse } from 'node:http';
import { validateAndSendBookingEmail } from '../server/resendService.ts';

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

const MAX_RAW_BYTES = 16 * 1024;

function readJsonBody(req: VercelLikeRequest): Promise<{ ok: true; body: unknown } | { ok: false; status: number; code: string; error: string }> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return Promise.resolve({ ok: true, body: JSON.parse(req.body) });
      } catch {
        return Promise.resolve({
          ok: false,
          status: 400,
          code: 'INVALID_JSON',
          error: 'Malformed JSON request body.',
        });
      }
    }
    return Promise.resolve({ ok: true, body: req.body });
  }

  return new Promise((resolve) => {
    let totalBytes = 0;
    const chunks: Buffer[] = [];
    let settled = false;

    req.on('data', (chunk: Buffer) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_RAW_BYTES) {
        settled = true;
        resolve({
          ok: false,
          status: 413,
          code: 'PAYLOAD_TOO_LARGE',
          error: 'Submission exceeds maximum allowed payload size.',
        });
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({ ok: true, body: {} });
        return;
      }
      try {
        resolve({ ok: true, body: JSON.parse(raw) });
      } catch {
        resolve({
          ok: false,
          status: 400,
          code: 'INVALID_JSON',
          error: 'Malformed JSON request body.',
        });
      }
    });

    req.on('error', () => {
      if (settled) return;
      settled = true;
      resolve({
        ok: false,
        status: 400,
        code: 'REQUEST_READ_ERROR',
        error: 'Failed to read request body.',
      });
    });
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: VercelLikeRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Method not allowed. Use POST.',
    });
    return;
  }

  try {
    const parsed = await readJsonBody(req);
    if (!parsed.ok) {
      sendJson(res, parsed.status, {
        ok: false,
        code: parsed.code,
        error: parsed.error,
      });
      return;
    }

    const forwarded = req.headers['x-forwarded-for'];
    const ip =
      typeof forwarded === 'string' && forwarded.trim()
        ? forwarded.split(',')[0].trim()
        : req.socket?.remoteAddress || 'unknown';

    const originHeader = req.headers.origin;
    const refererHeader = req.headers.referer;
    const websiteSource =
      typeof originHeader === 'string' && originHeader.trim()
        ? originHeader.trim()
        : typeof refererHeader === 'string' && refererHeader.trim()
        ? refererHeader.trim()
        : undefined;

    const result = await validateAndSendBookingEmail(parsed.body, { ip, websiteSource });

    if (!result.ok && result.retryAfterSeconds) {
      res.setHeader('Retry-After', String(result.retryAfterSeconds));
    }

    sendJson(res, result.status, result);
  } catch {
    sendJson(res, 500, {
      ok: false,
      code: 'INTERNAL_SERVER_ERROR',
      error: 'An unexpected server error occurred. Please try again.',
    });
  }
}
