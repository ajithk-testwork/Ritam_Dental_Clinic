import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light' }) => {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="28"
        height="28"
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
          stroke={isDark ? '#FFFFFF' : '#111111'}
          strokeWidth="1.5"
        />
        <path
          d="M11 11.5C11 9.567 12.567 8 14.5 8H17.5C19.433 8 21 9.567 21 11.5C21 14.2 19.6 15.8 18.8 19.5C18.45 21.1 18.1 23.2 17.1 23.2C16.25 23.2 16.2 21.2 16 19.6C15.8 21.2 15.75 23.2 14.9 23.2C13.9 23.2 13.55 21.1 13.2 19.5C12.4 15.8 11 14.2 11 11.5Z"
          stroke={isDark ? '#D8CFC2' : '#111111'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M13 13C14.8 14.2 17.2 14.2 19 13"
          stroke={isDark ? '#FFFFFF' : '#8A7F70'}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          isDark ? 'text-on-surface-dark' : 'text-on-surface'
        }`}
      >
        Ritam Dental
      </span>
    </span>
  );
};
