import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import {
  ALL_CITIES,
  DurationMinutes,
  MASSAGE_SERVICES,
  WHATSAPP_DISPLAY,
} from '../data/services';
import {
  BookingConfirmationRecord,
  BookingFormInput,
  BookingValidationErrors,
  LocationType,
  TherapistGenderPreference,
  buildWhatsappUrl,
  calculateBookingPricing,
  createInstantBookingConfirmation,
  formatRupiah,
  validateBookingInput,
} from '../utils/booking';

interface BookingSectionProps {
  formData: BookingFormInput;
  onChangeFormData: (updater: (prev: BookingFormInput) => BookingFormInput) => void;
  confirmation: BookingConfirmationRecord | null;
  onConfirmBooking: (record: BookingConfirmationRecord) => void;
  onResetConfirmation: () => void;
}

const LOCATION_TYPES: LocationType[] = ['Rumah', 'Apartemen', 'Hotel', 'Kos'];
const GENDER_OPTIONS: { value: TherapistGenderPreference; label: string }[] = [
  { value: 'Wanita', label: 'Wanita' },
  { value: 'Pria', label: 'Pria' },
  { value: 'Bebas (Tercepat)', label: 'Bebas' },
];
const TIME_SLOTS = Array.from({ length: 24 }, (_, hour) =>
  `${String(hour).padStart(2, '0')}:00`
);

export function BookingSection({
  formData,
  onChangeFormData,
  confirmation,
  onConfirmBooking,
  onResetConfirmation,
}: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [copiedMessage, setCopiedMessage] = useState(false);
  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const justConfirmedRef = useRef(false);

  const livePricing = useMemo(
    () =>
      calculateBookingPricing(
        formData.serviceId,
        formData.duration,
        formData.therapistCount
      ),
    [formData.serviceId, formData.duration, formData.therapistCount]
  );

  useEffect(() => {
    if (confirmation && justConfirmedRef.current) {
      justConfirmedRef.current = false;
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [confirmation]);

  const updateField = <K extends keyof BookingFormInput>(
    field: K,
    value: BookingFormInput[K]
  ) => {
    onChangeFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof BookingValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingInput(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    justConfirmedRef.current = true;
    const record = createInstantBookingConfirmation(formData);
    onConfirmBooking(record);
  };

  const handleCopyMessage = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.whatsappMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const directConsultationUrl = buildWhatsappUrl(
    `Halo Azhari Home Service Massage, saya ingin konsultasi jadwal pijat untuk area ${formData.city || 'Indonesia'}.`
  );

  return (
    <section id="pesan" className="border-b border-[#E2E7E4] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#14533C]">
            Formulir Pemesanan &amp; Konfirmasi Instan
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C17] sm:text-4xl [text-wrap:balance]">
            Pesan Terapis Sekarang, Terhubung Langsung ke WhatsApp
          </h2>
          <p className="mt-3 text-base text-[#4B5B52]">
            Lengkapi jadwal dan alamat kunjungan Anda. Sistem akan langsung menerbitkan kode
            konfirmasi beserta pesan WhatsApp terstruktur ke nomor resmi{' '}
            <span className="font-mono font-semibold text-[#111C17] tabular-nums whitespace-nowrap">
              {WHATSAPP_DISPLAY}
            </span>
            .
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#DCE3DF] bg-[#FBFBFB] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Nama Lengkap */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="booking-name"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  placeholder="Contoh: Budi Santoso"
                  value={formData.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={errors.customerName ? 'error-name' : undefined}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#7E8C84] focus:border-[#14533C] focus:outline-none ${
                    errors.customerName ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                  }`}
                />
                {errors.customerName && (
                  <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.customerName}</span>
                  </p>
                )}
              </div>

              {/* Nomor WhatsApp */}
              <div>
                <label
                  htmlFor="booking-whatsapp"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="booking-whatsapp"
                  name="customerWhatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Contoh: 081234567890"
                  value={formData.customerWhatsapp}
                  onChange={(e) => updateField('customerWhatsapp', e.target.value)}
                  aria-invalid={Boolean(errors.customerWhatsapp)}
                  aria-describedby={errors.customerWhatsapp ? 'error-whatsapp' : undefined}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm text-[#111C17] tabular-nums placeholder:font-sans placeholder:text-[#7E8C84] focus:border-[#14533C] focus:outline-none ${
                    errors.customerWhatsapp ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                  }`}
                />
                {errors.customerWhatsapp && (
                  <p
                    id="error-whatsapp"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.customerWhatsapp}</span>
                  </p>
                )}
              </div>

              {/* Kota / Area */}
              <div>
                <label
                  htmlFor="booking-city"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Kota / Area Layanan
                </label>
                <select
                  id="booking-city"
                  name="city"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'error-city' : undefined}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111C17] focus:border-[#14533C] focus:outline-none ${
                    errors.city ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                  }`}
                >
                  <option value="">Pilih kota layanan</option>
                  {ALL_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p id="error-city" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.city}</span>
                  </p>
                )}
              </div>

              {/* Tipe Lokasi */}
              <div>
                <span className="block text-sm font-semibold text-[#111C17]">Tipe Lokasi</span>
                <div
                  role="group"
                  aria-label="Tipe lokasi kunjungan"
                  className="mt-1.5 flex flex-wrap gap-1 rounded-lg border border-[#CFD8D3] bg-[#EFF3F1] p-1"
                >
                  {LOCATION_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField('locationType', type)}
                      aria-pressed={formData.locationType === type}
                      className={`min-h-[36px] flex-1 rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        formData.locationType === type
                          ? 'bg-white text-[#14533C] shadow-xs'
                          : 'text-[#4B5B52] hover:text-[#111C17]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Alamat Lengkap */}
            <div className="mt-5">
              <label
                htmlFor="booking-address"
                className="block text-sm font-semibold text-[#111C17]"
              >
                Alamat Lengkap / Nama Hotel / Tower Apartemen
              </label>
              <textarea
                id="booking-address"
                name="address"
                rows={2}
                placeholder="Contoh: Jl. Kemang Raya No. 18, Jakarta Selatan (atau nama hotel beserta nomor kamar)"
                value={formData.address}
                onChange={(e) => updateField('address', e.target.value)}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'error-address' : undefined}
                className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#7E8C84] focus:border-[#14533C] focus:outline-none ${
                  errors.address ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                }`}
              />
              {errors.address && (
                <p id="error-address" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>

            {/* Pilihan Layanan & Durasi */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Pilihan Layanan
                </label>
                <select
                  id="booking-service"
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={(e) => updateField('serviceId', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#CFD8D3] bg-white px-3.5 py-2.5 text-sm text-[#111C17] focus:border-[#14533C] focus:outline-none"
                >
                  {MASSAGE_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#111C17]">Durasi Terapi</span>
                <div
                  role="group"
                  aria-label="Pilih durasi sesi pijat"
                  className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg border border-[#CFD8D3] bg-[#EFF3F1] p-1"
                >
                  {([90, 120] as DurationMinutes[]).map((minutes) => (
                    <button
                      key={minutes}
                      type="button"
                      onClick={() => updateField('duration', minutes)}
                      aria-pressed={formData.duration === minutes}
                      className={`min-h-[38px] rounded-md px-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                        formData.duration === minutes
                          ? 'bg-[#14533C] text-white'
                          : 'text-[#314038] hover:text-[#111C17]'
                      }`}
                    >
                      {minutes} Menit
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preferensi Gender Terapis & Jumlah Terapis */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-sm font-semibold text-[#111C17]">
                  Preferensi Terapis
                </span>
                <div
                  role="group"
                  aria-label="Pilih preferensi jenis kelamin terapis"
                  className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-[#CFD8D3] bg-[#EFF3F1] p-1"
                >
                  {GENDER_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('therapistGender', option.value)}
                      aria-pressed={formData.therapistGender === option.value}
                      className={`min-h-[38px] rounded-md px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        formData.therapistGender === option.value
                          ? 'bg-white text-[#14533C] shadow-xs'
                          : 'text-[#4B5B52] hover:text-[#111C17]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-count"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Jumlah Terapis / Orang
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah terapis"
                    onClick={() =>
                      updateField('therapistCount', Math.max(1, formData.therapistCount - 1))
                    }
                    className="inline-flex h-[40px] w-[44px] items-center justify-center rounded-lg border border-[#CFD8D3] bg-white text-base font-semibold text-[#111C17] hover:bg-[#EFF3F1]"
                  >
                    -
                  </button>
                  <input
                    id="booking-count"
                    type="number"
                    min={1}
                    max={4}
                    readOnly
                    value={formData.therapistCount}
                    className="h-[40px] w-full rounded-lg border border-[#CFD8D3] bg-white text-center font-mono text-sm font-semibold text-[#111C17] tabular-nums"
                  />
                  <button
                    type="button"
                    aria-label="Tambah jumlah terapis"
                    onClick={() =>
                      updateField('therapistCount', Math.min(4, formData.therapistCount + 1))
                    }
                    className="inline-flex h-[40px] w-[44px] items-center justify-center rounded-lg border border-[#CFD8D3] bg-white text-base font-semibold text-[#111C17] hover:bg-[#EFF3F1]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Tanggal & Jam Kedatangan */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Tanggal Layanan
                </label>
                <input
                  id="booking-date"
                  name="bookingDate"
                  type="date"
                  value={formData.bookingDate}
                  onChange={(e) => updateField('bookingDate', e.target.value)}
                  aria-invalid={Boolean(errors.bookingDate)}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm text-[#111C17] focus:border-[#14533C] focus:outline-none ${
                    errors.bookingDate ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                  }`}
                />
                {errors.bookingDate && (
                  <p className="mt-1.5 text-xs text-[#B42318]">{errors.bookingDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-sm font-semibold text-[#111C17]"
                >
                  Jam Kedatangan
                </label>
                <select
                  id="booking-time"
                  name="bookingTime"
                  value={formData.bookingTime}
                  onChange={(e) => updateField('bookingTime', e.target.value)}
                  aria-invalid={Boolean(errors.bookingTime)}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm text-[#111C17] focus:border-[#14533C] focus:outline-none ${
                    errors.bookingTime ? 'border-[#B42318]' : 'border-[#CFD8D3]'
                  }`}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      Pukul {slot}
                    </option>
                  ))}
                </select>
                {errors.bookingTime && (
                  <p className="mt-1.5 text-xs text-[#B42318]">{errors.bookingTime}</p>
                )}
              </div>
            </div>

            {/* Catatan Tambahan */}
            <div className="mt-5">
              <label
                htmlFor="booking-notes"
                className="block text-sm font-semibold text-[#111C17]"
              >
                Catatan Khusus (Opsional)
              </label>
              <input
                id="booking-notes"
                name="notes"
                type="text"
                placeholder="Contoh: Fokus area punggung kanan, tekanan pijatan sedang"
                value={formData.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CFD8D3] bg-white px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#7E8C84] focus:border-[#14533C] focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <div className="mt-7 flex flex-col gap-3 border-t border-[#E6ECE8] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#526259]">Total Estimasi Pembayaran</p>
                <p
                  data-testid="live-total-price"
                  className="font-mono text-2xl font-semibold text-[#111C17] tabular-nums"
                >
                  {formatRupiah(livePricing.totalPrice)}
                </p>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14533C] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
              >
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>Konfirmasi Pesanan Instan</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live Summary OR Instant Confirmation Ticket */}
          <div ref={confirmationRef} className="lg:col-span-5">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="instant-confirmation-panel"
                className="rounded-2xl border border-[#14533C] bg-[#F3F8F5] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D2E2D8] pb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14533C]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Konfirmasi Instan Terbit</span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#111C17]">
                      Siap Dikirim ke WhatsApp
                    </h3>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block text-xs text-[#4B5B52]">Kode Booking</span>
                    <span
                      data-testid="booking-code"
                      className="font-mono text-sm font-semibold text-[#111C17] tabular-nums whitespace-nowrap"
                    >
                      {confirmation.bookingCode}
                    </span>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Pelanggan</dt>
                    <dd className="text-right font-medium text-[#111C17]">
                      {confirmation.input.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Layanan</dt>
                    <dd className="text-right font-medium text-[#111C17]">
                      {confirmation.serviceName} ({confirmation.duration} mnt)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Lokasi</dt>
                    <dd className="text-right font-medium text-[#111C17]">
                      {confirmation.input.locationType} · {confirmation.input.city}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Jadwal</dt>
                    <dd className="text-right font-mono font-medium text-[#111C17] tabular-nums">
                      {confirmation.input.bookingDate} · {confirmation.input.bookingTime}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Terapis</dt>
                    <dd className="text-right font-medium text-[#111C17]">
                      {confirmation.therapistCount} Orang ({confirmation.input.therapistGender})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#D2E2D8] pt-3">
                    <dt className="font-semibold text-[#111C17]">Total (Gratis Transport)</dt>
                    <dd className="font-mono text-lg font-semibold text-[#14533C] tabular-nums">
                      {formatRupiah(confirmation.totalPrice)}
                    </dd>
                  </div>
                </dl>

                {/* Preview of Formatted WhatsApp Message */}
                <div className="mt-5 rounded-xl border border-[#D2E2D8] bg-white p-3.5">
                  <div className="flex items-center justify-between gap-2 pb-2">
                    <span className="text-xs font-semibold text-[#314038]">
                      Pratinjau Pesan WhatsApp ({WHATSAPP_DISPLAY})
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#14533C] hover:bg-[#EFF5F2]"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin Teks</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#33423A]">
                    {confirmation.whatsappMessage}
                  </pre>
                </div>

                {/* Primary WhatsApp Launch CTA */}
                <div className="mt-5 space-y-2.5">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="send-whatsapp-link"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#14533C] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Kirim ke WhatsApp ({WHATSAPP_DISPLAY})</span>
                  </a>

                  <button
                    type="button"
                    onClick={onResetConfirmation}
                    className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#C8D3CD] bg-white px-4 py-2 text-sm font-medium text-[#314038] transition-colors hover:bg-[#EFF3F1]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Ubah Data atau Buat Pesanan Baru</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#DCE3DF] bg-[#F7F8F7] p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold text-[#111C17]">
                  Ringkasan Biaya Transparan
                </h3>
                <p className="mt-1.5 text-sm text-[#4B5B52]">
                  Perhitungan otomatis diperbarui saat Anda memilih layanan, durasi, atau jumlah
                  terapis.
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#E2E7E4] pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Layanan dipilih</dt>
                    <dd className="text-right font-semibold text-[#111C17]">
                      {livePricing.serviceName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Durasi sesi</dt>
                    <dd className="text-right font-mono font-medium text-[#111C17] tabular-nums">
                      {formData.duration} Menit
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Tarif satuan</dt>
                    <dd className="text-right font-mono font-medium text-[#111C17] tabular-nums">
                      {formatRupiah(livePricing.unitPrice)} × {livePricing.safeCount}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4B5B52]">Biaya transportasi terapis</dt>
                    <dd className="text-right font-semibold text-[#14533C]">Gratis (Rp 0)</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#DCE3DF] pt-4">
                    <dt className="text-base font-semibold text-[#111C17]">Total Pembayaran</dt>
                    <dd className="font-mono text-xl font-semibold text-[#14533C] tabular-nums">
                      {formatRupiah(livePricing.totalPrice)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 rounded-xl border border-[#DCE3DF] bg-white p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#14533C]"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-[#42524A]">
                      <p className="font-semibold text-[#111C17]">
                        Jaminan Konfirmasi Instan WhatsApp
                      </p>
                      <p className="mt-1 leading-relaxed">
                        Pembayaran dapat dilakukan tunai atau transfer setelah sesi selesai. Klik{' '}
                        <strong>Konfirmasi Pesanan Instan</strong> di formulir untuk menerbitkan
                        kode booking Anda.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E2E7E4] pt-5">
                  <p className="text-xs text-[#526259]">
                    Butuh bantuan cepat sebelum memesan?
                  </p>
                  <a
                    href={directConsultationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#C8D3CD] bg-white px-4 py-2 text-sm font-semibold text-[#14533C] transition-colors hover:border-[#14533C] hover:bg-[#EFF5F2]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Tanya Admin via WhatsApp ({WHATSAPP_DISPLAY})</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
