import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DESIGN_TOKENS } from '../theme/tokens';
import { DCMonogram } from './DCMonogram';

interface ThankYouSectionProps {
  highlighted?: boolean;
  embedded?: boolean;
}

export const ThankYouSection: React.FC<ThankYouSectionProps> = ({
  highlighted = false,
  embedded = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ((!highlighted && !embedded) || !cardRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    gsap.fromTo(
      cardRef.current,
      { scale: 0.985, opacity: 0.85 },
      { scale: 1, opacity: 1, duration: 0.65, ease: 'power2.out', clearProps: 'transform' },
    );
  }, [highlighted, embedded]);

  const innerCard = (
    <div
      ref={cardRef}
      data-highlighted={highlighted || embedded ? 'true' : 'false'}
      data-testid={embedded ? 'wishes-thank-you' : 'footer-thank-you'}
      className={`mx-auto ${DESIGN_TOKENS.containers.pageMaxWidth} ${
        embedded ? DESIGN_TOKENS.radii.panel : DESIGN_TOKENS.radii.section
      } bg-[#0B2142] text-white border border-[#416A9E]/30 ${DESIGN_TOKENS.shadows.hero} px-5 py-12 sm:px-10 sm:py-20 transition-all duration-300 ${
        highlighted ? 'ring-2 ring-[#416A9E]/65' : ''
      }`}
    >
      <div className="mx-auto max-w-[640px] flex flex-col items-center text-center">
        <DCMonogram variant="white" size={48} className="mb-5" />

        <p className="font-ui-sans text-xs font-semibold tracking-[0.32em] text-[#D5E1F0] uppercase mb-3 sm:mb-4">
          THANK YOU
        </p>

        <h2 className="font-display-serif italic font-semibold text-[clamp(2rem,7vw,3rem)] text-white tracking-[0.02em] mb-5 sm:mb-6 text-balance">
          DHANASHREE &amp; CHETAN
        </h2>

        <div className="flex items-center justify-center gap-4 w-36 mb-5 sm:mb-6" aria-hidden="true">
          <span className="flex-1 h-px bg-[#416A9E]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D5E1F0]" />
          <span className="flex-1 h-px bg-[#416A9E]" />
        </div>

        <p className="font-editorial-serif text-base sm:text-xl text-white leading-relaxed mb-2">
          Your lovely wishes mean the world to us.
        </p>
        <p className="font-editorial-serif italic text-sm sm:text-lg text-[#D5E1F0] leading-relaxed">
          Thank you for being part of our happiness.
        </p>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div id="thank-you" aria-label="Thank You" className="scroll-mt-20">
        {innerCard}
      </div>
    );
  }

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className={`pt-5 pb-10 sm:pt-7 sm:pb-14 ${DESIGN_TOKENS.containers.sectionPadX} scroll-mt-20`}
    >
      {innerCard}
    </footer>
  );
};
