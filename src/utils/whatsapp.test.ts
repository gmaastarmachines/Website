import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppChatUrl,
  WHATSAPP_CONTACTS,
  WHATSAPP_PREFILLED_MESSAGE,
} from './whatsapp';

test('WHATSAPP_CONTACTS defines the two official phone numbers independently', () => {
  assert.equal(WHATSAPP_CONTACTS.length, 2);
  assert.equal(WHATSAPP_CONTACTS[0].display, '+91 99090 02578');
  assert.equal(WHATSAPP_CONTACTS[0].e164Digits, '919909002578');
  assert.equal(WHATSAPP_CONTACTS[1].display, '+91 99253 84153');
  assert.equal(WHATSAPP_CONTACTS[1].e164Digits, '919925384153');
});

test('buildWhatsAppChatUrl produces official wa.me links with accurately encoded pre-filled message for both numbers', () => {
  for (const contact of WHATSAPP_CONTACTS) {
    const urlString = buildWhatsAppChatUrl(contact.e164Digits);
    assert.ok(urlString.startsWith(`https://wa.me/${contact.e164Digits}?text=`));

    const parsed = new URL(urlString);
    assert.equal(parsed.origin, 'https://wa.me');
    assert.equal(parsed.pathname, `/${contact.e164Digits}`);
    assert.equal(parsed.searchParams.get('text'), WHATSAPP_PREFILLED_MESSAGE);
  }
});

test('buildWhatsAppChatUrl strips formatting characters and rejects empty numbers', () => {
  const urlString = buildWhatsAppChatUrl('+91 99090 02578', 'Hello');
  assert.equal(urlString, 'https://wa.me/919909002578?text=Hello');
  assert.throws(() => buildWhatsAppChatUrl('---'), /must contain digits/);
});
