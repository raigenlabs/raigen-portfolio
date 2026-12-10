import test from 'node:test';
import assert from 'node:assert/strict';
import type { Resend } from 'resend';
import {
  escapeHtml,
  resetRateLimitForTests,
  validateAndSendBookingEmail,
  validateAndSendReviewEmail,
} from './resendService.ts';

interface CapturedEmailPayload {
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

function createMockResendFactory(
  handler: (payload: CapturedEmailPayload) => Promise<{ data: { id: string } | null; error: unknown }>
) {
  return (_apiKey: string) =>
    ({
      emails: {
        send: async (payload: CapturedEmailPayload) => handler(payload),
      },
    }) as unknown as Resend;
}

function withEnv(vars: Record<string, string | undefined>, fn: () => Promise<void>) {
  const previous: Record<string, string | undefined> = {};
  for (const key of Object.keys(vars)) {
    previous[key] = process.env[key];
    if (vars[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = vars[key];
    }
  }
  return fn().finally(() => {
    for (const key of Object.keys(vars)) {
      if (previous[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = previous[key];
      }
    }
  });
}

test('validateAndSendBookingEmail sends formatted booking email with Reply-To, timestamp, and escaped HTML', async () => {
  resetRateLimitForTests();
  let captured: CapturedEmailPayload | null = null;

  await withEnv(
    {
      RESEND_API_KEY: 're_test_dummy_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
      BOOKING_FROM_EMAIL: 'Raigen Bookings <bookings@yourdomain.com>',
    },
    async () => {
      const result = await validateAndSendBookingEmail(
        {
          name: 'Alex <script>alert(1)</script> Miller',
          email: 'alex@startup.io',
          phone: '+1 555 0100',
          projectType: 'MVP & Founder Interface',
          selectedDate: 'Tomorrow, 2:00 PM EST',
          projectGoal: 'Need <b>high-conversion</b> onboarding flow.',
          websiteSource: 'https://raigen.example.com',
          companyWebsite: '',
        },
        { ip: '198.51.100.10' },
        createMockResendFactory(async (payload) => {
          captured = payload;
          return { data: { id: 'email_12345' }, error: null };
        })
      );

      assert.equal(result.ok, true);
      if (result.ok) {
        assert.equal(result.id, 'email_12345');
        assert.match(result.reference, /^BK-\d{8}-[A-F0-9]{6}$/);
        assert.ok(Date.parse(result.submittedAt) > 0);
      }

      assert.ok(captured);
      assert.equal(captured.from, 'Raigen Bookings <bookings@yourdomain.com>');
      assert.deepEqual(captured.to, ['owner@gmail.com']);
      assert.equal(captured.replyTo, 'alex@startup.io');
      assert.equal(captured.subject, 'NEW MEETING BOOKING – Alex <script>alert(1)</script> Miller');
      assert.ok(captured.text.includes('NEW CLIENT MEETING REQUEST'));
      assert.ok(captured.text.includes('CLIENT DETAILS'));
      assert.ok(captured.text.includes('MEETING DETAILS'));
      assert.ok(captured.text.includes('ADDITIONAL INFORMATION'));
      assert.ok(captured.text.includes('BOOKING INFORMATION'));
      assert.ok(captured.text.includes('- Meeting Date: Tomorrow'));
      assert.ok(captured.text.includes('- Preferred Time: 2:00 PM EST'));
      assert.ok(captured.text.includes('- Meeting Purpose: MVP & Founder Interface'));
      assert.ok(captured.text.includes('- Phone Number: +1 555 0100'));
      assert.ok(!captured.html.includes('<script>alert(1)</script>'));
      assert.ok(captured.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
      assert.ok(captured.html.includes('&lt;b&gt;high-conversion&lt;/b&gt;'));
    }
  );
});

test('validateAndSendBookingEmail uses Resend sandbox sender fallback when BOOKING_FROM_EMAIL is empty', async () => {
  resetRateLimitForTests();
  let capturedFrom = '';

  await withEnv(
    {
      RESEND_API_KEY: 're_test_dummy_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
      BOOKING_FROM_EMAIL: '',
    },
    async () => {
      const result = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'jordan@example.com',
          projectType: 'High-Conversion Landing Page',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.11' },
        createMockResendFactory(async (payload) => {
          capturedFrom = payload.from;
          return { data: { id: 'email_sandbox' }, error: null };
        })
      );

      assert.equal(result.ok, true);
      assert.equal(capturedFrom, 'raigen. Bookings <onboarding@resend.dev>');
    }
  );
});

test('validateAndSendBookingEmail rejects missing fields, invalid emails, and honeypot spam', async () => {
  resetRateLimitForTests();

  await withEnv(
    {
      RESEND_API_KEY: 're_test_dummy_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
    },
    async () => {
      const badEmail = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'not-an-email',
          projectType: 'MVP & Founder Interface',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.12' }
      );
      assert.equal(badEmail.ok, false);
      assert.equal(badEmail.status, 400);

      const missingName = await validateAndSendBookingEmail(
        {
          name: '',
          email: 'jordan@example.com',
          projectType: 'MVP & Founder Interface',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.13' }
      );
      assert.equal(missingName.ok, false);
      assert.equal(missingName.status, 400);

      const spamHit = await validateAndSendBookingEmail(
        {
          name: 'Bot User',
          email: 'bot@example.com',
          projectType: 'MVP & Founder Interface',
          selectedDate: 'Friday, 3:00 PM EST',
          companyWebsite: 'https://spam-link.example',
        },
        { ip: '198.51.100.14' }
      );
      assert.equal(spamHit.ok, false);
      assert.equal(spamHit.status, 400);
      if (!spamHit.ok) assert.equal(spamHit.code, 'SPAM_DETECTED');
    }
  );
});

test('validateAndSendBookingEmail handles missing API key, invalid credentials, network failure, and rate limiting', async () => {
  resetRateLimitForTests();

  await withEnv(
    {
      RESEND_API_KEY: '',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
    },
    async () => {
      const missingKey = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'jordan@example.com',
          projectType: 'High-Conversion Landing Page',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.20' }
      );
      assert.equal(missingKey.ok, false);
      assert.equal(missingKey.status, 503);
      if (!missingKey.ok) assert.equal(missingKey.code, 'MISSING_API_KEY');
    }
  );

  await withEnv(
    {
      RESEND_API_KEY: 're_invalid_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
    },
    async () => {
      const invalidCreds = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'jordan@example.com',
          projectType: 'High-Conversion Landing Page',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.21' },
        createMockResendFactory(async () => ({
          data: null,
          error: { statusCode: 401, message: 'API key is invalid' },
        }))
      );
      assert.equal(invalidCreds.ok, false);
      assert.equal(invalidCreds.status, 502);
      if (!invalidCreds.ok) {
        assert.equal(invalidCreds.code, 'INVALID_EMAIL_CREDENTIALS');
        assert.ok(!invalidCreds.error.includes('re_invalid_key'));
      }

      const networkErr = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'jordan@example.com',
          projectType: 'High-Conversion Landing Page',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.22' },
        createMockResendFactory(async () => {
          throw new Error('ECONNRESET');
        })
      );
      assert.equal(networkErr.ok, false);
      assert.equal(networkErr.status, 502);
    }
  );

  // Rate limit check (6th request from same IP blocked with 429)
  await withEnv(
    {
      RESEND_API_KEY: 're_test_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
    },
    async () => {
      for (let i = 0; i < 5; i++) {
        await validateAndSendBookingEmail(
          {
            name: 'Jordan Lee',
            email: 'jordan@example.com',
            projectType: 'High-Conversion Landing Page',
            selectedDate: 'Friday, 3:00 PM EST',
          },
          { ip: '198.51.100.99' },
          createMockResendFactory(async () => ({ data: { id: `id_${i}` }, error: null }))
        );
      }
      const blocked = await validateAndSendBookingEmail(
        {
          name: 'Jordan Lee',
          email: 'jordan@example.com',
          projectType: 'High-Conversion Landing Page',
          selectedDate: 'Friday, 3:00 PM EST',
        },
        { ip: '198.51.100.99' }
      );
      assert.equal(blocked.ok, false);
      assert.equal(blocked.status, 429);
      if (!blocked.ok) assert.equal(blocked.code, 'RATE_LIMITED');
    }
  );
});

test('validateAndSendReviewEmail validates domain and delivers formatted review email', async () => {
  resetRateLimitForTests();
  let captured: CapturedEmailPayload | null = null;

  await withEnv(
    {
      RESEND_API_KEY: 're_test_dummy_key',
      BOOKING_NOTIFICATION_EMAIL: 'owner@gmail.com',
      BOOKING_FROM_EMAIL: '',
    },
    async () => {
      const badUrl = await validateAndSendReviewEmail(
        {
          websiteUrl: 'notadomain',
          workEmail: 'founder@company.com',
          primaryFocus: 'Mobile UX feels broken',
        },
        { ip: '198.51.100.30' }
      );
      assert.equal(badUrl.ok, false);
      assert.equal(badUrl.status, 400);

      const okRes = await validateAndSendReviewEmail(
        {
          websiteUrl: 'acme-saas.io',
          workEmail: 'founder@acme-saas.io',
          primaryFocus: 'High bounce rate / visitors leave',
        },
        { ip: '198.51.100.31' },
        createMockResendFactory(async (payload) => {
          captured = payload;
          return { data: { id: 'rev_999' }, error: null };
        })
      );

      assert.equal(okRes.ok, true);
      assert.ok(captured);
      assert.equal(captured.subject, 'NEW WEBSITE REVIEW – acme-saas.io');
      assert.equal(captured.replyTo, 'founder@acme-saas.io');
      assert.ok(captured.text.includes('https://acme-saas.io/'));
    }
  );
});

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml('<img src=x onerror="alert(\'xss\')"> &'),
    '&lt;img src=x onerror=&quot;alert(&#39;xss&#39;)&quot;&gt; &amp;'
  );
});
