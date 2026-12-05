import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ActionButton, RoundedSection } from './ui/Primitives';
import { InvitationCard } from './InvitationCard';

interface HeroSectionProps {
  onExploreDetails: () => void;
  onJumpToWishes: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreDetails,
  onJumpToWishes,
}) => {
  return (
    <RoundedSection
      id="home"
      ariaLabel="Engagement Hero and Main Invitation"
      surface="deepNavy"
      className="px-4 py-7 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-14 lg:py-16 min-[1600px]:px-20 min-[1600px]:py-20"
    >
      <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
        {/* LEFT COLUMN (Stacked centered on Mobile & narrow Tablets; Left-aligned at 900px–1920px) */}
        <div className="min-[900px]:col-span-6 flex flex-col items-center text-center min-[900px]:items-start min-[900px]:text-left min-w-0 max-w-[560px] mx-auto min-[900px]:mx-0 min-[900px]:max-w-none">
          <p className="font-ui-sans text-[11px] font-semibold tracking-[0.28em] text-[#D5E1F0] uppercase mb-3 sm:mb-4">
            ENGAGEMENT INVITATION
          </p>

          <h1 className="font-display-serif text-[clamp(2.25rem,5.2vw,4.15rem)] font-medium text-white leading-[1.06] tracking-[0.01em] text-balance mb-2.5 sm:mb-3">
            Dhanashree{' '}
            <span className="italic font-normal text-[#D5E1F0]">&amp;</span>{' '}
            Chetan
          </h1>

          <p className="font-editorial-serif italic text-lg sm:text-2xl lg:text-[1.65rem] text-[#D5E1F0] mb-5 sm:mb-6">
            Engagement Party
          </p>

          <div className="w-16 h-px bg-[#416A9E] mb-5 sm:mb-6" aria-hidden="true" />

          <div className="space-y-1.5 mb-7 sm:mb-8">
            <p className="font-ui-sans text-xs sm:text-sm lg:text-base font-medium tracking-[0.14em] text-white uppercase">
              12 December 2026 · 6:30 PM onwards
            </p>
            <p className="font-ui-sans text-xs sm:text-sm lg:text-[15px] tracking-[0.05em] text-[#D5E1F0]">
              Shahi Banquet Hall · Market Yard, Gultekadi, Pune
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center min-[900px]:justify-start gap-3 w-full sm:w-auto">
            <ActionButton
              variant="white"
              onClick={onExploreDetails}
              className="w-full sm:w-auto min-h-[46px]"
            >
              <span>Explore Invitation</span>
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </ActionButton>

            <ActionButton
              variant="outlineWhite"
              onClick={onJumpToWishes}
              className="w-full sm:w-auto min-h-[46px]"
            >
              <span>Send Wishes</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </ActionButton>
          </div>
        </div>

        {/* RIGHT COLUMN: Luxury Stationery Invitation Card */}
        <div
          id="invitation"
          className="min-[900px]:col-span-6 flex justify-center min-[900px]:justify-end scroll-mt-24 min-w-0"
        >
          <InvitationCard />
        </div>
      </div>
    </RoundedSection>
  );
};
