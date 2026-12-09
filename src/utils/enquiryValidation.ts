export interface EnquiryFormInput {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  interestedProduct: string;
  message: string;
}

export interface EnquiryValidationErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  interestedProduct?: string;
  message?: string;
}

export interface EnquiryValidationResult {
  isValid: boolean;
  sanitized: EnquiryFormInput;
  errors: EnquiryValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeEnquiryInput(input: EnquiryFormInput): EnquiryFormInput {
  return {
    fullName: (input.fullName ?? '').trim(),
    companyName: (input.companyName ?? '').trim(),
    email: (input.email ?? '').trim(),
    phone: (input.phone ?? '').trim(),
    interestedProduct: (input.interestedProduct ?? '').trim(),
    message: (input.message ?? '').trim(),
  };
}

export function validateEnquiryInput(input: EnquiryFormInput): EnquiryValidationResult {
  const sanitized = sanitizeEnquiryInput(input);
  const errors: EnquiryValidationErrors = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (sanitized.fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (sanitized.companyName.length > 160) {
    errors.companyName = 'Company name must be 160 characters or fewer.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = sanitized.phone.replace(/\D/g, '');
  if (!sanitized.phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!sanitized.interestedProduct) {
    errors.interestedProduct = 'Please select an interested product category.';
  }

  if (sanitized.message.length < 10) {
    errors.message = 'Please enter your enquiry details (at least 10 characters).';
  } else if (sanitized.message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}

export function formatEnquirySummary(input: EnquiryFormInput): string {
  const s = sanitizeEnquiryInput(input);
  const lines = [
    'Business Enquiry — Gmaastar Instruments – Machine Controls',
    `Full Name: ${s.fullName}`,
    s.companyName ? `Company: ${s.companyName}` : null,
    `Email: ${s.email}`,
    `Phone: ${s.phone}`,
    `Interested Product: ${s.interestedProduct}`,
    `Message: ${s.message}`,
  ].filter((line): line is string => Boolean(line));

  return lines.join('\n');
}
