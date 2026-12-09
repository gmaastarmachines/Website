import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCompanyEnquiryEmail,
  buildCustomerConfirmationEmail,
  createSubmissionGuard,
  escapeHtml,
  resolveSmtpConfig,
  sanitizeHeaderValue,
} from './enquiryEmail';

const SAMPLE_ENQUIRY = {
  fullName: 'Rohan Mehta',
  companyName: 'Apex Precision Engineering',
  email: 'rohan@apexprecision.in',
  phone: '+91 98250 11223',
  interestedProduct: 'Dynamic Balancing Machines',
  message: 'Looking for dynamic balancing machine details.\nPlease share quotation.',
};

test('escapeHtml and sanitizeHeaderValue neutralize HTML and header injection characters', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'test\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;',
  );
  assert.equal(
    sanitizeHeaderValue('Rohan\r\nBcc: attacker@evil.com\tName'),
    'Rohan Bcc: attacker@evil.com Name',
  );
});

test('resolveSmtpConfig validates missing vars, invalid ports/emails, and Gmail SSL/STARTTLS', () => {
  const emptyResult = resolveSmtpConfig({});
  assert.equal(emptyResult.configured, false);
  assert.deepEqual(emptyResult.missingEnvVars, [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'COMPANY_CONTACT_EMAIL',
  ]);

  const invalidPort = resolveSmtpConfig({
    SMTP_HOST: 'smtp.gmail.com',
    SMTP_PORT: 'not-a-port',
    SMTP_USER: 'sender@gmail.com',
    SMTP_PASS: 'app-password',
    COMPANY_CONTACT_EMAIL: 'invalid-email',
  });
  assert.equal(invalidPort.configured, false);
  assert.deepEqual(invalidPort.invalidEnvVars, ['SMTP_PORT', 'COMPANY_CONTACT_EMAIL']);

  const sslConfig = resolveSmtpConfig({
    SMTP_HOST: 'smtp.gmail.com',
    SMTP_PORT: '465',
    SMTP_USER: 'sender@gmail.com',
    SMTP_PASS: 'app-password',
    COMPANY_CONTACT_EMAIL: 'company@example.com',
  });
  assert.equal(sslConfig.configured, true);
  assert.equal(sslConfig.config?.secure, true);
  assert.equal(sslConfig.config?.port, 465);

  const startTlsConfig = resolveSmtpConfig({
    SMTP_HOST: '"smtp.gmail.com"',
    SMTP_PORT: '"587"',
    SMTP_USER: '"gmaastarmachies@gmail.com"',
    SMTP_PASS: '"abcd efgh ijkl mnop"',
    COMPANY_CONTACT_EMAIL: '"gmaastarmachies@gmail.com"',
  });
  assert.equal(startTlsConfig.configured, true);
  assert.equal(startTlsConfig.config?.host, 'smtp.gmail.com');
  assert.equal(startTlsConfig.config?.secure, false);
  assert.equal(startTlsConfig.config?.port, 587);
  assert.equal(startTlsConfig.config?.user, 'gmaastarmachies@gmail.com');
  assert.equal(startTlsConfig.config?.pass, 'abcdefghijklmnop');
});

test('buildCompanyEnquiryEmail formats all 6 fields safely in HTML and plain text with Reply-To', () => {
  const payload = buildCompanyEnquiryEmail({
    enquiry: {
      ...SAMPLE_ENQUIRY,
      fullName: 'Rohan <Admin>',
      message: 'Line 1\n<img src=x onerror=alert(1)>',
    },
    referenceId: 'GM-1A2B3C',
    receivedAt: '2026-11-29T10:00:00.000Z',
  });

  assert.equal(payload.subject, 'New Business Enquiry – Gmaastar Instruments');
  assert.deepEqual(payload.replyTo, {
    name: 'Rohan <Admin>',
    address: 'rohan@apexprecision.in',
  });
  assert.match(payload.html, /Rohan &lt;Admin&gt;/);
  assert.match(payload.html, /Apex Precision Engineering/);
  assert.match(payload.html, /rohan@apexprecision\.in/);
  assert.match(payload.html, /\+91 98250 11223/);
  assert.match(payload.html, /Dynamic Balancing Machines/);
  assert.match(payload.html, /GM-1A2B3C/);
  assert.match(payload.html, /Line 1<br \/>&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.doesNotMatch(payload.html, /<img src=x/);
  assert.match(payload.text, /Full Name:\s+Rohan <Admin>/);
});

test('buildCustomerConfirmationEmail thanks customer with Reference ID, all submitted form details, and verified company details', () => {
  const confirmation = buildCustomerConfirmationEmail({
    enquiry: {
      ...SAMPLE_ENQUIRY,
      message: 'Need quote for rotor balancing.\n<script>alert(1)</script>',
    },
    referenceId: 'GM-9Z8Y7X',
    receivedAt: '2026-11-29T10:00:00.000Z',
  });

  assert.match(confirmation.subject, /Gmaastar Instruments/);
  assert.match(confirmation.html, /Dear Rohan Mehta,/);
  assert.match(confirmation.html, /GM-9Z8Y7X/);
  assert.match(confirmation.html, /Apex Precision Engineering/);
  assert.match(confirmation.html, /rohan@apexprecision\.in/);
  assert.match(confirmation.html, /\+91 98250 11223/);
  assert.match(confirmation.html, /Dynamic Balancing Machines/);
  assert.match(confirmation.html, /Need quote for rotor balancing\.<br \/>&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(confirmation.html, /<script>alert/);
  assert.match(confirmation.html, /\+91 99090 02578/);
  assert.match(confirmation.html, /R\.K\. Industrial Park/);
  assert.match(confirmation.text, /Thank you for contacting Gmaastar Instruments/);
  assert.match(confirmation.text, /Company Name:\s+Apex Precision Engineering/);
  assert.match(confirmation.text, /Email Address:\s+rohan@apexprecision\.in/);
  assert.match(confirmation.text, /Phone Number:\s+\+91 98250 11223/);
  assert.match(confirmation.text, /Need quote for rotor balancing\./);
});

test('createSubmissionGuard blocks duplicates within window and enforces per-IP rate limit', () => {
  let currentTime = 1_000_000;
  const guard = createSubmissionGuard({
    rateWindowMs: 60_000,
    maxRequestsPerWindow: 2,
    duplicateWindowMs: 30_000,
    now: () => currentTime,
  });

  assert.equal(guard.checkRateLimit('1.2.3.4').allowed, true);
  assert.equal(guard.isDuplicate(SAMPLE_ENQUIRY), false);

  guard.recordSubmission('1.2.3.4', SAMPLE_ENQUIRY);
  assert.equal(guard.isDuplicate(SAMPLE_ENQUIRY), true);

  // Different enquiry from same IP still allowed once more
  const secondEnquiry = {...SAMPLE_ENQUIRY, message: 'Second distinct enquiry message here.'};
  assert.equal(guard.isDuplicate(secondEnquiry), false);
  assert.equal(guard.checkRateLimit('1.2.3.4').allowed, true);
  guard.recordSubmission('1.2.3.4', secondEnquiry);

  // Third request within 60s window is rate-limited
  assert.equal(guard.checkRateLimit('1.2.3.4').allowed, false);

  // After duplicate window passes, duplicate check clears
  currentTime += 35_000;
  assert.equal(guard.isDuplicate(SAMPLE_ENQUIRY), false);

  // After rate window passes, rate limit clears
  currentTime += 30_000;
  assert.equal(guard.checkRateLimit('1.2.3.4').allowed, true);
});
