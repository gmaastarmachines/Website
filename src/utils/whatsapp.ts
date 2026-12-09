export interface WhatsAppContactOption {
  id: string;
  display: string;
  e164Digits: string;
}

export const WHATSAPP_PREFILLED_MESSAGE = [
  'Hello Gmaaster Instruments Team,',
  '',
  'I visited your website and I’m interested in learning more about your products and industrial solutions.',
  '',
  'Could you please share more details about your products, technical specifications, pricing, and available services?',
  '',
  'I would appreciate it if your team could assist me with the necessary information.',
  '',
  'Thank you!',
].join('\n');

export const WHATSAPP_CONTACTS: WhatsAppContactOption[] = [
  {
    id: 'whatsapp-primary',
    display: '+91 99090 02578',
    e164Digits: '919909002578',
  },
  {
    id: 'whatsapp-secondary',
    display: '+91 99253 84153',
    e164Digits: '919925384153',
  },
];

/**
 * Builds an official WhatsApp click-to-chat URL with a properly URL-encoded pre-filled message.
 */
export function buildWhatsAppChatUrl(
  phoneDigits: string,
  message: string = WHATSAPP_PREFILLED_MESSAGE,
): string {
  const digitsOnly = phoneDigits.replace(/\D/g, '');
  if (!digitsOnly) {
    throw new Error('WhatsApp phone number must contain digits.');
  }
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
