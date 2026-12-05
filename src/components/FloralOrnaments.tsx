import React from 'react';

export const TopFiligreeOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Center fleur finial */}
    <path
      d="M140 6C142.5 11.5 144 15.5 140 20C136 15.5 137.5 11.5 140 6Z"
      fill="#102D55"
    />
    <path
      d="M140 20C134 15 126 16 125 21C124 26 130 29 136 27M140 20C146 15 154 16 155 21C156 26 150 29 144 27"
      stroke="#102D55"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    {/* Symmetrical scrollwork */}
    <path
      d="M135 28C124 23 114 23 107 28C101 32 95 34 89 32C85 30.5 84 26 88 24.5C91 23.3 94 26 92.5 29"
      stroke="#102D55"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M145 28C156 23 166 23 173 28C179 32 185 34 191 32C195 30.5 196 26 192 24.5C189 23.3 186 26 187.5 29"
      stroke="#102D55"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    {/* Delicate horizontal base lines with dot terminals */}
    <line x1="28" y1="36" x2="124" y2="36" stroke="#102D55" strokeWidth="1" />
    <circle cx="26" cy="36" r="2" fill="#102D55" />
    <line x1="156" y1="36" x2="252" y2="36" stroke="#102D55" strokeWidth="1" />
    <circle cx="254" cy="36" r="2" fill="#102D55" />
    <circle cx="140" cy="36" r="2.2" fill="#102D55" />
  </svg>
);

export const HeartOrnamentDivider: React.FC<{
  className?: string;
  compact?: boolean;
}> = ({ className = '', compact = false }) => (
  <svg
    viewBox="0 0 240 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line
      x1={compact ? '36' : '16'}
      y1="14"
      x2="96"
      y2="14"
      stroke="#102D55"
      strokeWidth="0.9"
    />
    <circle cx="101" cy="14" r="1.8" fill="#102D55" />
    <path
      d="M120 21.5C120 21.5 112 16.4 112 11.4C112 8.9 113.9 7 116.3 7C117.8 7 119.2 7.8 120 9.1C120.8 7.8 122.2 7 123.7 7C126.1 7 128 8.9 128 11.4C128 16.4 120 21.5 120 21.5Z"
      fill="#102D55"
    />
    <circle cx="139" cy="14" r="1.8" fill="#102D55" />
    <line
      x1="144"
      y1="14"
      x2={compact ? '204' : '224'}
      y2="14"
      stroke="#102D55"
      strokeWidth="0.9"
    />
  </svg>
);

export const BottomScrollDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="18" cy="8" r="1.8" fill="#102D55" />
    <line x1="20" y1="8" x2="240" y2="8" stroke="#102D55" strokeWidth="0.9" />
    <circle cx="242" cy="8" r="1.8" fill="#102D55" />
    <path
      d="M130 8C127 12.5 122 15 117 14C114 13.4 113 11 115.5 10M130 8C133 12.5 138 15 143 14C146 13.4 147 11 144.5 10"
      stroke="#102D55"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path d="M130 9L132.5 15L130 18.5L127.5 15L130 9Z" fill="#102D55" />
  </svg>
);

/**
 * Refined monochrome-blue botanical corner sprig (roses & eucalyptus leaves)
 * strictly adhering to the blue-and-white palette.
 */
export const BotanicalCornerCluster: React.FC<{
  className?: string;
  flip?: boolean;
}> = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    {/* Delicate arching stems */}
    <path
      d="M22 152C30 108 58 62 122 30"
      stroke="#24528A"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M34 124C64 106 88 80 148 26"
      stroke="#102D55"
      strokeWidth="0.95"
      strokeLinecap="round"
      opacity="0.7"
    />

    {/* Veined eucalyptus leaves */}
    <path
      d="M118 32C129 23 142 22 150 28C142 36 129 38 118 32Z"
      fill="#D5E1F0"
      stroke="#102D55"
      strokeWidth="0.9"
    />
    <path d="M122 31L144 28" stroke="#24528A" strokeWidth="0.6" />

    <path
      d="M95 45C101 31 112 22 121 21C119 32 108 42 95 45Z"
      fill="#EAF0F8"
      stroke="#24528A"
      strokeWidth="0.9"
    />
    <path
      d="M25 123C17 112 16 100 22 90C29 99 30 112 25 123Z"
      fill="#D5E1F0"
      stroke="#102D55"
      strokeWidth="0.9"
    />
    <path
      d="M35 144C23 146 14 154 12 163C22 161 31 153 35 144Z"
      fill="#EAF0F8"
      stroke="#24528A"
      strokeWidth="0.9"
    />
    <path
      d="M68 96C82 93 94 98 101 106C88 109 76 106 68 96Z"
      fill="#D5E1F0"
      stroke="#102D55"
      strokeWidth="0.85"
    />

    {/* Primary Layered Navy Rose */}
    <g transform="translate(56, 56)">
      {/* Outer scalloped petals */}
      <path
        d="M0 -24C9 -25 18 -19 22 -10C26 -1 23 10 16 17C8 24 -4 25 -13 20C-22 15 -26 4 -23 -7C-20 -17 -10 -23 0 -24Z"
        fill="#102D55"
      />
      <path
        d="M-19 -6C-21 -16 -9 -22 1 -21C11 -20 19 -13 20 -3"
        stroke="#D5E1F0"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M20 4C18 14 8 21 -3 20C-13 19 -20 11 -19 1"
        stroke="#D5E1F0"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Mid petal cup */}
      <path
        d="M-12 -3C-13 -12 -4 -16 5 -14C13 -12 16 -2 12 6C8 13 -2 15 -9 10C-14 6 -12 0 -12 -3Z"
        fill="#0B2142"
        stroke="#EAF0F8"
        strokeWidth="0.9"
      />
      {/* Inner spiral petals */}
      <path
        d="M-6 -4C-4 -9 4 -9 7 -4C10 1 6 7 0 8C-6 8 -9 3 -7 -2"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M-2 -1C0 -4 4 -2 3 1C2 4 -2 3 -2 0"
        stroke="#D5E1F0"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </g>

    {/* Secondary Soft-Blue & White Garden Rose */}
    <g transform="translate(98, 37)">
      <path
        d="M0 -14C6 -15 12 -11 14 -5C16 1 13 8 8 12C2 15 -6 15 -11 10C-15 5 -15 -3 -12 -9C-9 -13 -4 -14 0 -14Z"
        fill="#FFFFFF"
        stroke="#102D55"
        strokeWidth="1"
      />
      <path
        d="M-8 -4C-9 -9 -2 -11 4 -9C9 -7 11 -1 8 5C5 9 -2 10 -6 6"
        fill="#EAF0F8"
        stroke="#24528A"
        strokeWidth="0.85"
      />
      <path
        d="M-4 -1C-2 -5 3 -5 5 -1C6 2 3 5 -1 5C-4 5 -5 2 -4 -1Z"
        fill="#FFFFFF"
        stroke="#102D55"
        strokeWidth="0.85"
      />
      <circle cx="0" cy="0" r="1.8" fill="#102D55" />
    </g>

    {/* Lower Royal-Blue Blossom */}
    <g transform="translate(35, 96)">
      <path
        d="M0 -12C5 -12 10 -8 11 -3C13 3 9 9 4 11C-2 13 -8 10 -11 5C-13 -1 -11 -7 -6 -10C-4 -11 -2 -12 0 -12Z"
        fill="#24528A"
        stroke="#102D55"
        strokeWidth="0.9"
      />
      <path
        d="M-6 1C-6 -4 -1 -7 4 -5C7 -3 7 3 3 5C-1 7 -5 5 -6 1Z"
        stroke="#EAF0F8"
        strokeWidth="0.9"
      />
      <circle cx="0" cy="0" r="2.2" fill="#D5E1F0" />
    </g>

    {/* Delicate filler buds */}
    <circle cx="123" cy="54" r="3.2" fill="#FFFFFF" stroke="#102D55" strokeWidth="0.85" />
    <circle cx="132" cy="46" r="2" fill="#D5E1F0" stroke="#102D55" strokeWidth="0.75" />
    <circle cx="58" cy="116" r="2.8" fill="#FFFFFF" stroke="#102D55" strokeWidth="0.85" />
    <circle cx="48" cy="126" r="1.9" fill="#24528A" />
  </svg>
);

export const WaxSealCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Hand-pressed deep navy wax silhouette */}
    <path
      d="M44 4C51.2 4 56.5 6.8 62.5 8.8C68.6 10.9 74.8 14.3 78.2 19.9C81.8 25.8 83.8 33.1 84 40.3C84.2 47.7 82.6 55.6 78.7 61.9C74.8 68.1 69.2 74.2 62.6 77.8C56.1 81.4 48.9 83.9 41.5 83.6C34.2 83.3 27.6 80.7 21.4 76.7C15.1 72.7 10.2 67.3 7.2 60.6C4.2 53.9 4.2 46.2 4.6 38.8C5 31.6 6.2 24.4 10.3 18.6C14.4 12.7 21 8.8 27.9 6.6C33.4 4.8 38.3 4 44 4Z"
      fill="#0B2142"
    />
    {/* Embossed inner seal dish */}
    <circle cx="44" cy="44" r="31.5" fill="#102D55" stroke="#24528A" strokeWidth="1.5" />
    <circle
      cx="44"
      cy="44"
      r="27.5"
      fill="none"
      stroke="#D5E1F0"
      strokeWidth="0.8"
      strokeOpacity="0.45"
    />

    {/* Subtle embossed interlocking D&C monogram */}
    <path
      d="M31.5 32.5V55.5"
      stroke="#EAF0F8"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeOpacity="0.92"
    />
    <path
      d="M28.8 32.5H38.2C44.8 32.5 49.2 37.1 49.2 44C49.2 50.9 44.8 55.5 38.2 55.5H28.8"
      stroke="#EAF0F8"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity="0.92"
    />
    <path
      d="M58.4 36.2C56.3 33.6 53.1 32.2 49.7 32.5C43.4 32.8 39.4 37.8 39.4 44C39.4 50.2 43.4 55.2 49.7 55.5C53.3 55.7 56.5 54.2 58.6 51.6"
      stroke="#D5E1F0"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeOpacity="0.92"
    />
    <path
      d="M58.6 33.5V37.1"
      stroke="#D5E1F0"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.9"
    />
    <circle cx="44" cy="44" r="1.4" fill="#FFFFFF" fillOpacity="0.85" />
  </svg>
);

