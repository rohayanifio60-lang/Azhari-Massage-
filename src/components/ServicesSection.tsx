import { useState } from 'react';
import { ArrowUpRight, Check, Leaf } from 'lucide-react';
import { BRAND_NAME, DurationMinutes, MASSAGE_SERVICES, MassageService } from '../data/services';
import { formatRupiah } from '../utils/booking';
import fullBodyImg from '../assets/images/service_full_body_1797400170479.jpg';
import reflexologyImg from '../assets/images/service_reflexology_1797400170977.jpg';
import facialAcupressureImg from '../assets/images/service_facial_acupressure_1797400170898.jpg';

const BUNDLED_SERVICE_IMAGES: Record<string, string> = {
  'full-body-massage': fullBodyImg,
  refleksi: reflexologyImg,
  'full-body-totok-wajah': facialAcupressureImg,
};

interface ServicesSectionProps {
  selectedDuration: DurationMinutes;
  selectedServiceId: string;
  onChangeDuration: (duration: DurationMinutes) => void;
  onSelectService: (serviceId: string, duration: DurationMinutes) => void;
}

export function ServicesSection({
  selectedDuration,
  selectedServiceId,
  onChangeDuration,
  onSelectService,
}: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visualServices = MASSAGE_SERVICES.slice(0, 3);
  const additionalServices = MASSAGE_SERVICES.slice(3);

  const renderPrice = (service: MassageService) =>
    formatRupiah(selectedDuration === 120 ? service.price120 : service.price90);

  return (
    <section id="layanan" className="border-b border-[#E2E7E4] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header & Segmented Duration Control */}
        <div id="tarif" className="flex flex-col justify-between gap-6 border-b border-[#E8ECE9] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14533C]">Menu Perawatan &amp; Tarif Resmi</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C17] sm:text-4xl [text-wrap:balance]">
              Pilih Terapi Sesuai Kebutuhan Tubuh Anda
            </h2>
            <p className="mt-3 text-base text-[#4B5B52]">
              Seluruh tarif sudah bersih termasuk kunjungan terapis, minyak aromaterapi, dan gratis
              biaya transportasi ke lokasi Anda.
            </p>
          </div>

          <div className="shrink-0">
            <span className="mb-2 block text-xs font-medium text-[#526259]">
              Tampilkan tarif untuk durasi:
            </span>
            <div
              role="group"
              aria-label="Pilih durasi tampilan tarif"
              className="inline-flex items-center gap-1 rounded-xl border border-[#DCE3DF] bg-[#EFF3F1] p-1"
            >
              <button
                type="button"
                onClick={() => onChangeDuration(90)}
                aria-pressed={selectedDuration === 90}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                  selectedDuration === 90
                    ? 'bg-[#14533C] text-white'
                    : 'text-[#314038] hover:text-[#111C17]'
                }`}
              >
                90 Menit
              </button>
              <button
                type="button"
                onClick={() => onChangeDuration(120)}
                aria-pressed={selectedDuration === 120}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                  selectedDuration === 120
                    ? 'bg-[#14533C] text-white'
                    : 'text-[#314038] hover:text-[#111C17]'
                }`}
              >
                120 Menit
              </button>
            </div>
          </div>
        </div>

        {/* Top 3 Visual Services Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visualServices.map((service) => {
            const isSelected = selectedServiceId === service.id;
            const imgFailed = failedImages[service.id];
            const imgSrc = BUNDLED_SERVICE_IMAGES[service.id] ?? service.image;

            return (
              <article
                key={service.id}
                className={`flex flex-col overflow-hidden rounded-2xl border transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#14533C] bg-[#F4F8F6]'
                    : 'border-[#DCE3DF] bg-[#FBFBFB]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E5ECE8]">
                  {imgSrc && !imgFailed ? (
                    <img
                      src={imgSrc}
                      alt={service.imageAlt || service.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E4ECE7] to-[#D4E1D9] p-6 text-center">
                      <Leaf className="h-8 w-8 text-[#14533C]" aria-hidden="true" />
                      <span className="mt-2 font-display text-lg font-semibold text-[#111C17]">
                        {service.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs font-medium text-[#526259]">
                    <span>{service.code}.</span> <span aria-hidden="true">·</span>{' '}
                    <span>{service.tagline}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111C17]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5B52]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#E6ECE8] pt-4 text-sm text-[#2D3B33]">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14533C]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E6ECE8] pt-5">
                    <div>
                      <p className="text-xs text-[#526259]">
                        Durasi {selectedDuration} menit · Gratis transport
                      </p>
                      <p
                        className="mt-0.5 font-mono text-2xl font-semibold text-[#111C17] tabular-nums"
                        data-testid={`price-${service.id}`}
                      >
                        {renderPrice(service)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.id, selectedDuration)}
                      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                        isSelected
                          ? 'bg-[#14533C] text-white'
                          : 'border border-[#C8D3CD] bg-white text-[#14533C] hover:border-[#14533C] hover:bg-[#14533C] hover:text-white'
                      }`}
                    >
                      <span>{isSelected ? 'Terpilih' : 'Pilih Paket'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Remaining 3 Traditional & Combination Treatments as Typographic Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {additionalServices.map((service) => {
            const isSelected = selectedServiceId === service.id;

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#14533C] bg-[#F4F8F6]'
                    : 'border-[#DCE3DF] bg-[#FBFBFB]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-[#526259]">
                    <span>{service.code}.</span> <span aria-hidden="true">·</span>{' '}
                    <span>{service.tagline}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111C17]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5B52]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#E6ECE8] pt-4 text-sm text-[#2D3B33]">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14533C]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E6ECE8] pt-5">
                  <div>
                    <p className="text-xs text-[#526259]">
                      Durasi {selectedDuration} menit · Gratis transport
                    </p>
                    <p
                      className="mt-0.5 font-mono text-2xl font-semibold text-[#111C17] tabular-nums"
                      data-testid={`price-${service.id}`}
                    >
                      {renderPrice(service)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id, selectedDuration)}
                    className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                      isSelected
                        ? 'bg-[#14533C] text-white'
                        : 'border border-[#C8D3CD] bg-white text-[#14533C] hover:border-[#14533C] hover:bg-[#14533C] hover:text-white'
                    }`}
                  >
                    <span>{isSelected ? 'Terpilih' : 'Pilih Paket'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Rate Comparison Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#DCE3DF] bg-[#F7F8F7]">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E2E7E4] px-6 py-4 sm:flex-row sm:items-center">
            <h3 className="font-display text-lg font-semibold text-[#111C17]">
              Ringkasan Daftar Tarif Lengkap {BRAND_NAME}
            </h3>
            <p className="text-xs text-[#526259]">
              Berlaku seragam di seluruh kota layanan · Tanpa biaya tambahan
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E7E4] bg-[#EFF3F1] text-xs font-semibold text-[#314038]">
                  <th className="px-6 py-3">Jenis Perawatan</th>
                  <th className="px-6 py-3">90 Menit</th>
                  <th className="px-6 py-3">120 Menit</th>
                  <th className="px-6 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAE7] bg-white">
                {MASSAGE_SERVICES.map((service) => (
                  <tr key={service.id} className="transition-colors hover:bg-[#F7FAF8]">
                    <td className="px-6 py-3.5 font-medium text-[#111C17]">{service.name}</td>
                    <td className="px-6 py-3.5 font-mono text-[#223029] tabular-nums">
                      {formatRupiah(service.price90)}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-[#223029] tabular-nums">
                      {formatRupiah(service.price120)}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id, selectedDuration)}
                        className="font-semibold text-[#14533C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
                      >
                        Pesan ({selectedDuration} mnt)
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
