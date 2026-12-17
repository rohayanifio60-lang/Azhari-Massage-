import {
  BOOKING_CODE_PREFIX,
  BRAND_NAME,
  DurationMinutes,
  MASSAGE_SERVICES,
  WHATSAPP_RAW,
} from '../data/services';

export type TherapistGenderPreference = 'Wanita' | 'Pria' | 'Bebas (Tercepat)';
export type LocationType = 'Rumah' | 'Apartemen' | 'Hotel' | 'Kos';

export interface BookingFormInput {
  customerName: string;
  customerWhatsapp: string;
  city: string;
  locationType: LocationType;
  address: string;
  serviceId: string;
  duration: DurationMinutes;
  therapistCount: number;
  therapistGender: TherapistGenderPreference;
  bookingDate: string;
  bookingTime: string;
  notes: string;
}

export interface BookingValidationErrors {
  customerName?: string;
  customerWhatsapp?: string;
  city?: string;
  address?: string;
  bookingDate?: string;
  bookingTime?: string;
}

export interface BookingConfirmationRecord {
  bookingCode: string;
  createdAtIso: string;
  serviceName: string;
  duration: DurationMinutes;
  therapistCount: number;
  unitPrice: number;
  transportFee: number;
  totalPrice: number;
  input: BookingFormInput;
  whatsappMessage: string;
  whatsappUrl: string;
}

export function normalizePhoneToWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

export function isValidIndonesianPhone(phone: string): boolean {
  const normalized = normalizePhoneToWhatsapp(phone);
  return /^628\d{7,12}$/.test(normalized);
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getServiceById(serviceId: string) {
  return MASSAGE_SERVICES.find((service) => service.id === serviceId) ?? MASSAGE_SERVICES[0];
}

export function calculateBookingPricing(
  serviceId: string,
  duration: DurationMinutes,
  therapistCount: number
): {
  serviceName: string;
  unitPrice: number;
  transportFee: number;
  totalPrice: number;
  safeCount: number;
} {
  const service = getServiceById(serviceId);
  const safeCount = Math.max(1, Math.min(4, Math.floor(therapistCount || 1)));
  const unitPrice = duration === 120 ? service.price120 : service.price90;
  const transportFee = 0;
  const totalPrice = unitPrice * safeCount + transportFee;

  return {
    serviceName: service.name,
    unitPrice,
    transportFee,
    totalPrice,
    safeCount,
  };
}

export function validateBookingInput(input: BookingFormInput): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!input.customerName || input.customerName.trim().length < 2) {
    errors.customerName = 'Mohon isi nama lengkap minimal 2 huruf.';
  }

  if (!input.customerWhatsapp || !isValidIndonesianPhone(input.customerWhatsapp)) {
    errors.customerWhatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).';
  }

  if (!input.city || input.city.trim().length < 2) {
    errors.city = 'Pilih atau ketik kota lokasi Anda.';
  }

  if (!input.address || input.address.trim().length < 10) {
    errors.address = 'Tuliskan alamat lengkap (jalan, nomor, atau nama hotel/apartemen).';
  }

  if (!input.bookingDate) {
    errors.bookingDate = 'Pilih tanggal layanan.';
  }

  if (!input.bookingTime) {
    errors.bookingTime = 'Pilih jam kedatangan terapis.';
  }

  return errors;
}

export function generateBookingCode(now: Date = new Date(), randomSeed?: number): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand =
    typeof randomSeed === 'number'
      ? Math.abs(Math.floor(randomSeed)) % 10000
      : Math.floor(1000 + Math.random() * 9000);
  return `${BOOKING_CODE_PREFIX}-${yy}${mm}${dd}-${String(rand).padStart(4, '0')}`;
}

export function buildWhatsappMessage(params: {
  bookingCode: string;
  input: BookingFormInput;
  serviceName: string;
  unitPrice: number;
  totalPrice: number;
}): string {
  const { bookingCode, input, serviceName, unitPrice, totalPrice } = params;
  const lines = [
    `*KONFIRMASI PEMESANAN INSTAN - ${BRAND_NAME.toUpperCase()}*`,
    `Kode Booking: ${bookingCode}`,
    ``,
    `*Data Pelanggan*`,
    `• Nama: ${input.customerName.trim()}`,
    `• No. WhatsApp: ${input.customerWhatsapp.trim()}`,
    `• Kota/Area: ${input.city.trim()}`,
    `• Tipe Lokasi: ${input.locationType}`,
    `• Alamat Lengkap: ${input.address.trim()}`,
    ``,
    `*Detail Perawatan*`,
    `• Layanan: ${serviceName}`,
    `• Durasi: ${input.duration} Menit`,
    `• Jumlah Terapis: ${input.therapistCount} Orang`,
    `• Preferensi Terapis: ${input.therapistGender}`,
    `• Jadwal: ${input.bookingDate} pukul ${input.bookingTime}`,
    input.notes.trim() ? `• Catatan: ${input.notes.trim()}` : `• Catatan: -`,
    ``,
    `*Rincian Biaya*`,
    `• Tarif Paket: ${formatRupiah(unitPrice)} × ${input.therapistCount}`,
    `• Biaya Transportasi: Gratis (Rp 0)`,
    `• *Total Pembayaran: ${formatRupiah(totalPrice)}*`,
    ``,
    `Mohon konfirmasi ketersediaan terapis terdekat. Terima kasih.`,
  ];

  return lines.join('\n');
}

export function buildWhatsappUrl(message: string, targetPhone: string = WHATSAPP_RAW): string {
  const normalizedTarget = normalizePhoneToWhatsapp(targetPhone);
  return `https://wa.me/${normalizedTarget}?text=${encodeURIComponent(message)}`;
}

export function createInstantBookingConfirmation(
  input: BookingFormInput,
  now: Date = new Date(),
  randomSeed?: number
): BookingConfirmationRecord {
  const pricing = calculateBookingPricing(input.serviceId, input.duration, input.therapistCount);
  const bookingCode = generateBookingCode(now, randomSeed);
  const whatsappMessage = buildWhatsappMessage({
    bookingCode,
    input: {
      ...input,
      therapistCount: pricing.safeCount,
    },
    serviceName: pricing.serviceName,
    unitPrice: pricing.unitPrice,
    totalPrice: pricing.totalPrice,
  });

  return {
    bookingCode,
    createdAtIso: now.toISOString(),
    serviceName: pricing.serviceName,
    duration: input.duration,
    therapistCount: pricing.safeCount,
    unitPrice: pricing.unitPrice,
    transportFee: pricing.transportFee,
    totalPrice: pricing.totalPrice,
    input: {
      ...input,
      therapistCount: pricing.safeCount,
    },
    whatsappMessage,
    whatsappUrl: buildWhatsappUrl(whatsappMessage, WHATSAPP_RAW),
  };
}
