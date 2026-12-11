import crypto from 'node:crypto';
import { Resend } from 'resend';

export interface ServiceSuccess {
  ok: true;
  status: number;
  id: string;
  reference: string;
  submittedAt: string;
  message: string;
}

export interface ServiceError {
  ok: false;
  status: number;
  code: string;
  error: string;
  retryAfterSeconds?: number;
}

export type ServiceResult = ServiceSuccess | ServiceError;

export interface RequestMeta {
  ip: string;
  websiteSource?: string;
}

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEFAULT_FROM_EMAIL = 'raigen. Bookings <onboarding@resend.dev>';

const rateLimitStore = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@"',;<>\\]+@[^\s@"',;<>\\]+\.[^\s@"',;<>\\]{2,}$/;

function stripWrappingQuotes(value: string | undefined): string {
  let cleaned = (value || '').trim();
  while (
    cleaned.length >= 2 &&
    ((cleaned.startsWith('"') && cleaned.endsWith('"')) ||
      (cleaned.startsWith("'") && cleaned.endsWith("'")))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

function normalizeFromEmail(rawValue: string | undefined):
  | { ok: true; fromEmail: string }
  | ServiceError {
  const cleaned = stripWrappingQuotes(rawValue);
  if (!cleaned) {
    return { ok: true, fromEmail: DEFAULT_FROM_EMAIL };
  }

  if (EMAIL_REGEX.test(cleaned)) {
    return { ok: true, fromEmail: cleaned };
  }

  const angleMatch = cleaned.match(/^(.*)<([^<>]+)>$/);
  if (angleMatch) {
    const rawName = stripWrappingQuotes(angleMatch[1]).replace(/[\r\n]+/g, ' ').trim();
    const addr = stripWrappingQuotes(angleMatch[2]);
    if (EMAIL_REGEX.test(addr)) {
      return {
        ok: true,
        fromEmail: rawName ? `${rawName} <${addr}>` : addr,
      };
    }
  }

  return {
    ok: false,
    status: 503,
    code: 'INVALID_FROM_EMAIL',
    error:
      'Invalid BOOKING_FROM_EMAIL configuration on server. Use an email like "bookings@yourdomain.com" or "Brand Name <bookings@yourdomain.com>" without extra outer quotes.',
  };
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().slice(0, maxLength);
}

function hasExcessiveLinks(text: string): boolean {
  const matches = text.match(/https?:\/\//gi);
  return Boolean(matches && matches.length > 3);
}

export function generateReference(prefix: 'BK' | 'RV'): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export function checkRateLimit(clientIp: string): { allowed: boolean; retryAfterSeconds: number } {
  const key = (clientIp || 'unknown').trim() || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 1000) {
    for (const [k, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(k);
      } else {
        rateLimitStore.set(k, recent);
      }
    }
  }

  const existing = (rateLimitStore.get(key) || []).filter((t) => t > windowStart);
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(key, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  rateLimitStore.set(key, existing);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitForTests(): void {
  rateLimitStore.clear();
}

function getResendConfig(): {
  ok: true;
  apiKey: string;
  toEmail: string;
  fromEmail: string;
} | ServiceError {
  const apiKey = stripWrappingQuotes(process.env.RESEND_API_KEY);
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      code: 'MISSING_API_KEY',
      error: 'Email delivery is not configured yet. Please set RESEND_API_KEY on the server.',
    };
  }

  const toEmail = stripWrappingQuotes(process.env.BOOKING_NOTIFICATION_EMAIL);
  if (!toEmail || !EMAIL_REGEX.test(toEmail)) {
    return {
      ok: false,
      status: 503,
      code: 'MISSING_NOTIFICATION_EMAIL',
      error: 'Booking notification recipient is not configured. Please set a valid BOOKING_NOTIFICATION_EMAIL on the server.',
    };
  }

  const normalizedFrom = normalizeFromEmail(process.env.BOOKING_FROM_EMAIL);
  if (!normalizedFrom.ok) {
    return normalizedFrom;
  }

  return {
    ok: true,
    apiKey,
    toEmail,
    fromEmail: normalizedFrom.fromEmail,
  };
}

function validatePayloadObject(body: unknown): { ok: true; data: Record<string, unknown> } | ServiceError {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_PAYLOAD',
      error: 'Invalid request payload. Expected a JSON object.',
    };
  }

  const serializedBytes = Buffer.byteLength(JSON.stringify(body), 'utf8');
  if (serializedBytes > MAX_BODY_BYTES) {
    return {
      ok: false,
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      error: 'Submission exceeds maximum allowed payload size.',
    };
  }

  return { ok: true, data: body as Record<string, unknown> };
}

function splitDateAndTime(selectedDate: string, explicitDate?: string, explicitTime?: string): {
  meetingDate: string;
  preferredTime: string;
} {
  if (explicitDate || explicitTime) {
    return {
      meetingDate: explicitDate || selectedDate,
      preferredTime: explicitTime || 'Not specified',
    };
  }

  const commaIndex = selectedDate.indexOf(',');
  if (commaIndex !== -1) {
    const datePart = selectedDate.slice(0, commaIndex).trim();
    const timePart = selectedDate.slice(commaIndex + 1).trim();
    return {
      meetingDate: datePart || selectedDate,
      preferredTime: timePart || selectedDate,
    };
  }

  return {
    meetingDate: selectedDate,
    preferredTime: selectedDate,
  };
}

function mapResendError(err: unknown): ServiceError {
  const errObj = (err && typeof err === 'object' ? err : {}) as {
    statusCode?: number;
    name?: string;
    message?: string;
  };
  const statusCode = typeof errObj.statusCode === 'number' ? errObj.statusCode : 502;
  const rawMessage = typeof errObj.message === 'string' ? errObj.message : '';
  const lower = rawMessage.toLowerCase();

  console.warn('[resend] email delivery failed', {
    statusCode,
    name: errObj.name || 'ResendError',
    message: rawMessage.slice(0, 300),
  });

  if (statusCode === 401 || lower.includes('api key is invalid') || lower.includes('unauthorized')) {
    return {
      ok: false,
      status: 502,
      code: 'INVALID_EMAIL_CREDENTIALS',
      error: 'Email delivery credentials were rejected by the mail provider. Please verify RESEND_API_KEY.',
    };
  }

  if (
    (statusCode === 403 || statusCode === 422) &&
    (lower.includes('domain') || lower.includes('verify') || lower.includes('testing emails'))
  ) {
    return {
      ok: false,
      status: 502,
      code: 'SENDER_NOT_VERIFIED',
      error: 'Sender domain is not verified in Resend. Verify your domain in Resend or clear BOOKING_FROM_EMAIL to use onboarding@resend.dev for testing.',
    };
  }

  if (statusCode === 429 || lower.includes('rate limit')) {
    return {
      ok: false,
      status: 429,
      code: 'PROVIDER_RATE_LIMITED',
      error: 'The email service is temporarily busy. Please wait a moment and try again.',
    };
  }

  if (statusCode === 422 || statusCode === 400) {
    if (lower.includes('from')) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_FROM_ADDRESS',
        error: 'Resend rejected the sender address (BOOKING_FROM_EMAIL). Use an email on your verified domain like "bookings@yourdomain.com" or "Brand Name <bookings@yourdomain.com>".',
      };
    }

    if (lower.includes('to')) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_RECIPIENT_ADDRESS',
        error: 'Resend rejected the notification recipient address (BOOKING_NOTIFICATION_EMAIL). Verify it is a plain, valid email address.',
      };
    }

    if (lower.includes('reply_to') || lower.includes('reply-to')) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_REPLY_TO_ADDRESS',
        error: 'Please enter a valid email address and try again.',
      };
    }

    return {
      ok: false,
      status: 400,
      code: 'EMAIL_VALIDATION_ERROR',
      error: 'Could not send email due to invalid sender or recipient address configuration.',
    };
  }

  return {
    ok: false,
    status: 502,
    code: 'EMAIL_DELIVERY_FAILED',
    error: 'Unable to deliver your request right now. Please try again in a moment.',
  };
}

export async function validateAndSendBookingEmail(
  rawBody: unknown,
  meta: RequestMeta,
  resendClientFactory?: (apiKey: string) => Resend
): Promise<ServiceResult> {
  const rate = checkRateLimit(meta.ip);
  if (!rate.allowed) {
    return {
      ok: false,
      status: 429,
      code: 'RATE_LIMITED',
      error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      retryAfterSeconds: rate.retryAfterSeconds,
    };
  }

  const parsed = validatePayloadObject(rawBody);
  if (!parsed.ok) return parsed;
  const payload = parsed.data;

  const honeypot = sanitizeSingleLine(payload.companyWebsite, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      status: 400,
      code: 'SPAM_DETECTED',
      error: 'Submission rejected by spam protection.',
    };
  }

  const name = sanitizeSingleLine(payload.name, 100);
  const email = sanitizeSingleLine(payload.email, 254).toLowerCase();
  const phone = sanitizeSingleLine(payload.phone, 40);
  const projectType = sanitizeSingleLine(payload.projectType, 120);
  const selectedDate = sanitizeSingleLine(payload.selectedDate, 120);
  const explicitDate = sanitizeSingleLine(payload.meetingDate, 80);
  const explicitTime = sanitizeSingleLine(payload.preferredTime, 80);
  const duration = sanitizeSingleLine(payload.duration, 60) || '30 minutes';
  const projectGoal = sanitizeMultiLine(payload.projectGoal, 2000);
  const websiteSource =
    sanitizeSingleLine(payload.websiteSource, 200) ||
    sanitizeSingleLine(meta.websiteSource, 200) ||
    'Portfolio Website (Book Strategy Call)';

  if (!name || name.length < 2) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_NAME',
      error: 'Please provide your full name (at least 2 characters).',
    };
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_EMAIL',
      error: 'Please provide a valid work email address.',
    };
  }

  if (!projectType) {
    return {
      ok: false,
      status: 400,
      code: 'MISSING_PROJECT_TYPE',
      error: 'Please select a project engagement type.',
    };
  }

  if (!selectedDate && !explicitDate) {
    return {
      ok: false,
      status: 400,
      code: 'MISSING_TIME_SLOT',
      error: 'Please select a convenient meeting time slot.',
    };
  }

  if (projectGoal && hasExcessiveLinks(projectGoal)) {
    return {
      ok: false,
      status: 400,
      code: 'SPAM_CONTENT',
      error: 'Please remove excessive external links from your message.',
    };
  }

  const config = getResendConfig();
  if (!config.ok) return config;

  const bookingReference = generateReference('BK');
  const now = new Date();
  const submittedAt = now.toISOString();
  const readableTimestamp = now.toUTCString();
  const { meetingDate, preferredTime } = splitDateAndTime(selectedDate || explicitDate, explicitDate, explicitTime);

  const clientMessageDisplay = projectGoal || 'No overview provided';

  const textLines = [
    'NEW CLIENT MEETING REQUEST',
    '',
    'CLIENT DETAILS',
    `- Full Name: ${name}`,
    `- Email Address: ${email}`,
    ...(phone ? [`- Phone Number: ${phone}`] : []),
    '',
    'MEETING DETAILS',
    `- Meeting Date: ${meetingDate}`,
    `- Preferred Time: ${preferredTime}`,
    `- Meeting Duration: ${duration}`,
    `- Meeting Purpose: ${projectType}`,
    '',
    'ADDITIONAL INFORMATION',
    `- Client Message: ${clientMessageDisplay}`,
    '',
    'BOOKING INFORMATION',
    `- Booking Reference: ${bookingReference}`,
    `- Submission Timestamp: ${readableTimestamp} (${submittedAt})`,
    `- Website Source: ${websiteSource}`,
  ];

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FBFAF9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#29333D;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #EFEEED;border-radius:20px;overflow:hidden;">
      <div style="background:#2F6FAE;padding:24px 28px;color:#FFFFFF;">
        <p style="margin:0 0 6px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;">New Client Meeting Request</p>
        <h1 style="margin:0;font-size:22px;font-weight:700;">NEW MEETING BOOKING &ndash; ${escapeHtml(name)}</h1>
      </div>

      <div style="padding:28px;line-height:1.6;font-size:14px;">
        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#285B8D;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Client Details</h2>
        <ul style="margin:0 0 22px 0;padding-left:18px;">
          <li><strong>Full Name:</strong> ${escapeHtml(name)}</li>
          <li><strong>Email Address:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#2F6FAE;">${escapeHtml(email)}</a></li>
          ${phone ? `<li><strong>Phone Number:</strong> ${escapeHtml(phone)}</li>` : ''}
        </ul>

        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#285B8D;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Meeting Details</h2>
        <ul style="margin:0 0 22px 0;padding-left:18px;">
          <li><strong>Meeting Date:</strong> ${escapeHtml(meetingDate)}</li>
          <li><strong>Preferred Time:</strong> ${escapeHtml(preferredTime)}</li>
          <li><strong>Meeting Duration:</strong> ${escapeHtml(duration)}</li>
          <li><strong>Meeting Purpose:</strong> ${escapeHtml(projectType)}</li>
        </ul>

        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#285B8D;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Additional Information</h2>
        <p style="margin:0 0 22px 0;padding:12px 14px;background:#F4F8FC;border-radius:10px;white-space:pre-wrap;">${escapeHtml(clientMessageDisplay)}</p>

        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#7D8790;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Booking Information</h2>
        <ul style="margin:0;padding-left:18px;color:#505B65;font-size:13px;">
          <li><strong>Booking Reference:</strong> ${escapeHtml(bookingReference)}</li>
          <li><strong>Submission Timestamp:</strong> ${escapeHtml(readableTimestamp)} (${escapeHtml(submittedAt)})</li>
          <li><strong>Website Source:</strong> ${escapeHtml(websiteSource)}</li>
        </ul>
      </div>
    </div>
  </body>
</html>`.trim();

  try {
    const resend = resendClientFactory ? resendClientFactory(config.apiKey) : new Resend(config.apiKey);
    const { data, error } = await resend.emails.send({
      from: config.fromEmail,
      to: [config.toEmail],
      replyTo: email,
      subject: `NEW MEETING BOOKING – ${name}`,
      html,
      text: textLines.join('\n'),
    });

    if (error) {
      return mapResendError(error);
    }

    if (!data?.id) {
      return {
        ok: false,
        status: 502,
        code: 'NO_DELIVERY_ID',
        error: 'Email provider did not confirm message acceptance. Please try again.',
      };
    }

    return {
      ok: true,
      status: 200,
      id: data.id,
      reference: bookingReference,
      submittedAt,
      message: 'Strategy call request delivered.',
    };
  } catch (err) {
    return mapResendError(err);
  }
}

export async function validateAndSendReviewEmail(
  rawBody: unknown,
  meta: RequestMeta,
  resendClientFactory?: (apiKey: string) => Resend
): Promise<ServiceResult> {
  const rate = checkRateLimit(meta.ip);
  if (!rate.allowed) {
    return {
      ok: false,
      status: 429,
      code: 'RATE_LIMITED',
      error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      retryAfterSeconds: rate.retryAfterSeconds,
    };
  }

  const parsed = validatePayloadObject(rawBody);
  if (!parsed.ok) return parsed;
  const payload = parsed.data;

  const honeypot = sanitizeSingleLine(payload.companyWebsite, 200);
  if (honeypot.length > 0) {
    return {
      ok: false,
      status: 400,
      code: 'SPAM_DETECTED',
      error: 'Submission rejected by spam protection.',
    };
  }

  const rawUrl = sanitizeSingleLine(payload.websiteUrl, 300);
  const email = sanitizeSingleLine(payload.workEmail, 254).toLowerCase();
  const primaryFocus = sanitizeSingleLine(payload.primaryFocus, 200);
  const websiteSource =
    sanitizeSingleLine(payload.websiteSource, 200) ||
    sanitizeSingleLine(meta.websiteSource, 200) ||
    'Portfolio Website (Free Review Form)';

  if (!rawUrl) {
    return {
      ok: false,
      status: 400,
      code: 'MISSING_WEBSITE_URL',
      error: 'Please enter a valid website URL.',
    };
  }

  const candidateUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
  let normalizedUrl = candidateUrl;
  try {
    const u = new URL(candidateUrl);
    if ((u.protocol !== 'http:' && u.protocol !== 'https:') || !u.hostname.includes('.')) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_WEBSITE_URL',
        error: 'Please enter a valid domain name (e.g. yourstartup.com).',
      };
    }
    normalizedUrl = u.toString();
  } catch {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_WEBSITE_URL',
      error: 'Please enter a valid website URL (e.g. yourstartup.com).',
    };
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_EMAIL',
      error: 'Please provide a valid email address.',
    };
  }

  if (!primaryFocus) {
    return {
      ok: false,
      status: 400,
      code: 'MISSING_FOCUS',
      error: 'Please select your primary website concern.',
    };
  }

  const config = getResendConfig();
  if (!config.ok) return config;

  const reviewReference = generateReference('RV');
  const now = new Date();
  const submittedAt = now.toISOString();
  const readableTimestamp = now.toUTCString();
  const hostnameLabel = new URL(normalizedUrl).hostname;

  const textLines = [
    'NEW FREE WEBSITE REVIEW REQUEST',
    '',
    'REQUEST DETAILS',
    `- Website URL: ${normalizedUrl}`,
    `- Email Address: ${email}`,
    `- Primary Concern: ${primaryFocus}`,
    '',
    'SUBMISSION INFORMATION',
    `- Review Reference: ${reviewReference}`,
    `- Submission Timestamp: ${readableTimestamp} (${submittedAt})`,
    `- Website Source: ${websiteSource}`,
  ];

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FBFAF9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#29333D;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #EFEEED;border-radius:20px;overflow:hidden;">
      <div style="background:#2F6FAE;padding:24px 28px;color:#FFFFFF;">
        <p style="margin:0 0 6px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;">New Free Website Review Request</p>
        <h1 style="margin:0;font-size:22px;font-weight:700;">WEBSITE REVIEW &ndash; ${escapeHtml(hostnameLabel)}</h1>
      </div>

      <div style="padding:28px;line-height:1.6;font-size:14px;">
        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#285B8D;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Request Details</h2>
        <ul style="margin:0 0 22px 0;padding-left:18px;">
          <li><strong>Website URL:</strong> <a href="${escapeHtml(normalizedUrl)}" style="color:#2F6FAE;">${escapeHtml(normalizedUrl)}</a></li>
          <li><strong>Email Address:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#2F6FAE;">${escapeHtml(email)}</a></li>
          <li><strong>Primary Concern:</strong> ${escapeHtml(primaryFocus)}</li>
        </ul>

        <h2 style="margin:0 0 10px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#7D8790;border-bottom:1px solid #EFEEED;padding-bottom:6px;">Submission Information</h2>
        <ul style="margin:0;padding-left:18px;color:#505B65;font-size:13px;">
          <li><strong>Review Reference:</strong> ${escapeHtml(reviewReference)}</li>
          <li><strong>Submission Timestamp:</strong> ${escapeHtml(readableTimestamp)} (${escapeHtml(submittedAt)})</li>
          <li><strong>Website Source:</strong> ${escapeHtml(websiteSource)}</li>
        </ul>
      </div>
    </div>
  </body>
</html>`.trim();

  try {
    const resend = resendClientFactory ? resendClientFactory(config.apiKey) : new Resend(config.apiKey);
    const { data, error } = await resend.emails.send({
      from: config.fromEmail,
      to: [config.toEmail],
      replyTo: email,
      subject: `NEW WEBSITE REVIEW – ${hostnameLabel}`,
      html,
      text: textLines.join('\n'),
    });

    if (error) {
      return mapResendError(error);
    }

    if (!data?.id) {
      return {
        ok: false,
        status: 502,
        code: 'NO_DELIVERY_ID',
        error: 'Email provider did not confirm message acceptance. Please try again.',
      };
    }

    return {
      ok: true,
      status: 200,
      id: data.id,
      reference: reviewReference,
      submittedAt,
      message: 'Website review request delivered.',
    };
  } catch (err) {
    return mapResendError(err);
  }
}
