import { BRAND_NAME } from '../data/services';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#111C17]';
  const accentFill = variant === 'light' ? '#7AD3AF' : '#14533C';
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#14533C';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="8"
          stroke={strokeColor}
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <path
          d="M16 7C13.5 11.2 12.2 14.5 16 20.5C19.8 14.5 18.5 11.2 16 7Z"
          fill={accentFill}
        />
        <path
          d="M8.5 14.5C11.8 14.2 14.2 16.1 15.2 21C11.4 20.6 9.1 18.2 8.5 14.5Z"
          fill={accentFill}
          fillOpacity="0.65"
        />
        <path
          d="M23.5 14.5C20.2 14.2 17.8 16.1 16.8 21C20.6 20.6 22.9 18.2 23.5 14.5Z"
          fill={accentFill}
          fillOpacity="0.65"
        />
        <path
          d="M9 23.5C12.2 22.2 19.8 22.2 23 23.5"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display text-base font-semibold tracking-tight sm:text-lg lg:text-xl ${textColor}`}>
        {BRAND_NAME}
      </span>
    </span>
  );
}
