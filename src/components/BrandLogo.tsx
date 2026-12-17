import React from 'react';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'monogram';
  className?: string;
}

export function BrandEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric heritage octagonal crest frame */}
      <path
        d="M32 3L48 11L58 24L48 37L32 45L16 37L6 24L16 11L32 3Z"
        stroke="#C8A464"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      {/* Inner diamond heritage linework */}
      <path
        d="M32 8.5L44 24L32 39.5L20 24L32 8.5Z"
        stroke="#C8A464"
        strokeWidth="0.9"
        strokeOpacity="0.48"
      />
      {/* Aerodynamic twin roofline coupe curve */}
      <path
        d="M11 27.5C18 20.5 26 17.5 34.5 17.5C42 17.5 48.5 20.5 53.5 26"
        stroke="#C8A464"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.5 29.5C22.5 26.5 40 26 50.5 28.5"
        stroke="#C8A464"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export function BrandLogo({ variant = 'navbar', className = '' }: BrandLogoProps) {
  if (variant === 'monogram') {
    return <BrandEmblem className={className || 'w-64 h-48 opacity-[0.06]'} />;
  }

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <BrandEmblem className="w-10 h-8 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] sm:text-base font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
          NOKHBAT ALASEMA
        </span>
        <span className="text-[11px] text-[#C8A464] tracking-wide mt-0.5 whitespace-nowrap">
          نخبة العاصمة
        </span>
      </div>
    </div>
  );
}
