import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_NAME } from '../data/services';

interface NavbarProps {
  onNavigateToBooking: () => void;
}

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#tarif', label: 'Tarif' },
  { href: '#area', label: 'Area' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ onNavigateToBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileCta = () => {
    setMobileMenuOpen(false);
    onNavigateToBooking();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E7E4] bg-[#F7F8F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#beranda"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533C]"
          aria-label={`${BRAND_NAME} Beranda`}
        >
          <BrandLogo />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 text-sm font-medium text-[#3F4D46] md:flex lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-[#14533C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#pesan"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToBooking();
            }}
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#14533C] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] md:inline-flex"
          >
            Pesan Sekarang
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D7DFDA] bg-white text-[#111C17] transition-colors hover:bg-[#EFF3F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-[#E2E7E4] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#223029] transition-colors hover:bg-[#EFF3F1] hover:text-[#14533C]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileCta}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#14533C] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#0F402E]"
            >
              Pesan Sekarang
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
