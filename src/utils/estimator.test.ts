import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProjectEstimate,
  validateWebsiteUrl,
  validateEmail,
  getMonthlyAvailability,
  SERVICE_OPTIONS
} from './estimator';

test('calculateProjectEstimate computes baseline landing page pricing', () => {
  const result = calculateProjectEstimate('landing-page', [], 'standard');
  assert.equal(result.totalPrice, 1200);
  assert.equal(result.service.id, 'landing-page');
  assert.equal(result.isRush, false);
  assert.equal(result.selectedAddOns.length, 0);
  assert.equal(result.deliveryDays, 14);
});

test('calculateProjectEstimate factors in add-ons correctly', () => {
  const result = calculateProjectEstimate('landing-page', ['conversion-audit', 'animations'], 'standard');
  // Base 1200 + 400 + 500 = 2100
  assert.equal(result.totalPrice, 2100);
  assert.equal(result.selectedAddOns.length, 2);
  // 14 days + 2 + 2 = 18 days
  assert.equal(result.deliveryDays, 18);
});

test('calculateProjectEstimate applies rush multiplier and shortens timeline', () => {
  const result = calculateProjectEstimate('mvp-interface', [], 'fast-track');
  // Base 2400 * 1.25 = 3000
  assert.equal(result.totalPrice, 3000);
  assert.equal(result.isRush, true);
  assert.equal(result.deliveryDays < 28, true);
});

test('validateWebsiteUrl normalizes schemes and identifies invalid inputs', () => {
  const valid1 = validateWebsiteUrl('mybrand.com');
  assert.equal(valid1.isValid, true);
  assert.equal(valid1.normalizedUrl, 'https://mybrand.com');

  const valid2 = validateWebsiteUrl('https://app.startup.io/overview');
  assert.equal(valid2.isValid, true);
  assert.equal(valid2.normalizedUrl, 'https://app.startup.io/overview');

  const invalidEmpty = validateWebsiteUrl('');
  assert.equal(invalidEmpty.isValid, false);

  const invalidDomain = validateWebsiteUrl('notadomain');
  assert.equal(invalidDomain.isValid, false);
});

test('validateEmail checks standard email patterns', () => {
  assert.equal(validateEmail('founder@saas.com'), true);
  assert.equal(validateEmail('raigen@gmail.co'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('test@'), false);
});

test('getMonthlyAvailability enforces max 2 client projects per month constraint', () => {
  const avail = getMonthlyAvailability(new Date(2026, 9, 29)); // Oct 2026
  assert.equal(avail.totalCapacity, 2);
  assert.equal(avail.monthName, 'October');
  assert.equal(avail.year, 2026);
  assert.equal(avail.remainingSlots, 1);
  assert.equal(avail.status, 'last-slot');
});
