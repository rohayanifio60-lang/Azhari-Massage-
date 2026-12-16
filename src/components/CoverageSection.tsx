import { MapPin, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { COVERAGE_REGIONS, OFFICE_ADDRESS, OPERATING_HOURS } from '../data/services';

interface CoverageSectionProps {
  selectedCity: string;
  onSelectCity: (city: string) => void;
}

const SERVICE_STANDARDS = [
  {
    icon: ShieldCheck,
    title: 'Terapis Terverifikasi & Bersertifikat',
    description:
      'Setiap terapis telah melewati seleksi keterampilan pijat, pemeriksaan identitas resmi, dan pelatihan etika pelayanan rumah.',
  },
  {
    icon: Sparkles,
    title: 'Perlengkapan Bersih Dibawa Lengkap',
    description:
      'Kami membawakan minyak pijat aromaterapi, kain penutup higienis, serta peralatan steril sehingga Anda tidak perlu menyiapkan apa pun.',
  },
  {
    icon: Clock,
    title: 'Layanan 24/7 & Durasi Penuh',
    description:
      'Buka 24 jam sehari, 7 hari seminggu. Waktu terapi dihitung murni sejak pijatan dimulai hingga selesai tanpa terpotong persiapan.',
  },
];

export function CoverageSection({ selectedCity, onSelectCity }: CoverageSectionProps) {
  return (
    <section id="area" className="border-b border-[#E2E7E4] bg-[#F7F8F7] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Operational Standards */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#14533C]">
              Standar Layanan Azhari Home Service Massage
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C17] sm:text-4xl [text-wrap:balance]">
              Hadir di 20+ Kota Besar Indonesia
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5B52]">
              Pilih kota Anda di samping untuk langsung mengisi lokasi di formulir pemesanan dengan
              estimasi kedatangan terapis tercepat.
            </p>

            <div className="mt-6 rounded-xl border border-[#DCE3DF] bg-white p-4 text-sm text-[#42524A]">
              <p className="font-semibold text-[#111C17]">
                Pusat Operasional · {OPERATING_HOURS}
              </p>
              <p className="mt-1 leading-relaxed">{OFFICE_ADDRESS}</p>
            </div>

            <div className="mt-8 space-y-6 border-t border-[#DCE3DF] pt-6">
              {SERVICE_STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE3DF] bg-white text-[#14533C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#111C17]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5B52]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive City Grid */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {COVERAGE_REGIONS.map((group) => (
                <div
                  key={group.region}
                  className="rounded-2xl border border-[#DCE3DF] bg-white p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEFEA] pb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#14533C]" aria-hidden="true" />
                      <h3 className="font-display text-lg font-semibold text-[#111C17]">
                        {group.region}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#4B5B52] tabular-nums">
                      {group.eta} · Gratis Transport
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.cities.map((city) => {
                      const active = selectedCity === city;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => onSelectCity(city)}
                          aria-pressed={active}
                          className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                            active
                              ? 'border-[#14533C] bg-[#14533C] text-white'
                              : 'border-[#D7DFDA] bg-[#F7F8F7] text-[#223029] hover:border-[#14533C] hover:bg-[#EFF5F2]'
                          }`}
                        >
                          {city}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
