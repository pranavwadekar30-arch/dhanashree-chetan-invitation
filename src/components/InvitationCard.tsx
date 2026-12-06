import React from 'react';
import { INVITATION_CONTENT } from '../data/invitation';
import { DESIGN_TOKENS } from '../theme/tokens';
import { BotanicalCornerCluster, HeartOrnamentDivider } from './FloralOrnaments';

export const InvitationCard: React.FC = () => {
  return (
    <article
      aria-label="Main Engagement Invitation Card"
      className={`relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[485px] min-[1600px]:max-w-[515px] ${DESIGN_TOKENS.radii.panel} bg-white stationery-paper text-[#102D55] border-[1.5px] border-white/85 p-1.5 sm:p-2 shadow-[0_28px_72px_-20px_rgba(7,23,49,0.68)]`}
    >
      <div
        className={`relative ${DESIGN_TOKENS.radii.card} border border-[#102D55]/85 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9 overflow-hidden`}
      >
        {/* Prominent Diagonal Botanical Corner Clusters */}
        <BotanicalCornerCluster className="pointer-events-none absolute -top-2 -left-2 w-16 h-16 sm:w-22 sm:h-22 opacity-90 text-[#24528A]" />
        <BotanicalCornerCluster
          flip
          className="pointer-events-none absolute -bottom-2 -right-2 w-16 h-16 sm:w-22 sm:h-22 opacity-90 text-[#24528A]"
        />

        {/* Authoritative Invitation Content Hierarchy */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* 1. Exact Supplied Ganpati Artwork (Uncropped & Harmonized) */}
          <img
            src={INVITATION_CONTENT.ganpatiSrc}
            alt="Lord Ganesha blessing illustration"
            className="w-[120px] sm:w-[150px] lg:w-[165px] h-auto object-contain select-none mb-2.5"
          />

          {/* 2. Traditional Devanagari Blessing (exact +2pt) */}
          <p className="font-devanagari text-[calc(1rem+2pt)] sm:text-[calc(1.125rem+2pt)] font-medium text-[#102D55] tracking-[0.04em] mb-3 sm:mb-3.5">
            {INVITATION_CONTENT.blessing}
          </p>

          {/* 3–5. Prominent Calligraphic Couple Names (exact +2pt) */}
          <div className="flex flex-col items-center w-full mb-3 sm:mb-4">
            <span className="font-display-serif italic font-semibold text-[calc(clamp(2.7rem,8.2vw,3.8rem)+2pt)] leading-[1.02] tracking-[-0.01em] text-[#102D55]">
              {INVITATION_CONTENT.bride}
            </span>

            <span className="flex items-center justify-center gap-3 w-full max-w-[190px] my-1.5">
              <span className="flex-1 h-px bg-[#102D55]/45" />
              <span className="font-display-serif italic font-medium text-[calc(1.5rem+2pt)] sm:text-[calc(1.875rem+2pt)] text-[#24528A]">
                &amp;
              </span>
              <span className="flex-1 h-px bg-[#102D55]/45" />
            </span>

            <span className="font-display-serif italic font-semibold text-[calc(clamp(2.7rem,8.2vw,3.8rem)+2pt)] leading-[1.02] tracking-[-0.01em] text-[#102D55]">
              {INVITATION_CONTENT.groom}
            </span>
          </div>

          {/* Ornamental Heart Separator */}
          <HeartOrnamentDivider compact className="w-36 sm:w-40 h-auto mb-3" />

          {/* 6. Occasion Title (exact +2pt) */}
          <p className="font-ui-sans font-bold text-[calc(0.875rem+2pt)] sm:text-[calc(1rem+2pt)] tracking-[0.22em] text-[#102D55] uppercase mb-3.5">
            {INVITATION_CONTENT.occasion}
          </p>

          {/* 7. Date & Time (exact +2pt) */}
          <div className="w-full max-w-[350px] border-y border-[#102D55]/20 py-3 mb-4 space-y-1.5">
            <p className="font-editorial-serif text-[calc(1.125rem+2pt)] sm:text-[calc(1.25rem+2pt)] tracking-[0.09em] text-[#102D55] uppercase">
              {INVITATION_CONTENT.dateLabel}
            </p>
            <p className="font-ui-sans text-[calc(0.875rem+2pt)] sm:text-[calc(1rem+2pt)] font-semibold tracking-[0.13em] text-[#24528A] uppercase">
              {INVITATION_CONTENT.timeLabel}
            </p>
          </div>

          {/* 8. Venue & Address (exact +2pt) */}
          <address className="not-italic font-editorial-serif text-[calc(1rem+2pt)] sm:text-[calc(17px+2pt)] leading-[1.52] text-[#102D55] mb-4">
            <span className="block font-semibold tracking-[0.04em]">
              {INVITATION_CONTENT.venueName}
            </span>
            {INVITATION_CONTENT.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>

          {/* 9. Invited From (exact +2pt) */}
          <div className="pt-0.5">
            <p className="font-ui-sans text-[calc(13px+2pt)] font-semibold tracking-[0.2em] text-[#24528A] uppercase mb-1">
              {INVITATION_CONTENT.invitedFromLabel}
            </p>
            <p className="font-editorial-serif font-semibold text-[calc(15px+2pt)] sm:text-[calc(1rem+2pt)] tracking-[0.09em] text-[#102D55] uppercase leading-snug">
              {INVITATION_CONTENT.hostLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
