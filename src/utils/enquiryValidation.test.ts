import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatEnquirySummary,
  sanitizeEnquiryInput,
  validateEnquiryInput,
} from './enquiryValidation';

test('validateEnquiryInput rejects empty required fields with specific errors', () => {
  const result = validateEnquiryInput({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    interestedProduct: '',
    message: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.interestedProduct);
  assert.ok(result.errors.message);
  assert.equal(result.errors.companyName, undefined);
});

test('validateEnquiryInput rejects malformed email and short phone number', () => {
  const result = validateEnquiryInput({
    fullName: 'Aarav Patel',
    companyName: 'Precision Rotors Pvt Ltd',
    email: 'invalid-email',
    phone: '12345',
    interestedProduct: 'Dynamic Balancing Machines',
    message: 'Need specifications for dynamic balancing.',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.equal(result.errors.fullName, undefined);
  assert.equal(result.errors.message, undefined);
});

test('validateEnquiryInput accepts valid enquiry and trims whitespace', () => {
  const result = validateEnquiryInput({
    fullName: '  Aarav Patel  ',
    companyName: '  Precision Rotors Pvt Ltd  ',
    email: '  aarav@precisionrotors.in ',
    phone: ' +91 98765 43210 ',
    interestedProduct: 'Vertical Balancing Machines',
    message: '  Requesting information on vertical balancing machine availability.  ',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.fullName, 'Aarav Patel');
  assert.equal(result.sanitized.companyName, 'Precision Rotors Pvt Ltd');
  assert.equal(result.sanitized.email, 'aarav@precisionrotors.in');
  assert.equal(result.sanitized.phone, '+91 98765 43210');
});

test('sanitizeEnquiryInput and formatEnquirySummary produce clean readable summary', () => {
  const sanitized = sanitizeEnquiryInput({
    fullName: ' Meera Shah ',
    companyName: '',
    email: 'meera@example.com',
    phone: '9909002578',
    interestedProduct: 'Touchscreen Encoder Technology Control Panels',
    message: 'Interested in encoder control panel compatibility.',
  });

  const summary = formatEnquirySummary(sanitized);
  assert.match(summary, /Full Name: Meera Shah/);
  assert.match(summary, /Interested Product: Touchscreen Encoder Technology Control Panels/);
  assert.doesNotMatch(summary, /Company:/);
});
