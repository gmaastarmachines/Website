import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import {
  validateEnquiryInput,
  type EnquiryValidationErrors,
} from '../utils/enquiryValidation.ts';
import {
  buildCompanyEnquiryEmail,
  buildCustomerConfirmationEmail,
  createSubmissionGuard,
  resolveSmtpConfig,
  type RequiredSmtpEnvVar,
  type ResolvedSmtpConfig,
  type SubmissionGuard,
} from './enquiryEmail.ts';

export interface MailSendOptions {
  from: {name: string; address: string};
  to: string;
  replyTo?: {name: string; address: string} | string;
  subject: string;
  text: string;
  html: string;
}

export interface MailSendResult {
  accepted?: unknown[];
  rejected?: unknown[];
  messageId?: string;
}

export interface MailTransporter {
  sendMail: (options: MailSendOptions) => Promise<MailSendResult>;
  close?: () => void;
}

export type MailTransporterFactory = (config: ResolvedSmtpConfig) => MailTransporter;

export interface EnquirySubmissionRequest {
  body: Record<string, unknown> | null | undefined;
  clientIp: string;
  env?: Record<string, string | undefined>;
  transporterFactory?: MailTransporterFactory;
  guard?: SubmissionGuard;
}

export interface EnquirySubmissionResponse {
  statusCode: number;
  payload: {
    delivered: boolean;
    confirmationSent?: boolean;
    status:
      | 'delivered'
      | 'validation_error'
      | 'spam_detected'
      | 'rate_limited'
      | 'duplicate_submission'
      | 'delivery_not_configured'
      | 'delivery_failed';
    message: string;
    referenceId?: string;
    receivedAt?: string;
    errors?: EnquiryValidationErrors;
    requiredEnvVars?: RequiredSmtpEnvVar[];
    errorReason?: 'auth_failed' | 'connection_failed' | 'smtp_error';
  };
}

const defaultSubmissionGuard = createSubmissionGuard();

export function createGmailSmtpTransporter(config: ResolvedSmtpConfig): MailTransporter {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure && config.port === 587,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  return {
    sendMail: (options) => transporter.sendMail(options),
    close: () => transporter.close(),
  };
}

export async function processEnquirySubmission(
  request: EnquirySubmissionRequest,
): Promise<EnquirySubmissionResponse> {
  const rawBody = request.body && typeof request.body === 'object' ? request.body : {};
  const env = request.env ?? process.env;
  const guard = request.guard ?? defaultSubmissionGuard;
  const transporterFactory = request.transporterFactory ?? createGmailSmtpTransporter;

  // Honeypot spam protection: real users never fill the hidden website field
  const honeypotValue = String(rawBody.website ?? '').trim();
  if (honeypotValue.length > 0) {
    return {
      statusCode: 400,
      payload: {
        delivered: false,
        status: 'spam_detected',
        message: 'Unable to process this enquiry submission.',
      },
    };
  }

  // Server-side input validation
  const validation = validateEnquiryInput({
    fullName: String(rawBody.fullName ?? ''),
    companyName: String(rawBody.companyName ?? ''),
    email: String(rawBody.email ?? ''),
    phone: String(rawBody.phone ?? ''),
    interestedProduct: String(rawBody.interestedProduct ?? ''),
    message: String(rawBody.message ?? ''),
  });

  if (!validation.isValid) {
    return {
      statusCode: 400,
      payload: {
        delivered: false,
        status: 'validation_error',
        message: 'Please correct the highlighted fields before submitting.',
        errors: validation.errors,
      },
    };
  }

  // Basic rate-limiting per client IP
  const clientKey = (request.clientIp || 'unknown').trim() || 'unknown';
  const rateCheck = guard.checkRateLimit(clientKey);
  if (!rateCheck.allowed) {
    return {
      statusCode: 429,
      payload: {
        delivered: false,
        status: 'rate_limited',
        message:
          'Too many enquiry attempts from your connection. Please wait a few minutes or call Gmaastar Instruments directly.',
      },
    };
  }

  // Duplicate submission prevention
  if (guard.isDuplicate(validation.sanitized)) {
    return {
      statusCode: 409,
      payload: {
        delivered: false,
        status: 'duplicate_submission',
        message:
          'This enquiry was already submitted moments ago. Please wait before sending a duplicate request.',
      },
    };
  }

  // Verify Gmail SMTP + recipient environment configuration (server-side only)
  const smtpCheck = resolveSmtpConfig(env);
  if (!smtpCheck.configured || !smtpCheck.config) {
    const missingOrInvalid = Array.from(
      new Set([...smtpCheck.missingEnvVars, ...smtpCheck.invalidEnvVars]),
    );
    return {
      statusCode: 503,
      payload: {
        delivered: false,
        status: 'delivery_not_configured',
        requiredEnvVars: missingOrInvalid,
        message:
          'Email delivery is not yet configured on the server. Please configure the required Gmail SMTP environment variables and company contact email.',
      },
    };
  }

  const smtpConfig = smtpCheck.config;
  const referenceId = `GM-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const companyEmail = buildCompanyEnquiryEmail({
    enquiry: validation.sanitized,
    referenceId,
    receivedAt,
  });

  const transporter = transporterFactory(smtpConfig);

  try {
    // Step 1: Send the business enquiry to Gmaastar Instruments' official email
    const companySendInfo = await transporter.sendMail({
      from: {
        name: 'Gmaastar Instruments Website',
        address: smtpConfig.user,
      },
      to: smtpConfig.companyEmail,
      replyTo: companyEmail.replyTo,
      subject: companyEmail.subject,
      text: companyEmail.text,
      html: companyEmail.html,
    });

    const acceptedRecipients = Array.isArray(companySendInfo?.accepted)
      ? companySendInfo.accepted
      : [];

    if (acceptedRecipients.length === 0) {
      return {
        statusCode: 502,
        payload: {
          delivered: false,
          status: 'delivery_failed',
          referenceId,
          message:
            'Unable to deliver your enquiry at the moment. Please try again shortly or contact Gmaastar Instruments by phone.',
        },
      };
    }

    // Record successful enquiry to block accidental duplicates & enforce rate limits
    guard.recordSubmission(clientKey, validation.sanitized);

    // Step 2: ONLY after the company email is accepted, send customer acknowledgement email
    let confirmationSent = false;
    try {
      const customerEmail = buildCustomerConfirmationEmail({
        enquiry: validation.sanitized,
        referenceId,
        receivedAt,
      });

      const customerSendInfo = await transporter.sendMail({
        from: {
          name: 'Gmaastar Instruments – Machine Controls',
          address: smtpConfig.user,
        },
        to: validation.sanitized.email,
        replyTo: smtpConfig.companyEmail,
        subject: customerEmail.subject,
        text: customerEmail.text,
        html: customerEmail.html,
      });

      confirmationSent =
        Array.isArray(customerSendInfo?.accepted) && customerSendInfo.accepted.length > 0;
    } catch {
      // Do not fail the overall request or leak SMTP error details if acknowledgement fails
      confirmationSent = false;
    }

    return {
      statusCode: 200,
      payload: {
        delivered: true,
        confirmationSent,
        status: 'delivered',
        referenceId,
        receivedAt,
        message: confirmationSent
          ? 'Thank you for your enquiry. Your message has been sent to Gmaastar Instruments, and a confirmation email has been sent to your inbox.'
          : 'Thank you for your enquiry. Your message has been sent to Gmaastar Instruments – Machine Controls.',
      },
    };
  } catch (err: unknown) {
    // Classify safely without ever logging or returning raw SMTP credentials/details
    const errObj = err && typeof err === 'object' ? (err as Record<string, unknown>) : {};
    const code = typeof errObj.code === 'string' ? errObj.code : '';
    const responseCode = typeof errObj.responseCode === 'number' ? errObj.responseCode : 0;
    const command = typeof errObj.command === 'string' ? errObj.command : '';

    let errorReason: 'auth_failed' | 'connection_failed' | 'smtp_error' = 'smtp_error';
    if (code === 'EAUTH' || responseCode === 535 || responseCode === 534) {
      errorReason = 'auth_failed';
    } else if (
      code === 'ENOTFOUND' ||
      code === 'ECONNECTION' ||
      code === 'ETIMEDOUT' ||
      code === 'ESOCKET' ||
      code === 'ECONNREFUSED'
    ) {
      errorReason = 'connection_failed';
    }

    console.error('[enquiry] SMTP delivery failed', {
      errorReason,
      code: code || 'UNKNOWN',
      responseCode: responseCode || null,
      command: command || null,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
    });

    return {
      statusCode: 502,
      payload: {
        delivered: false,
        status: 'delivery_failed',
        errorReason,
        referenceId,
        message:
          'We could not send your enquiry due to a mail server error. Please try again later or call Gmaastar Instruments directly.',
      },
    };
  } finally {
    try {
      transporter.close?.();
    } catch {
      // Ignore transport close errors
    }
  }
}
