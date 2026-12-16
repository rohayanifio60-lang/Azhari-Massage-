import { MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { OFFICE_ADDRESS, OPERATING_HOURS, WHATSAPP_DISPLAY } from '../data/services';
import { buildWhatsappUrl } from '../utils/booking';

export function Footer() {
  const waUrl = buildWhatsappUrl(
    'Halo Azhari Home Service Massage, saya ingin memesan layanan pijat panggilan.'
  );

  return (
    <footer className="bg-[#111C17] text-[#D7E2DC]">
      <div className="mx-auto max-w-[1200px] px-4 pt-12 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A7B8AF]">
              Layanan pijat dan spa panggilan profesional ke rumah, apartemen, hotel, dan kos di
              Indonesia dengan terapis bersertifikat dan tarif transparan.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#8FA298]">
              <strong className="block font-semibold text-[#D7E2DC]">Alamat Kantor Pusat:</strong>
              {OFFICE_ADDRESS}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#A7B8AF]">
              <li>
                <a href="#layanan" className="transition-colors hover:text-white">
                  Menu Perawatan
                </a>
              </li>
              <li>
                <a href="#tarif" className="transition-colors hover:text-white">
                  Daftar Tarif
                </a>
              </li>
              <li>
                <a href="#area" className="transition-colors hover:text-white">
                  Area Jangkauan
                </a>
              </li>
              <li>
                <a href="#pesan" className="transition-colors hover:text-white">
                  Pesan Sekarang
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  Pertanyaan Umum
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Pusat Pemesanan Resmi</h3>
            <p className="mt-3 text-sm font-medium text-[#D7E2DC]">{OPERATING_HOURS} (24/7)</p>
            <p className="mt-1 text-sm text-[#A7B8AF]">
              Siap melayani pemesanan setiap saat dengan konfirmasi instan via WhatsApp.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1F6E52] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#278564]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 text-xs text-[#8FA298] sm:flex-row sm:items-center">
          <p>© 2026 Azhari Home Service Massage. Seluruh hak cipta dilindungi.</p>
          <p>Tarif bersih termasuk jasa terapis dan gratis transportasi.</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8FA298]">
          <span className="font-medium text-[#A7B8AF]">Referensi &amp; Tautan Terkait:</span>
          <a
            href="https://play.google.com/store/apps/details?id=net.gettlife.app"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-white"
          >
            GettLife App (Google Play)
          </a>
        </div>
      </div>
    </footer>
  );
}
