import React from 'react';

interface DCMonogramProps {
  variant?: 'navy' | 'white';
  framed?: boolean;
  size?: number;
  className?: string;
}

/**
 * Bespoke interlocking D & C monogram in luxury editorial serif proportions.
 * Crafted to remain crisp from 28px navbar badges to 64px footer seals.
 */
export const DCMonogram: React.FC<DCMonogramProps> = ({
  variant = 'navy',
  framed = false,
  size = 38,
  className = '',
}) => {
  const strokeMain = variant === 'white' ? '#FFFFFF' : '#102D55';
  const strokeAccent = variant === 'white' ? '#D5E1F0' : '#24528A';

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={framed ? 'w-full h-full' : className}
      aria-hidden="true"
    >
      {/* Subtle outer hairline crest ring */}
      <circle
        cx="32"
        cy="32"
        r="28.5"
        stroke={strokeAccent}
        strokeWidth="1.15"
        strokeOpacity={variant === 'white' ? 0.55 : 0.42}
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke={strokeMain}
        strokeWidth="0.7"
        strokeOpacity={variant === 'white' ? 0.28 : 0.2}
      />

      {/* Sculptural serif D (left, gracefully curved bowl intersecting C) */}
      <path
        d="M17.5 19.5V44.5"
        stroke={strokeMain}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M14.5 19.5H25.2C32.4 19.5 37.2 24.5 37.2 32C37.2 39.5 32.4 44.5 25.2 44.5H14.5"
        stroke={strokeMain}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Interlocking serif C (offset rightward, looping cleanly through D bowl) */}
      <path
        d="M47.6 23.6C45.3 20.8 41.9 19.3 38.2 19.5C31.3 19.8 26.8 25.2 26.8 32C26.8 38.8 31.3 44.2 38.2 44.5C42.1 44.7 45.6 43.1 47.9 40.2"
        stroke={strokeMain}
        strokeWidth="2.15"
        strokeLinecap="round"
      />

      {/* Fine serif terminal finial on upper C tip */}
      <path
        d="M47.8 20.6V24.6"
        stroke={strokeMain}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Delicate central diamond-dot flourish marking the intersection */}
      <circle cx="32" cy="32" r="1.6" fill={strokeAccent} />
    </svg>
  );

  if (!framed) return svg;

  const badgeStyles =
    variant === 'white'
      ? 'bg-[#102D55] border border-white/30'
      : 'bg-[#EAF0F8]/75 border border-[#102D55]/25';

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-[11px] p-1 shrink-0 ${badgeStyles} ${className}`}
      aria-hidden="true"
    >
      {svg}
    </span>
  );
};
