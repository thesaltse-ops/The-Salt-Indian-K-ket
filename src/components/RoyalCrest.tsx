import React from 'react';

export function RoyalCrest({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="saltGoldGrad" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E29B" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7A22" />
        </linearGradient>
        <radialGradient id="saltGlow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#090807" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="90" r="84" fill="url(#saltGlow)" />
      <circle cx="90" cy="90" r="82" stroke="url(#saltGoldGrad)" strokeWidth="1" strokeOpacity="0.55" />
      <circle cx="90" cy="90" r="74" stroke="url(#saltGoldGrad)" strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.45" />

      {/* Mughal lotus crown */}
      <path
        d="M90 24C94 31 101 35 107 37C101 39 95 43 90 50C85 43 79 39 73 37C79 35 86 31 90 24Z"
        stroke="url(#saltGoldGrad)"
        strokeWidth="1.2"
        fill="#D4AF37"
        fillOpacity="0.16"
      />
      <path
        d="M64 41C71 42 77 45 81 50M116 41C109 42 103 45 99 50"
        stroke="url(#saltGoldGrad)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Mound of pure crystalline salt */}
      <path
        d="M54 96C62 76 76 62 90 60C104 62 118 76 126 96Z"
        fill="#F5EFE6"
        fillOpacity="0.92"
        stroke="url(#saltGoldGrad)"
        strokeWidth="1"
      />
      <path
        d="M68 92C76 80 84 72 90 69C96 72 104 80 112 92"
        stroke="#D4AF37"
        strokeWidth="0.8"
        strokeOpacity="0.5"
      />

      {/* Artisanal bowl */}
      <path
        d="M46 96H134C131 118 114 130 90 130C66 130 49 118 46 96Z"
        fill="#1B150E"
        stroke="url(#saltGoldGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M54 103H126"
        stroke="url(#saltGoldGrad)"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />

      {/* Wooden spice scoop */}
      <path
        d="M106 113L136 125C139 126.5 140 130 138 132.5C136 135 132 135 129 133.5L101 120"
        stroke="url(#saltGoldGrad)"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="#241C12"
      />

      {/* Subtle salt crystals around base */}
      <circle cx="58" cy="136" r="1.4" fill="#F5EFE6" fillOpacity="0.75" />
      <circle cx="65" cy="140" r="1" fill="#EBD282" fillOpacity="0.7" />
      <circle cx="75" cy="138" r="1.3" fill="#F5EFE6" fillOpacity="0.65" />
      <circle cx="116" cy="138" r="1.2" fill="#EBD282" fillOpacity="0.65" />
      <circle cx="123" cy="135" r="1" fill="#F5EFE6" fillOpacity="0.6" />
    </svg>
  );
}

export function RoyalCorner({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 60V16C4 9.37258 9.37258 4 16 4H60"
        stroke="#D4AF37"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      <path
        d="M11 42V19C11 14.5817 14.5817 11 19 11H42"
        stroke="#D4AF37"
        strokeWidth="0.8"
        strokeOpacity="0.35"
      />
      <path
        d="M4 16C10 16 16 10 16 4"
        stroke="#EBD282"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <circle cx="15" cy="15" r="2" fill="#D4AF37" fillOpacity="0.65" />
    </svg>
  );
}

export function RoyalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#D4AF37]/45" />
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M9 1.5L11.8 6.2L16.5 9L11.8 11.8L9 16.5L6.2 11.8L1.5 9L6.2 6.2L9 1.5Z"
          stroke="#D4AF37"
          strokeWidth="1"
          fill="#D4AF37"
          fillOpacity="0.18"
        />
      </svg>
      <div className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#D4AF37]/45" />
    </div>
  );
}
