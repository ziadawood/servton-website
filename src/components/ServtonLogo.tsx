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
  const iconSizes = { sm: 28, md: 34, lg: 42 };
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSizes[size]}
        height={iconSizes[size]}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={variant === 'light' ? '#0F2747' : '#071426'}
          stroke={variant === 'light' ? 'rgba(0,208,132,0.3)' : 'rgba(11,31,58,0.12)'}
          strokeWidth="2"
        />
        <path
          d="M42.5 18.5C40 15.8 36.2 14.5 31.8 14.5C24.2 14.5 19 18.6 19 24.4C19 29.8 23.2 32.6 30.8 34.4L34.2 35.2C38.4 36.2 40.2 37.6 40.2 40.2C40.2 43.2 37.3 45.2 32.6 45.2C28.2 45.2 24.7 43.4 22.4 40.4"
          stroke="#00D084"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="44" cy="20" r="4.5" fill="#3B82F6" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${textSizes[size]} ${
            variant === 'light' ? 'text-white' : 'text-[#071426]'
          }`}
        >
          Serv<span className="text-[#00D084]">ton</span>
        </span>
        {showDomain && (
          <span
            className={`text-[10px] font-mono tracking-wider uppercase mt-0.5 ${
              variant === 'light' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            servton.com
          </span>
        )}
      </div>
    </div>
  );
};
