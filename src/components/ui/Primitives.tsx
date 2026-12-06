import React from 'react';
import { DESIGN_TOKENS } from '../../theme/tokens';

interface RoundedSectionProps {
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  surface: 'navy' | 'deepNavy' | 'softBlue' | 'white';
  className?: string;
  children: React.ReactNode;
}

export const RoundedSection: React.FC<RoundedSectionProps> = ({
  id,
  ariaLabel,
  ariaLabelledBy,
  surface,
  className = '',
  children,
}) => {
  const surfaceClasses: Record<RoundedSectionProps['surface'], string> = {
    deepNavy: `bg-[#0B2142] text-white border border-[#416A9E]/30 ${DESIGN_TOKENS.shadows.hero}`,
    navy: `bg-[#102D55] text-white border border-[#416A9E]/30 ${DESIGN_TOKENS.shadows.panel}`,
    softBlue: `bg-[#EAF0F8] text-[#102D55] border border-[#D5E1F0] ${DESIGN_TOKENS.shadows.card}`,
    white: `bg-white text-[#102D55] border border-[#102D55]/15 ${DESIGN_TOKENS.shadows.card}`,
  };

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`py-3.5 sm:py-5 lg:py-7 ${DESIGN_TOKENS.containers.sectionPadX} scroll-mt-20`}
    >
      <div
        className={`mx-auto ${DESIGN_TOKENS.containers.pageMaxWidth} ${DESIGN_TOKENS.radii.section} ${surfaceClasses[surface]} ${className}`}
      >
        {children}
      </div>
    </section>
  );
};

interface EditorialCardProps {
  variant: 'white' | 'navy';
  className?: string;
  children: React.ReactNode;
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  variant,
  className = '',
  children,
}) => {
  const variantClasses =
    variant === 'white'
      ? 'bg-white text-[#102D55] border border-[#102D55]/18 shadow-[0_12px_32px_-16px_rgba(11,33,66,0.18)]'
      : 'bg-[#0B2142] text-white border border-white/20 shadow-[0_14px_34px_-16px_rgba(7,23,49,0.45)]';

  return (
    <div
      className={`${DESIGN_TOKENS.radii.card} ${variantClasses} p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </div>
  );
};

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'navy' | 'white' | 'outlineWhite' | 'outlineNavy';
  size?: 'default' | 'compact';
  children: React.ReactNode;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  variant = 'navy',
  size = 'default',
  className = '',
  children,
  ...rest
}) => {
  const variantClasses: Record<NonNullable<ActionButtonProps['variant']>, string> = {
    navy: 'bg-[#102D55] text-white hover:bg-[#0B2142] focus-visible:outline-[#102D55]',
    white: 'bg-white text-[#0B2142] hover:bg-[#EAF0F8] focus-visible:outline-white',
    outlineWhite:
      'border border-[#416A9E] text-white hover:bg-[#102D55] focus-visible:outline-white',
    outlineNavy:
      'border border-[#102D55] bg-white text-[#102D55] hover:bg-[#EAF0F8] focus-visible:outline-[#102D55]',
  };

  const sizeClasses: Record<NonNullable<ActionButtonProps['size']>, string> = {
    default: 'gap-2.5 px-4 sm:px-6 py-3 text-xs tracking-[0.14em] sm:tracking-[0.18em] leading-snug',
    compact: 'gap-1.5 px-3 py-2.5 text-[11px] tracking-[0.09em] leading-tight',
  };

  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center min-h-[44px] ${sizeClasses[size]} ${DESIGN_TOKENS.radii.control} font-ui-sans font-semibold uppercase text-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-75 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
