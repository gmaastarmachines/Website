import crypto from 'node:crypto';
import {COMPANY_PROFILE} from '../data/company.ts';
import type {EnquiryFormInput} from '../utils/enquiryValidation.ts';

export const REQUIRED_SMTP_ENV_VARS = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'COMPANY_CONTACT_EMAIL',
] as const;

export type RequiredSmtpEnvVar = (typeof REQUIRED_SMTP_ENV_VARS)[number];

export interface ResolvedSmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  companyEmail: string;
}

export interface SmtpConfigCheckResult {
  configured: boolean;
  config?: ResolvedSmtpConfig;
  missingEnvVars: RequiredSmtpEnvVar[];
  invalidEnvVars: RequiredSmtpEnvVar[];
}

export interface EmailMessagePayload {
  subject: string;
  text: string;
  html: string;
  replyTo?: {
    name: string;
    address: string;
  };
}

export interface EnquiryEmailContext {
  enquiry: EnquiryFormInput;
  referenceId: string;
  receivedAt: string;
}

const SINGLE_EMAIL_PATTERN = /^[^\s@,;<>()[\]\\]+@[^\s@,;<>()[\]\\]+\.[^\s@,;<>()[\]\\]{2,}$/;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

export function isValidSingleEmail(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (trimmed.length > 254) return false;
  return SINGLE_EMAIL_PATTERN.test(trimmed);
}

function cleanEnvValue(value: string | undefined): string {
  const trimmed = (value ?? '').trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function resolveSmtpConfig(
  env: Record<string, string | undefined>,
): SmtpConfigCheckResult {
  const host = cleanEnvValue(env.SMTP_HOST);
  const portRaw = cleanEnvValue(env.SMTP_PORT);
  const user = cleanEnvValue(env.SMTP_USER);
  const pass = cleanEnvValue(env.SMTP_PASS);
  const companyEmail = cleanEnvValue(env.COMPANY_CONTACT_EMAIL);

  const missingEnvVars: RequiredSmtpEnvVar[] = [];
  const invalidEnvVars: RequiredSmtpEnvVar[] = [];

  if (!host) missingEnvVars.push('SMTP_HOST');
  if (!portRaw) missingEnvVars.push('SMTP_PORT');
  if (!user) missingEnvVars.push('SMTP_USER');
  if (!pass) missingEnvVars.push('SMTP_PASS');
  if (!companyEmail) missingEnvVars.push('COMPANY_CONTACT_EMAIL');

  const parsedPort = Number(portRaw);
  if (portRaw && (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535)) {
    invalidEnvVars.push('SMTP_PORT');
  }

  if (user && !isValidSingleEmail(user)) {
    invalidEnvVars.push('SMTP_USER');
  }

  if (companyEmail && !isValidSingleEmail(companyEmail)) {
    invalidEnvVars.push('COMPANY_CONTACT_EMAIL');
  }

  if (missingEnvVars.length > 0 || invalidEnvVars.length > 0) {
    return {
      configured: false,
      missingEnvVars,
      invalidEnvVars,
    };
  }

  const normalizedPass =
    host.toLowerCase() === 'smtp.gmail.com' ? pass.replace(/\s+/g, '') : pass;

  return {
    configured: true,
    missingEnvVars: [],
    invalidEnvVars: [],
    config: {
      host,
      port: parsedPort,
      secure: parsedPort === 465,
      user,
      pass: normalizedPass,
      companyEmail,
    },
  };
}

function formatReadableTimestamp(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return isoTimestamp;
  return `${parsed.toUTCString()}`;
}

export function buildCompanyEnquiryEmail(context: EnquiryEmailContext): EmailMessagePayload {
  const {enquiry, referenceId, receivedAt} = context;
  const safeName = escapeHtml(enquiry.fullName);
  const safeCompany = enquiry.companyName ? escapeHtml(enquiry.companyName) : 'Not provided';
  const safeEmail = escapeHtml(enquiry.email);
  const safePhone = escapeHtml(enquiry.phone);
  const safeProduct = escapeHtml(enquiry.interestedProduct);
  const safeMessageHtml = escapeHtml(enquiry.message).replace(/\r?\n/g, '<br />');
  const safeReferenceId = escapeHtml(referenceId);
  const formattedTime = escapeHtml(formatReadableTimestamp(receivedAt));

  const subject = 'New Business Enquiry – Gmaastar Instruments';

  const text = [
    'New Business Enquiry – Gmaastar Instruments – Machine Controls',
    '==============================================================',
    `Reference ID:       ${referenceId}`,
    `Submitted At:       ${formatReadableTimestamp(receivedAt)}`,
    '',
    'Customer Details:',
    `Full Name:          ${enquiry.fullName}`,
    `Company Name:       ${enquiry.companyName || 'Not provided'}`,
    `Email Address:      ${enquiry.email}`,
    `Phone Number:       ${enquiry.phone}`,
    `Interested Product: ${enquiry.interestedProduct}`,
    '',
    'Message / Requirements:',
    enquiry.message,
    '',
    '---',
    'Reply directly to this email to respond to the customer.',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0B172A;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;padding:28px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="background-color:#0B172A;padding:24px 28px;border-bottom:3px solid #0077CC;">
                <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#38BDF8;font-weight:bold;">
                  Gmaastar Instruments – Machine Controls
                </p>
                <h1 style="margin:0;font-size:22px;line-height:1.3;color:#F8FAFC;font-weight:bold;">
                  New Business Enquiry
                </h1>
                <p style="margin:8px 0 0;font-size:13px;color:#CBD5E1;">
                  Reference ID: <strong style="color:#FFFFFF;">${safeReferenceId}</strong> &middot; ${formattedTime}
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#334155;">
                  A new business enquiry has been submitted through the official Gmaastar Instruments website. You can reply directly to this email to reach the customer.
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;border-radius:6px;overflow:hidden;">
                  <tr>
                    <td style="width:180px;padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Full Name
                    </td>
                    <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Company Name
                    </td>
                    <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safeCompany}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Email Address
                    </td>
                    <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0066B3;">
                      <a href="mailto:${safeEmail}" style="color:#0066B3;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Phone Number
                    </td>
                    <td style="padding:12px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safePhone}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 14px;background-color:#F8FAFC;font-size:13px;font-weight:bold;color:#334155;">
                      Interested Product
                    </td>
                    <td style="padding:12px 14px;font-size:14px;font-weight:bold;color:#0B172A;">
                      ${safeProduct}
                    </td>
                  </tr>
                </table>

                <div style="margin-top:22px;padding:16px 18px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;">
                  <p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:0.6px;text-transform:uppercase;color:#475569;">
                    Message / Requirements
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.65;color:#0F172A;">
                    ${safeMessageHtml}
                  </p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">
                Sent automatically from the Gmaastar Instruments – Machine Controls Business Enquiry Form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject,
    text,
    html,
    replyTo: {
      name: sanitizeHeaderValue(enquiry.fullName),
      address: enquiry.email,
    },
  };
}

export function buildCustomerConfirmationEmail(
  context: EnquiryEmailContext,
): EmailMessagePayload {
  const {enquiry, referenceId, receivedAt} = context;
  const safeName = escapeHtml(enquiry.fullName);
  const safeCompany = enquiry.companyName ? escapeHtml(enquiry.companyName) : 'Not provided';
  const safeEmail = escapeHtml(enquiry.email);
  const safePhone = escapeHtml(enquiry.phone);
  const safeProduct = escapeHtml(enquiry.interestedProduct);
  const safeMessageHtml = escapeHtml(enquiry.message).replace(/\r?\n/g, '<br />');
  const safeReferenceId = escapeHtml(referenceId);
  const formattedTime = escapeHtml(formatReadableTimestamp(receivedAt));
  const safeAddress = escapeHtml(COMPANY_PROFILE.officialAddress.full);
  const safePhone1 = escapeHtml(COMPANY_PROFILE.phones[0].display);
  const safePhone2 = escapeHtml(COMPANY_PROFILE.phones[1].display);

  const subject = 'Enquiry Received – Gmaastar Instruments – Machine Controls';

  const text = [
    `Dear ${enquiry.fullName},`,
    '',
    'Thank you for contacting Gmaastar Instruments – Machine Controls.',
    'We have received your business enquiry and our team will review your requirements and get back to you.',
    '',
    'Submitted Enquiry Details:',
    `Reference ID:       ${referenceId}`,
    `Submitted At:       ${formatReadableTimestamp(receivedAt)}`,
    `Full Name:          ${enquiry.fullName}`,
    `Company Name:       ${enquiry.companyName || 'Not provided'}`,
    `Email Address:      ${enquiry.email}`,
    `Phone Number:       ${enquiry.phone}`,
    `Interested Product: ${enquiry.interestedProduct}`,
    '',
    'Message / Requirements:',
    enquiry.message,
    '',
    'Direct Contact:',
    `${COMPANY_PROFILE.contactPerson.name} (${COMPANY_PROFILE.contactPerson.role})`,
    `Mobile: ${COMPANY_PROFILE.phones[0].display} / ${COMPANY_PROFILE.phones[1].display}`,
    `Address: ${COMPANY_PROFILE.officialAddress.full}`,
    '',
    'Regards,',
    COMPANY_PROFILE.name,
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;padding:28px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="background-color:#0B172A;padding:24px 28px;border-bottom:3px solid #0077CC;">
                <p style="margin:0 0 6px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#38BDF8;font-weight:bold;">
                  Gmaastar Instruments – Machine Controls
                </p>
                <h1 style="margin:0;font-size:21px;line-height:1.3;color:#F8FAFC;font-weight:bold;">
                  Thank You for Your Enquiry
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 14px;font-size:15px;color:#0F172A;">
                  Dear ${safeName},
                </p>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#334155;">
                  Thank you for contacting <strong>Gmaastar Instruments – Machine Controls</strong>. This is to confirm that we have received your business enquiry. Here is a copy of the details you submitted:
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;border-radius:6px;margin:20px 0;">
                  <tr>
                    <td style="width:170px;padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Reference ID
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:bold;color:#0B172A;">
                      ${safeReferenceId}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Full Name
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Company Name
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safeCompany}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Email Address
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safeEmail}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Phone Number
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;">
                      ${safePhone}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:bold;color:#334155;">
                      Interested Product
                    </td>
                    <td style="padding:11px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:bold;color:#0B172A;">
                      ${safeProduct}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:11px 14px;background-color:#F8FAFC;font-size:13px;font-weight:bold;color:#334155;">
                      Received At
                    </td>
                    <td style="padding:11px 14px;font-size:13px;color:#475569;">
                      ${formattedTime}
                    </td>
                  </tr>
                </table>

                <div style="margin:0 0 20px;padding:14px 16px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;">
                  <p style="margin:0 0 6px;font-size:12px;font-weight:bold;letter-spacing:0.6px;text-transform:uppercase;color:#475569;">
                    Message / Requirements
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.65;color:#0F172A;">
                    ${safeMessageHtml}
                  </p>
                </div>

                <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#334155;">
                  Our team will review your requirements and respond shortly. If your requirement is urgent, you may also reach us directly by telephone:
                </p>
                <p style="margin:0 0 18px;font-size:14px;font-weight:bold;color:#0B172A;">
                  ${safePhone1} &nbsp;/&nbsp; ${safePhone2}
                </p>

                <p style="margin:0;font-size:14px;line-height:1.6;color:#334155;">
                  Warm regards,<br />
                  <strong>Gmaastar Instruments – Machine Controls</strong>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;line-height:1.5;color:#64748B;">
                ${safeAddress}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject,
    text,
    html,
  };
}

export interface SubmissionGuardOptions {
  rateWindowMs?: number;
  maxRequestsPerWindow?: number;
  duplicateWindowMs?: number;
  now?: () => number;
}

export interface SubmissionGuard {
  checkRateLimit: (clientKey: string) => {allowed: boolean; retryAfterSec?: number};
  isDuplicate: (enquiry: EnquiryFormInput) => boolean;
  recordSubmission: (clientKey: string, enquiry: EnquiryFormInput) => void;
}

export function createEnquiryFingerprint(enquiry: EnquiryFormInput): string {
  const normalized = [
    enquiry.email.trim().toLowerCase(),
    enquiry.interestedProduct.trim().toLowerCase(),
    enquiry.message.trim().toLowerCase(),
  ].join('|');
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

export function createSubmissionGuard(options: SubmissionGuardOptions = {}): SubmissionGuard {
  const rateWindowMs = options.rateWindowMs ?? 10 * 60 * 1000; // 10 minutes
  const maxRequestsPerWindow = options.maxRequestsPerWindow ?? 5;
  const duplicateWindowMs = options.duplicateWindowMs ?? 2 * 60 * 1000; // 2 minutes
  const now = options.now ?? (() => Date.now());

  const ipTimestamps = new Map<string, number[]>();
  const recentFingerprints = new Map<string, number>();

  const prune = (currentTime: number) => {
    for (const [key, timestamps] of ipTimestamps.entries()) {
      const fresh = timestamps.filter((ts) => currentTime - ts < rateWindowMs);
      if (fresh.length === 0) {
        ipTimestamps.delete(key);
      } else {
        ipTimestamps.set(key, fresh);
      }
    }

    for (const [hash, ts] of recentFingerprints.entries()) {
      if (currentTime - ts >= duplicateWindowMs) {
        recentFingerprints.delete(hash);
      }
    }
  };

  return {
    checkRateLimit(clientKey: string) {
      const currentTime = now();
      prune(currentTime);
      const timestamps = ipTimestamps.get(clientKey) ?? [];
      if (timestamps.length >= maxRequestsPerWindow) {
        const oldest = timestamps[0];
        const retryAfterSec = Math.max(1, Math.ceil((rateWindowMs - (currentTime - oldest)) / 1000));
        return {allowed: false, retryAfterSec};
      }
      return {allowed: true};
    },

    isDuplicate(enquiry: EnquiryFormInput) {
      const currentTime = now();
      prune(currentTime);
      const fingerprint = createEnquiryFingerprint(enquiry);
      const seenAt = recentFingerprints.get(fingerprint);
      return seenAt !== undefined && currentTime - seenAt < duplicateWindowMs;
    },

    recordSubmission(clientKey: string, enquiry: EnquiryFormInput) {
      const currentTime = now();
      prune(currentTime);
      const timestamps = ipTimestamps.get(clientKey) ?? [];
      timestamps.push(currentTime);
      ipTimestamps.set(clientKey, timestamps);
      recentFingerprints.set(createEnquiryFingerprint(enquiry), currentTime);
    },
  };
}
