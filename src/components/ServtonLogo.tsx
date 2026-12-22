import React from 'react';

interface ServtonLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showDomain?: boolean;
}

export const ServtonLogo: React.FC<ServtonLogoProps> = ({
  variant = 'light',
  size = 'md',
  showDomain = false,
}) => {
  const iconSizes = { sm: 34, md: 42, lg: 52 };
  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconSizes[size]}
        height={iconSizes[size]}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-label="Servton call-to-revenue logo"
      >
        <rect
          width="100"
          height="100"
          rx="22"
          fill={variant === 'light' ? '#0A495E' : '#073B4C'}
          stroke={variant === 'light' ? 'rgba(242,78,41,0.4)' : 'rgba(7,59,76,0.18)'}
          strokeWidth="2.5"
        />
        {/* Top Coral-Orange S-Arrow (Incoming Call Ring & Capture) */}
        <path
          d="M36.5 52.5C25.5 49.2 19 42.6 19 33.8C19 22.8 28.4 16 42.5 16H57V9.5L74 23.2L57 37V30.5H42.2C36.6 30.5 33.5 32.8 33.5 36.2C33.5 39.6 36.8 41.8 43.2 41.8H49.2L36.5 52.5Z"
          fill="#F24E29"
        />
        {/* Radiating Call Ring Waves */}
        <path
          d="M71.5 12.2C77.5 13.6 82.2 18.2 83.6 24.2"
          stroke="#F24E29"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M72.8 5.2C82.4 7.2 89.8 14.5 91.8 24.1"
          stroke="#F24E29"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Bottom White S-Arrow (Backend Revenue Return) */}
        <path
          d="M61.5 47.5C72.5 50.8 79 57.4 79 66.2C79 77.2 69.6 84 55.5 84H41V90.5L24 76.8L41 63V69.5H55.8C61.4 69.5 64.5 67.2 64.5 63.8C64.5 60.4 61.2 58.2 54.8 58.2H48.8L61.5 47.5Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${textSizes[size]} ${
            variant === 'light' ? 'text-white' : 'text-[#042530]'
          }`}
        >
          Serv
          <span className={variant === 'light' ? 'text-[#FF8A6B]' : 'text-[#B82D0E]'}>
            ton
          </span>
        </span>
        {showDomain && (
          <span
            className={`text-xs font-mono tracking-wider uppercase mt-1 ${
              variant === 'light' ? 'text-[#C4DEE6]' : 'text-[#365663]'
            }`}
          >
            servton.com
          </span>
        )}
      </div>
    </div>
  );
};
