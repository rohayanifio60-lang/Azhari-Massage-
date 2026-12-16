import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsappMessage,
  buildWhatsappUrl,
  calculateBookingPricing,
  createInstantBookingConfirmation,
  generateBookingCode,
  isValidIndonesianPhone,
  normalizePhoneToWhatsapp,
  validateBookingInput,
  type BookingFormInput,
} from './booking';
import { WHATSAPP_RAW } from '../data/services';

test('normalizes Indonesian phone numbers to 62 format including target 08889024736', () => {
  assert.equal(normalizePhoneToWhatsapp('08889024736'), '628889024736');
  assert.equal(normalizePhoneToWhatsapp('0888-9024-736'), '628889024736');
  assert.equal(normalizePhoneToWhatsapp('+62 812-3456-7890'), '6281234567890');
  assert.equal(normalizePhoneToWhatsapp('81234567890'), '6281234567890');
});

test('validates Indonesian WhatsApp phone numbers accurately', () => {
  assert.equal(isValidIndonesianPhone('08889024736'), true);
  assert.equal(isValidIndonesianPhone('0888-9024-736'), true);
  assert.equal(isValidIndonesianPhone('+628123456789'), true);
  assert.equal(isValidIndonesianPhone('12345'), false);
  assert.equal(isValidIndonesianPhone(''), false);
});

test('calculates pricing accurately with free transport and therapist multiplier', () => {
  const single = calculateBookingPricing('full-body-massage', 90, 1);
  assert.equal(single.unitPrice, 253500);
  assert.equal(single.transportFee, 0);
  assert.equal(single.totalPrice, 253500);

  const couple = calculateBookingPricing('full-body-totok-wajah', 120, 2);
  assert.equal(couple.unitPrice, 338000);
  assert.equal(couple.totalPrice, 676000);
});

test('validates required booking fields and catches incomplete entries', () => {
  const empty: BookingFormInput = {
    customerName: '',
    customerWhatsapp: '123',
    city: '',
    locationType: 'Rumah',
    address: 'pendek',
    serviceId: 'full-body-massage',
    duration: 90,
    therapistCount: 1,
    therapistGender: 'Wanita',
    bookingDate: '',
    bookingTime: '',
    notes: '',
  };

  const errors = validateBookingInput(empty);
  assert.ok(errors.customerName);
  assert.ok(errors.customerWhatsapp);
  assert.ok(errors.city);
  assert.ok(errors.address);
  assert.ok(errors.bookingDate);
  assert.ok(errors.bookingTime);
});

test('creates instant confirmation record with Azhari Home Service Massage branding and 628889024736 wa.me URL', () => {
  const validInput: BookingFormInput = {
    customerName: 'Budi Santoso',
    customerWhatsapp: '081234567890',
    city: 'Jakarta Pusat',
    locationType: 'Apartemen',
    address: 'Jl. Kebon Sirih Barat I No.115, Menteng',
    serviceId: 'full-body-totok-wajah',
    duration: 120,
    therapistCount: 1,
    therapistGender: 'Bebas (Tercepat)',
    bookingDate: '2026-12-16',
    bookingTime: '23:00',
    notes: 'Minta tekanan sedang',
  };

  assert.deepEqual(validateBookingInput(validInput), {});
  const code = generateBookingCode(new Date('2026-12-16T10:00:00Z'), 4821);
  assert.equal(code, 'AZH-261216-4821');

  const confirmation = createInstantBookingConfirmation(
    validInput,
    new Date('2026-12-16T10:00:00Z'),
    4821
  );

  assert.equal(confirmation.bookingCode, 'AZH-261216-4821');
  assert.equal(confirmation.totalPrice, 338000);
  assert.ok(confirmation.whatsappUrl.startsWith(`https://wa.me/${normalizePhoneToWhatsapp(WHATSAPP_RAW)}?text=`));
  assert.ok(confirmation.whatsappMessage.includes('AZHARI HOME SERVICE MASSAGE'));
  assert.ok(confirmation.whatsappMessage.includes('Budi Santoso'));
  assert.ok(confirmation.whatsappMessage.includes('Full Body + Totok Wajah'));

  const directUrl = buildWhatsappUrl('Halo Azhari Home Service Massage');
  assert.equal(directUrl, 'https://wa.me/628889024736?text=Halo%20Azhari%20Home%20Service%20Massage');
});

test('buildWhatsappMessage handles empty notes gracefully', () => {
  const msg = buildWhatsappMessage({
    bookingCode: 'AZH-261216-1001',
    input: {
      customerName: 'Sari',
      customerWhatsapp: '08123456789',
      city: 'Bandung',
      locationType: 'Hotel',
      address: 'Jl. Dago No. 88 Kamar 302',
      serviceId: 'refleksi',
      duration: 90,
      therapistCount: 1,
      therapistGender: 'Wanita',
      bookingDate: '2026-12-16',
      bookingTime: '02:00',
      notes: '',
    },
    serviceName: 'Refleksi Kaki & Tangan',
    unitPrice: 253500,
    totalPrice: 253500,
  });
  assert.ok(msg.includes('Catatan: -'));
  assert.ok(msg.includes('Gratis (Rp 0)'));
});
