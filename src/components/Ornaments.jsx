import React from 'react';

export function SacredCross({ className = '', size = 48 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldCrossGrad" x1="16" y1="6" x2="48" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DC8C" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A67C23" />
        </linearGradient>
      </defs>
      {/* Subtle radiant halo */}
      <circle cx="32" cy="24" r="14" stroke="url(#goldCrossGrad)" strokeOpacity="0.28" strokeWidth="1" />
      <path
        d="M32 6V58M17 24H47"
        stroke="url(#goldCrossGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 10L34 14L32 18L30 14L32 10Z"
        fill="#F3DC8C"
        fillOpacity="0.8"
      />
      <circle cx="32" cy="24" r="3" fill="#F3DC8C" />
      {/* Small diagonal rays */}
      <path
        d="M24 16L27 19M40 16L37 19M24 32L27 29M40 32L37 29"
        stroke="#F3DC8C"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalCorner({ position = 'top-left', variant = 'gold' }) {
  const isFloral = variant === 'floral';
  return (
    <svg
      className={`botanical-corner botanical-corner--${position} ${
        isFloral ? 'botanical-corner--floral' : ''
      }`}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cornerGrad-${position}-${variant}`} x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DC8C" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9B7523" />
        </linearGradient>
      </defs>

      {/* Outer L filigree */}
      <path
        d="M6 68V18C6 11.4 11.4 6 18 6H68"
        stroke={`url(#cornerGrad-${position}-${variant})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 54V22C14 17.6 17.6 14 22 14H54"
        stroke={`url(#cornerGrad-${position}-${variant})`}
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Corner rosette */}
      <circle cx="14" cy="14" r="3.2" fill="#F3DC8C" />
      <circle cx="14" cy="14" r="6.5" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="0.9" />

      {/* Botanical leaves */}
      <path
        d="M22 14C28 9 36 8 42 12C36 16 28 17 22 14Z"
        fill="#D4AF37"
        fillOpacity={isFloral ? '0.45' : '0.32'}
        stroke="#F3DC8C"
        strokeWidth="0.9"
      />
      <path
        d="M14 22C9 28 8 36 12 42C16 36 17 28 14 22Z"
        fill="#D4AF37"
        fillOpacity={isFloral ? '0.45' : '0.32'}
        stroke="#F3DC8C"
        strokeWidth="0.9"
      />

      {isFloral && (
        <>
          {/* Extra floral petals & vine tendril for Photo B */}
          <path
            d="M44 10C52 6 62 7 68 12C61 15 52 14 44 10Z"
            fill="#F3DC8C"
            fillOpacity="0.28"
            stroke="#D4AF37"
            strokeWidth="0.85"
          />
          <path
            d="M10 44C6 52 7 62 12 68C15 61 14 52 10 44Z"
            fill="#F3DC8C"
            fillOpacity="0.28"
            stroke="#D4AF37"
            strokeWidth="0.85"
          />
          <path
            d="M20 20C28 22 33 27 35 35"
            stroke="#F3DC8C"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="36" cy="36" r="2" fill="#F3DC8C" fillOpacity="0.85" />
          <circle cx="52" cy="16" r="1.5" fill="#F3DC8C" fillOpacity="0.7" />
          <circle cx="16" cy="52" r="1.5" fill="#F3DC8C" fillOpacity="0.7" />
        </>
      )}
    </svg>
  );
}

export function FloralDivider({ className = '' }) {
  return (
    <div className={`floral-divider ${className}`} aria-hidden="true">
      <span className="floral-divider__line" />
      <svg width="68" height="22" viewBox="0 0 68 22" fill="none">
        <path
          d="M2 11H24M44 11H66"
          stroke="#D4AF37"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <path
          d="M24 11C27 7 30 7 34 11C30 15 27 15 24 11Z"
          fill="#D4AF37"
          fillOpacity="0.35"
          stroke="#F3DC8C"
          strokeWidth="0.9"
        />
        <path
          d="M44 11C41 7 38 7 34 11C38 15 41 15 44 11Z"
          fill="#D4AF37"
          fillOpacity="0.35"
          stroke="#F3DC8C"
          strokeWidth="0.9"
        />
        <circle cx="34" cy="11" r="2.4" fill="#F3DC8C" />
      </svg>
      <span className="floral-divider__line" />
    </div>
  );
}

export function WhatsAppIcon({ size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.83 9.83 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.91-9.88 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}
