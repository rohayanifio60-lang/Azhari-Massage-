import { WHATSAPP_DISPLAY } from '../data/services';
import { buildWhatsappUrl } from '../utils/booking';

export function FloatingWhatsappButton() {
  const waUrl = buildWhatsappUrl(
    'Halo Azhari Home Service Massage, saya ingin memesan layanan pijat panggilan.'
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi WhatsApp resmi Azhari Home Service Massage (${WHATSAPP_DISPLAY})`}
      data-testid="floating-whatsapp-button"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-3 text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:right-6 sm:bottom-6 sm:h-13 sm:px-4"
    >
      {/* Official WhatsApp Vector Logo */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3C8.82 3 3 8.82 3 16C3 18.49 3.7 20.82 4.92 22.8L3.45 28.25L9.06 26.8C10.97 27.88 13.41 28.5 16 28.5C23.18 28.5 29 22.68 29 15.5C29 8.32 23.18 3 16 3ZM16 26.25C13.68 26.25 11.49 25.6 9.61 24.47L9.17 24.21L5.85 25.07L6.73 21.84L6.44 21.38C5.2 19.44 4.5 17.16 4.5 14.75C4.5 8.4 9.65 3.25 16 3.25C22.35 3.25 27.5 8.4 27.5 14.75C27.5 21.1 22.35 26.25 16 26.25Z"
          fill="white"
          fillOpacity="0.2"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16C3.5 18.43 4.2 20.7 5.41 22.62L4.08 27.5L9.1 26.19C10.95 27.26 13.4 27.9 16 27.9C22.9 27.9 28.5 22.3 28.5 15.4C28.5 8.5 22.9 3.5 16 3.5ZM16 25.85C13.71 25.85 11.55 25.21 9.69 24.08L9.28 23.83L6.29 24.61L7.09 21.7L6.82 21.27C5.59 19.34 4.92 17.12 4.92 14.78C4.92 8.71 9.88 3.75 16 3.75C22.12 3.75 27.08 8.71 27.08 14.78C27.08 20.85 22.12 25.85 16 25.85Z"
          fill="white"
        />
        <path
          d="M22.24 19.36C21.9 19.19 20.23 18.37 19.92 18.25C19.61 18.14 19.38 18.08 19.15 18.42C18.92 18.76 18.27 19.53 18.07 19.76C17.87 19.99 17.67 20.02 17.33 19.85C16.99 19.68 15.9 19.32 14.61 18.17C13.6 17.27 12.92 16.16 12.72 15.82C12.52 15.48 12.7 15.3 12.87 15.13C13.02 14.98 13.21 14.73 13.38 14.53C13.55 14.33 13.61 14.19 13.72 13.96C13.84 13.73 13.78 13.53 13.69 13.36C13.61 13.19 12.93 11.52 12.64 10.84C12.37 10.18 12.09 10.27 11.88 10.26C11.68 10.25 11.45 10.25 11.22 10.25C10.99 10.25 10.62 10.34 10.31 10.68C10 11.02 9.12 11.84 9.12 13.51C9.12 15.18 10.34 16.79 10.51 17.02C10.68 17.25 12.91 20.68 16.32 22.15C17.13 22.5 17.76 22.71 18.26 22.87C19.07 23.13 19.81 23.09 20.4 23C21.05 22.9 22.41 22.18 22.69 21.39C22.98 20.6 22.98 19.92 22.89 19.78C22.81 19.64 22.58 19.53 22.24 19.36Z"
          fill="white"
        />
      </svg>
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
