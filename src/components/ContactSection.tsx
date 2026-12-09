import React, {useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  ClipboardCopy,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {COMPANY_PROFILE} from '../data/company';
import {getEnquiryProductOptions} from '../utils/catalogHelpers';
import {
  formatEnquirySummary,
  validateEnquiryInput,
  type EnquiryFormInput,
  type EnquiryValidationErrors,
} from '../utils/enquiryValidation';
import {CompanyLocationMap} from './CompanyLocationMap';
import {SocialLinksBar} from './SocialLinksBar';

interface ContactSectionProps {
  preselectedProduct: string;
}

interface SubmissionState {
  type: 'idle' | 'submitting' | 'delivered' | 'unconfigured' | 'error';
  message?: string;
  referenceId?: string;
  requiredEnvVars?: string[];
  submittedSummary?: string;
}

const PRODUCT_OPTIONS = getEnquiryProductOptions();

export const ContactSection: React.FC<ContactSectionProps> = ({preselectedProduct}) => {
  const [formData, setFormData] = useState<EnquiryFormInput>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    interestedProduct: preselectedProduct || PRODUCT_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({type: 'idle'});
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({
        ...prev,
        interestedProduct: PRODUCT_OPTIONS.includes(preselectedProduct)
          ? preselectedProduct
          : PRODUCT_OPTIONS[0],
      }));
    }
  }, [preselectedProduct]);

  const handleFieldChange = (field: keyof EnquiryFormInput, value: string) => {
    setFormData((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlightRef.current) return;
    setCopiedSummary(false);

    const validation = validateEnquiryInput(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmission({
        type: 'error',
        message: 'Please review and complete the highlighted required fields.',
      });
      return;
    }

    inFlightRef.current = true;
    setErrors({});
    setSubmission({type: 'submitting'});

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          ...validation.sanitized,
          website: honeypot,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json') ? await response.json() : null;

      if (!payload || typeof payload !== 'object') {
        setSubmission({
          type: 'error',
          message:
            'The enquiry server returned an unexpected response. Please try again in a moment or call Gmaastar Instruments directly.',
        });
        return;
      }

      if (response.status === 400 && payload.errors) {
        setErrors(payload.errors);
        setSubmission({
          type: 'error',
          message: payload.message || 'Please check your enquiry details.',
        });
        return;
      }

      if (payload.delivered === true) {
        setSubmission({
          type: 'delivered',
          referenceId: payload.referenceId,
          message: payload.message,
        });
        setFormData({
          fullName: '',
          companyName: '',
          email: '',
          phone: '',
          interestedProduct: preselectedProduct || PRODUCT_OPTIONS[0],
          message: '',
        });
        setHoneypot('');
        return;
      }

      if (payload.status === 'delivery_not_configured') {
        setSubmission({
          type: 'unconfigured',
          referenceId: payload.referenceId,
          requiredEnvVars: payload.requiredEnvVars || [
            'SMTP_HOST',
            'SMTP_PORT',
            'SMTP_USER',
            'SMTP_PASS',
            'COMPANY_CONTACT_EMAIL',
          ],
          message: payload.message,
          submittedSummary: formatEnquirySummary(validation.sanitized),
        });
        return;
      }

      setSubmission({
        type: 'error',
        message:
          payload.message ||
          'Unable to submit your enquiry right now. Please contact Gmaastar Instruments by phone.',
      });
    } catch {
      setSubmission({
        type: 'error',
        message:
          'Unable to reach the enquiry service right now. Please call Gmaastar Instruments directly.',
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleCopySummary = async () => {
    if (!submission.submittedSummary || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submission.submittedSummary);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[var(--surface-alt)] transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[var(--accent-text)]">
            Contact &amp; Business Enquiries
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight headline-balance">
            Connect with Gmaastar Instruments – Machine Controls
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Reach our Rajkot manufacturing office directly by telephone or submit a product enquiry
            below.
          </p>
        </div>

        {/* Main 2-Column Split: Verified Contact Details & Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Verified Contact Card + Social Media */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {/* Contact Person */}
              <div className="p-6 flex items-start gap-4">
                <User
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[var(--text-muted)]">Executive Contact</p>
                  <p className="font-display font-semibold text-base text-[var(--text-primary)]">
                    {COMPANY_PROFILE.contactPerson.name}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {COMPANY_PROFILE.contactPerson.role}
                  </p>
                </div>
              </div>

              {/* Verified Mobile Numbers */}
              <div className="p-6 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Official Mobile Numbers
                  </p>
                  <div className="space-y-1.5">
                    {COMPANY_PROFILE.phones.map((phone) => (
                      <div key={phone.href}>
                        <a
                          href={phone.href}
                          className="font-mono tabular-nums text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
                        >
                          {phone.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Address */}
              <div className="p-6 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Official Business Address
                  </p>
                  <address className="not-italic text-sm text-[var(--text-secondary)] leading-relaxed space-y-0.5">
                    {COMPANY_PROFILE.officialAddress.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                </div>
              </div>

              {/* Official Email */}
              {COMPANY_PROFILE.email && (
                <div className="p-6 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5 text-sm">
                    <p className="text-xs font-medium text-[var(--text-muted)]">Email</p>
                    <a
                      href={`mailto:${COMPANY_PROFILE.email}`}
                      className="font-medium text-[var(--accent-text)] hover:underline break-all"
                    >
                      {COMPANY_PROFILE.email}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Social Media Channels */}
            <div className="rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-3">
              <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">
                Official Social Channels
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Follow our official Instagram account. Facebook and YouTube profiles will activate
                as soon as official links are provided.
              </p>
              <SocialLinksBar />
            </div>
          </div>

          {/* Right Column: Business Enquiry Form */}
          <div className="lg:col-span-7 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                Business Enquiry Form
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Provide your requirements below. All required fields are validated before
                submission.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden spam-trap field — ignored by real visitors */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-full-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'enquiry-full-name-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[var(--surface-card-muted)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)] ${
                      errors.fullName ? 'border-red-400' : 'border-[var(--border-strong)]'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p
                      id="enquiry-full-name-error"
                      className="text-xs text-red-400"
                      role="alert"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-company-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Company Name
                  </label>
                  <input
                    id="enquiry-company-name"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    value={formData.companyName}
                    onChange={(e) => handleFieldChange('companyName', e.target.value)}
                    aria-invalid={Boolean(errors.companyName)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[var(--surface-card-muted)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)] ${
                      errors.companyName ? 'border-red-400' : 'border-[var(--border-strong)]'
                    }`}
                    placeholder="Organization or plant name"
                  />
                  {errors.companyName && (
                    <p className="text-xs text-red-400" role="alert">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-email"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[var(--surface-card-muted)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)] ${
                      errors.email ? 'border-red-400' : 'border-[var(--border-strong)]'
                    }`}
                    placeholder="name@company.com"
                  />
                  {errors.email && (
                    <p id="enquiry-email-error" className="text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-md border bg-[var(--surface-card-muted)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)] ${
                      errors.phone ? 'border-red-400' : 'border-[var(--border-strong)]'
                    }`}
                    placeholder="+91 00000 00000"
                  />
                  {errors.phone && (
                    <p id="enquiry-phone-error" className="text-xs text-red-400" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Interested Product */}
              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-product"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Interested Product <span className="text-red-400">*</span>
                </label>
                <select
                  id="enquiry-product"
                  name="interestedProduct"
                  value={formData.interestedProduct}
                  onChange={(e) => handleFieldChange('interestedProduct', e.target.value)}
                  aria-invalid={Boolean(errors.interestedProduct)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[var(--border-strong)] bg-[var(--surface-card-muted)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)]"
                >
                  {PRODUCT_OPTIONS.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#0D1B31] text-[#F8FAFC]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                {errors.interestedProduct && (
                  <p className="text-xs text-red-400" role="alert">
                    {errors.interestedProduct}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message / Requirements <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[var(--surface-card-muted)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 focus:border-[var(--accent-text)] ${
                    errors.message ? 'border-red-400' : 'border-[var(--border-strong)]'
                  }`}
                  placeholder="Describe your balancing machine or control panel requirement."
                />
                {errors.message && (
                  <p id="enquiry-message-error" className="text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submission.type === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submission.type === 'submitting' ? 'Submitting Enquiry…' : 'Submit Enquiry'}
                  </span>
                </button>
                <p className="text-xs text-[var(--text-muted)]">
                  Fields marked with <span className="text-red-400">*</span> are required.
                </p>
              </div>
            </form>

            {/* Submission Feedback Banners (Honest — Never Fakes Email Delivery) */}
            {submission.type === 'delivered' && (
              <div
                role="status"
                className="rounded-md border border-emerald-700/60 bg-emerald-950/60 p-4 flex items-start gap-3 text-emerald-100"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-white">Enquiry Submitted Successfully</p>
                  <p>{submission.message}</p>
                  {submission.referenceId && (
                    <p className="text-xs font-mono tabular-nums text-emerald-300">
                      Reference ID: {submission.referenceId}
                    </p>
                  )}
                </div>
              </div>
            )}

            {submission.type === 'unconfigured' && (
              <div
                role="status"
                data-testid="enquiry-unconfigured-notice"
                className="rounded-md border border-amber-700/60 bg-amber-950/55 p-5 space-y-3 text-amber-100"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-white">
                      Enquiry Validated — Email Delivery Service Not Yet Configured
                    </p>
                    <p className="leading-relaxed text-amber-100/90">
                      Your form details passed validation, however Gmail SMTP email delivery is not
                      configured on the server yet. Configure{' '}
                      <span className="font-mono text-xs font-medium text-amber-200">
                        {(submission.requiredEnvVars || []).join(', ')}
                      </span>{' '}
                      in your server or Vercel environment variables to enable live email delivery.
                    </p>
                    <p className="leading-relaxed text-amber-100/90">
                      For immediate assistance, please call{' '}
                      <strong className="text-white">{COMPANY_PROFILE.contactPerson.name}</strong> at{' '}
                      <a
                        href={COMPANY_PROFILE.phones[0].href}
                        className="font-mono underline font-medium text-amber-200 hover:text-white"
                      >
                        {COMPANY_PROFILE.phones[0].display}
                      </a>{' '}
                      or{' '}
                      <a
                        href={COMPANY_PROFILE.phones[1].href}
                        className="font-mono underline font-medium text-amber-200 hover:text-white"
                      >
                        {COMPANY_PROFILE.phones[1].display}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                {submission.submittedSummary && (
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-100 bg-amber-900/50 border border-amber-700/70 hover:bg-amber-900/80 rounded-md transition-colors cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <ClipboardCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                          <span>Enquiry Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Enquiry Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {submission.type === 'error' && submission.message && (
              <div
                role="alert"
                className="rounded-md border border-red-700/60 bg-red-950/55 p-4 flex items-start gap-3 text-red-100"
              >
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm">{submission.message}</p>
              </div>
            )}
          </div>
        </div>

        {/* Google Maps Platform Location Section */}
        <div className="rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 sm:p-8">
          <CompanyLocationMap />
        </div>
      </div>
    </section>
  );
};
