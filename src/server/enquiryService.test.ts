import test from 'node:test';
import assert from 'node:assert/strict';
import {createSubmissionGuard} from './enquiryEmail';
import {processEnquirySubmission, type MailSendOptions} from './enquiryService';

const VALID_BODY = {
  fullName: 'Vikram Desai',
  companyName: 'Desai Industrial Works',
  email: 'vikram@desaiworks.in',
  phone: '+91 98765 12345',
  interestedProduct: 'Touchscreen Encoder Technology Control Panels',
  message: 'Please provide compatibility details for our horizontal balancing machine.',
  website: '',
};

const VALID_ENV = {
  SMTP_HOST: 'smtp.gmail.com',
  SMTP_PORT: '587',
  SMTP_USER: 'gmaastarmachies@gmail.com',
  SMTP_PASS: 'test app pass word',
  COMPANY_CONTACT_EMAIL: 'gmaastarmachies@gmail.com',
};

test('processEnquirySubmission blocks honeypot spam without touching SMTP', async () => {
  let sendCalled = false;
  const result = await processEnquirySubmission({
    body: {...VALID_BODY, website: 'https://spam-bot.example'},
    clientIp: '10.0.0.1',
    env: VALID_ENV,
    guard: createSubmissionGuard(),
    transporterFactory: () => ({
      sendMail: async () => {
        sendCalled = true;
        return {accepted: ['gmaastarmachies@gmail.com']};
      },
    }),
  });

  assert.equal(result.statusCode, 400);
  assert.equal(result.payload.status, 'spam_detected');
  assert.equal(sendCalled, false);
});

test('processEnquirySubmission reports unconfigured SMTP env vars cleanly when missing', async () => {
  const result = await processEnquirySubmission({
    body: VALID_BODY,
    clientIp: '10.0.0.2',
    env: {},
    guard: createSubmissionGuard(),
  });

  assert.equal(result.statusCode, 503);
  assert.equal(result.payload.delivered, false);
  assert.equal(result.payload.status, 'delivery_not_configured');
  assert.deepEqual(result.payload.requiredEnvVars, [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'COMPANY_CONTACT_EMAIL',
  ]);
});

test('processEnquirySubmission sends company email first and customer confirmation second, then blocks duplicate', async () => {
  const sentMessages: MailSendOptions[] = [];
  const guard = createSubmissionGuard();

  const result = await processEnquirySubmission({
    body: VALID_BODY,
    clientIp: '10.0.0.3',
    env: VALID_ENV,
    guard,
    transporterFactory: () => ({
      sendMail: async (options) => {
        sentMessages.push(options);
        return {accepted: [options.to], messageId: `msg-${sentMessages.length}`};
      },
    }),
  });

  assert.equal(result.statusCode, 200);
  assert.equal(result.payload.delivered, true);
  assert.equal(result.payload.confirmationSent, true);
  assert.equal(sentMessages.length, 2);

  // First email goes to COMPANY_CONTACT_EMAIL from company Gmail with customer Reply-To
  assert.equal(sentMessages[0].from.address, 'gmaastarmachies@gmail.com');
  assert.equal(sentMessages[0].to, 'gmaastarmachies@gmail.com');
  assert.equal(sentMessages[0].subject, 'New Business Enquiry – Gmaastar Instruments');
  assert.deepEqual(sentMessages[0].replyTo, {
    name: 'Vikram Desai',
    address: 'vikram@desaiworks.in',
  });
  assert.match(sentMessages[0].html, /Desai Industrial Works/);
  assert.match(sentMessages[0].html, /\+91 98765 12345/);
  assert.match(sentMessages[0].html, /compatibility details for our horizontal balancing machine/);

  // Second email is customer acknowledgement from company Gmail with all submitted form details
  assert.equal(sentMessages[1].from.address, 'gmaastarmachies@gmail.com');
  assert.equal(sentMessages[1].to, 'vikram@desaiworks.in');
  assert.equal(sentMessages[1].replyTo, 'gmaastarmachies@gmail.com');
  assert.match(sentMessages[1].html, /Dear Vikram Desai,/);
  assert.match(sentMessages[1].html, /Desai Industrial Works/);
  assert.match(sentMessages[1].html, /vikram@desaiworks\.in/);
  assert.match(sentMessages[1].html, /\+91 98765 12345/);
  assert.match(sentMessages[1].html, /compatibility details for our horizontal balancing machine/);

  // Immediate duplicate submission is rejected with 409 without sending again
  const duplicateResult = await processEnquirySubmission({
    body: VALID_BODY,
    clientIp: '10.0.0.3',
    env: VALID_ENV,
    guard,
    transporterFactory: () => ({
      sendMail: async () => {
        throw new Error('Should not be called on duplicate');
      },
    }),
  });

  assert.equal(duplicateResult.statusCode, 409);
  assert.equal(duplicateResult.payload.status, 'duplicate_submission');
  assert.equal(sentMessages.length, 2);
});

test('processEnquirySubmission does NOT send customer confirmation if company email fails and hides secrets', async () => {
  const sentMessages: MailSendOptions[] = [];
  const result = await processEnquirySubmission({
    body: VALID_BODY,
    clientIp: '10.0.0.4',
    env: VALID_ENV,
    guard: createSubmissionGuard(),
    transporterFactory: () => ({
      sendMail: async (options) => {
        sentMessages.push(options);
        const authErr = Object.assign(
          new Error('535 Authentication failed for secret-app-password-should-never-leak'),
          {code: 'EAUTH', responseCode: 535, command: 'AUTH PLAIN'},
        );
        throw authErr;
      },
    }),
  });

  assert.equal(result.statusCode, 502);
  assert.equal(result.payload.delivered, false);
  assert.equal(result.payload.status, 'delivery_failed');
  assert.equal(result.payload.errorReason, 'auth_failed');
  assert.equal(sentMessages.length, 1);
  assert.doesNotMatch(result.payload.message, /secret-app-password/i);
  assert.doesNotMatch(result.payload.message, /535/);
});

test('processEnquirySubmission does NOT send customer confirmation if company email is not accepted', async () => {
  const sentMessages: MailSendOptions[] = [];
  const result = await processEnquirySubmission({
    body: VALID_BODY,
    clientIp: '10.0.0.5',
    env: VALID_ENV,
    guard: createSubmissionGuard(),
    transporterFactory: () => ({
      sendMail: async (options) => {
        sentMessages.push(options);
        return {accepted: [], rejected: [options.to]};
      },
    }),
  });

  assert.equal(result.statusCode, 502);
  assert.equal(result.payload.delivered, false);
  assert.equal(sentMessages.length, 1);
});
