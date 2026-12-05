import React from 'react';
import { INVITATION_CONTENT } from '../data/invitation';
import { DESIGN_TOKENS } from '../theme/tokens';
import { BotanicalCornerCluster, HeartOrnamentDivider } from './FloralOrnaments';

export const InvitationCard: React.FC = () => {
  return (
    <article
      aria-label="Main Engagement Invitation Card"
      className={`relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[485px] min-[1600px]:max-w-[515px] ${DESIGN_TOKENS.radii.panel} stationery-paper text-[#102D55] border-[1.5px] border-white/85 p-1.5 sm:p-2 shadow-[0_28px_72px_-20px_rgba(7,23,49,0.68)]`}
    >
      <div
        className={`relative ${DESIGN_TOKENS.radii.card} border border-[#102D55]/85 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9 overflow-hidden`}
      >
        {/* Restrained Corner Botanicals */}
        <BotanicalCornerCluster className="pointer-events-none absolute -top-2 -left-2 w-14 h-14 sm:w-20 sm:h-20 opacity-85" />
        <BotanicalCornerCluster
          flip
          className="pointer-events-none absolute -bottom-2 -right-2 w-14 h-14 sm:w-20 sm:h-20 opacity-85"
        />

        {/* Authoritative Invitation Content Hierarchy */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* 1. Exact Supplied Ganpati Artwork (Uncropped & Harmonized) */}
          <img
            src={INVITATION_CONTENT.ganpatiSrc}
            alt="Lord Ganesha blessing illustration"
            className="w-[84px] sm:w-[108px] lg:w-[118px] h-auto object-contain select-none mb-2"
          />

          {/* 2. Traditional Devanagari Blessing */}
          <p className="font-devanagari text-[13px] sm:text-sm font-medium text-[#102D55] tracking-[0.04em] mb-2.5 sm:mb-3">
            {INVITATION_CONTENT.blessing}
          </p>

          {/* 3–5. Prominent Calligraphic Couple Names */}
          <div className="flex flex-col items-center w-full mb-2.5 sm:mb-3">
            <span className="font-display-serif italic font-semibold text-[clamp(2.15rem,7vw,3rem)] leading-[1.0] tracking-[-0.01em] text-[#102D55]">
              {INVITATION_CONTENT.bride}
            </span>

            <span className="flex items-center justify-center gap-3 w-full max-w-[170px] my-1">
              <span className="flex-1 h-px bg-[#102D55]/45" />
              <span className="font-display-serif italic font-medium text-xl sm:text-2xl text-[#24528A]">
                &amp;
              </span>
              <span className="flex-1 h-px bg-[#102D55]/45" />
            </span>

            <span className="font-display-serif italic font-semibold text-[clamp(2.15rem,7vw,3rem)] leading-[1.0] tracking-[-0.01em] text-[#102D55]">
              {INVITATION_CONTENT.groom}
            </span>
          </div>

          {/* Ornamental Heart Separator */}
          <HeartOrnamentDivider compact className="w-32 sm:w-36 h-auto mb-2.5" />

          {/* 6. Occasion Title */}
          <p className="font-ui-sans font-bold text-xs sm:text-[13px] tracking-[0.24em] text-[#102D55] uppercase mb-3">
            {INVITATION_CONTENT.occasion}
          </p>

          {/* 7. Date & Time */}
          <div className="w-full max-w-[300px] border-y border-[#102D55]/20 py-2.5 mb-3.5 space-y-1">
            <p className="font-editorial-serif text-[15px] sm:text-base tracking-[0.1em] text-[#102D55] uppercase">
              {INVITATION_CONTENT.dateLabel}
            </p>
            <p className="font-ui-sans text-xs font-semibold tracking-[0.14em] text-[#24528A] uppercase">
              {INVITATION_CONTENT.timeLabel}
            </p>
          </div>

          {/* 8. Venue & Address */}
          <address className="not-italic font-editorial-serif text-[13px] sm:text-[14px] leading-[1.55] text-[#102D55] mb-3.5">
            <span className="block font-semibold tracking-[0.04em]">
              {INVITATION_CONTENT.venueName}
            </span>
            {INVITATION_CONTENT.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>

          {/* 9. Invited From */}
          <div className="pt-0.5">
            <p className="font-ui-sans text-[10px] font-semibold tracking-[0.22em] text-[#24528A] uppercase mb-0.5">
              {INVITATION_CONTENT.invitedFromLabel}
            </p>
            <p className="font-editorial-serif font-semibold text-xs sm:text-[13px] tracking-[0.1em] text-[#102D55] uppercase leading-snug">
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
