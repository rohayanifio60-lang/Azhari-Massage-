import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { MASSAGE_SERVICES, WHATSAPP_DISPLAY } from '../data/services';
import { buildWhatsappUrl, formatRupiah } from '../utils/booking';

interface HeroSectionProps {
  onStartBooking: () => void;
}

const ASSURANCES = [
  {
    value: 'Rp 0',
    label: 'Biaya Transportasi',
    detail: 'Tarif bersih tanpa ongkos tambahan ke lokasi Anda',
  },
  {
    value: '< 5 Menit',
    label: 'Konfirmasi Instan',
    detail: 'Kode booking dan jadwal langsung terhubung ke WhatsApp',
  },
  {
    value: '24 Jam / 7 Hari',
    label: 'Buka Setiap Hari (24/7)',
    detail: 'Siap datang ke rumah, apartemen, hotel, maupun kos kapan saja',
  },
  {
    value: 'Pria & Wanita',
    label: 'Terapis Bersertifikat',
    detail: 'Bebas pilih gender terapis sesuai kenyamanan pribadi',
  },
];

export function HeroSection({ onStartBooking }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const startingPrice = formatRupiah(
    Math.min(...MASSAGE_SERVICES.map((service) => service.price90))
  );

  const quickWaUrl = buildWhatsappUrl(
    'Halo Azhari Home Service Massage, saya ingin menanyakan ketersediaan terapis hari ini.'
  );

  return (
    <section id="beranda" className="border-b border-[#E2E7E4] bg-[#F7F8F7]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* 2-Column Balanced Split */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#14533C]">
              Layanan Pijat &amp; Spa Panggilan 24/7 · Rumah, Apartemen &amp; Hotel
            </p>

            <h1
              className="mt-3 font-display font-semibold tracking-tight text-[#111C17] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.12 }}
            >
              Pijat &amp; Spa Profesional Langsung di Kenyamanan Rumah Anda.
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#42524A] sm:text-lg">
              Azhari Home Service Massage menghadirkan terapis berpengalaman dan bersertifikat
              dengan peralatan steril lengkap, melayani 24 jam sehari / 7 hari seminggu. Tarif
              transparan mulai {startingPrice}, gratis biaya transportasi, serta konfirmasi instan
              ke WhatsApp{' '}
              <span className="font-mono font-medium text-[#111C17] tabular-nums whitespace-nowrap">
                {WHATSAPP_DISPLAY}
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartBooking}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14533C] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
              >
                <span>Pesan Terapis Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#C8D3CD] bg-white px-5 py-3 text-base font-medium text-[#1D2D25] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#14533C] hover:text-[#14533C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
              >
                <MessageCircle className="h-4 w-4 text-[#14533C]" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#DCE3DF] bg-[#E8EEEA] sm:min-h-[380px]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_home_massage_1797400169349.jpg"
                  alt="Ruang perawatan pijat panggilan Azhari Home Service Massage yang bersih dan menenangkan dengan handuk gulung, minyak aromaterapi, dan batu pijat alami"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#E4ECE7] to-[#D2DFD7] p-8 text-center">
                  <Sparkles className="h-10 w-10 text-[#14533C]" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold text-[#111C17]">
                    Azhari Home Service Massage
                  </p>
                  <p className="mt-1 text-sm text-[#42524A]">
                    Terapis profesional datang langsung membawa perlengkapan lengkap
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 text-white">
                <p className="text-xs font-medium tracking-wide text-white/85">
                  Standar Kebersihan &amp; Privasi Terjaga
                </p>
                <p className="mt-1 text-sm font-medium sm:text-base">
                  Minyak aromaterapi alami, kain penutup bersih, dan alat steril disiapkan untuk setiap kunjungan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Assurance Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-[#DCE3DF] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E5EAE7] lg:p-6">
          {ASSURANCES.map((item) => (
            <div key={item.label} className="flex flex-col justify-between lg:px-6 lg:first:pl-2 lg:last:pr-2">
              <div>
                <p className="font-mono text-xl font-semibold text-[#14533C] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111C17]">{item.label}</p>
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#526259]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
