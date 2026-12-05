import React from 'react';
import { INVITATION_CONTENT } from '../data/invitation';
import { DCMonogram } from './DCMonogram';
import { HeartOrnamentDivider } from './FloralOrnaments';

interface PersonalGreetingCardProps {
  guestName: string;
  wishes: string;
  exportCanvas?: boolean;
  compactForEnvelope?: boolean;
}

/**
 * Bespoke 4:5 portrait stationery greeting card.
 * - exportCanvas=true renders at 540x675px (exported at pixelRatio: 2 -> crisp 1080x1350px PNG).
 * - Standard preview renders fluidly inside a matching 4:5 aspect container so preview & PNG match.
 */
export const PersonalGreetingCard: React.FC<PersonalGreetingCardProps> = ({
  guestName,
  wishes,
  exportCanvas = false,
  compactForEnvelope = false,
}) => {
  const displayName = guestName.trim();
  const displayWishes = wishes.replace(/\r\n/g, '\n').trim();
  const isLongWish = displayWishes.length > 160;

  return (
    <div
      style={exportCanvas ? { width: '540px', height: '675px' } : undefined}
      className={`relative bg-white text-[#102D55] border-[1.5px] border-[#102D55] shadow-[0_22px_54px_-22px_rgba(11,33,66,0.28)] ${
        exportCanvas
          ? 'rounded-[24px] p-3'
          : compactForEnvelope
            ? 'w-full aspect-[4/5] rounded-[12px] p-1'
            : 'w-full aspect-[4/5] rounded-[20px] sm:rounded-[24px] p-2 sm:p-2.5'
      }`}
    >
      <div
        className={`relative w-full h-full border border-[#102D55]/85 stationery-paper flex flex-col justify-between items-center text-center overflow-hidden ${
          exportCanvas
            ? 'rounded-[16px] px-10 py-9'
            : compactForEnvelope
              ? 'rounded-[8px] px-2.5 py-2.5'
              : 'rounded-[14px] sm:rounded-[16px] px-5 py-6 sm:px-8 sm:py-8'
        }`}
      >
        {/* Subtle Inner Soft-Blue Hairline Matting */}
        <div
          className={`pointer-events-none absolute border border-[#416A9E]/25 ${
            exportCanvas
              ? 'inset-2.5 rounded-[12px]'
              : compactForEnvelope
                ? 'inset-1 rounded-[5px]'
                : 'inset-2 rounded-[10px]'
          }`}
          aria-hidden="true"
        />

        {/* Top Header: Uncropped Ganpati + Couple Heading + Subtitle */}
        <div className="relative z-10 flex flex-col items-center w-full shrink-0">
          <img
            src={INVITATION_CONTENT.ganpatiSrc}
            alt="Lord Ganesha blessing illustration"
            className={`h-auto object-contain select-none ${
              exportCanvas
                ? 'w-[72px] mb-2.5'
                : compactForEnvelope
                  ? 'w-6 mb-1'
                  : 'w-12 sm:w-16 mb-2'
            }`}
          />

          <p
            className={`font-display-serif font-semibold tracking-[0.14em] text-[#102D55] uppercase leading-tight ${
              exportCanvas
                ? 'text-[22px] mb-1'
                : compactForEnvelope
                  ? 'text-[9px] mb-0.5'
                  : 'text-sm sm:text-lg mb-0.5'
            }`}
          >
            DHANASHREE &amp; CHETAN
          </p>

          <p
            className={`font-ui-sans font-semibold tracking-[0.24em] text-[#24528A] uppercase ${
              exportCanvas
                ? 'text-[10.5px]'
                : compactForEnvelope
                  ? 'text-[5px]'
                  : 'text-[8.5px] sm:text-[10px]'
            }`}
          >
            A LITTLE MESSAGE FOR YOU
          </p>
        </div>

        {/* Center Personalised Content: Visitor Name + Visitor Wishes */}
        <div
          className={`relative z-10 flex flex-col items-center justify-center w-full min-h-0 flex-1 ${
            exportCanvas ? 'px-2 my-3' : compactForEnvelope ? 'px-1 my-1' : 'px-1 sm:px-2 my-2'
          }`}
        >
          <HeartOrnamentDivider
            compact
            className={`h-auto mx-auto shrink-0 ${
              exportCanvas
                ? 'w-36 mb-4'
                : compactForEnvelope
                  ? 'w-14 mb-1.5'
                  : 'w-24 sm:w-32 mb-3'
            }`}
          />

          <h4
            className={`font-display-serif italic font-semibold text-[#0B2142] leading-tight break-words max-w-full ${
              exportCanvas
                ? 'text-[34px] mb-4'
                : compactForEnvelope
                  ? 'text-[13px] mb-1.5'
                  : 'text-2xl sm:text-[1.9rem] mb-3'
            }`}
          >
            {displayName || 'Your Name'}
          </h4>

          <p
            className={`font-editorial-serif text-[#102D55] whitespace-pre-wrap break-words max-w-full overflow-hidden ${
              exportCanvas
                ? isLongWish
                  ? 'text-[17.5px] leading-[1.6]'
                  : 'text-[20px] leading-[1.65]'
                : compactForEnvelope
                  ? 'text-[7px] leading-[1.35] line-clamp-5'
                  : isLongWish
                    ? 'text-xs sm:text-[14px] leading-[1.55]'
                    : 'text-[13.5px] sm:text-[16px] leading-[1.6]'
            }`}
          >
            {displayWishes
              ? `“${displayWishes}”`
              : 'Your personalised engagement wishes will appear here.'}
          </p>
        </div>

        {/* Bottom Sign-off & Bespoke Monogram */}
        <div className="relative z-10 flex flex-col items-center w-full shrink-0 pt-1">
          <div
            className={`h-px bg-[#102D55]/30 ${
              exportCanvas ? 'w-14 mb-3' : compactForEnvelope ? 'w-6 mb-1' : 'w-10 mb-2.5'
            }`}
            aria-hidden="true"
          />
          <p
            className={`font-ui-sans font-semibold tracking-[0.22em] text-[#24528A] uppercase ${
              exportCanvas
                ? 'text-[10.5px] mb-2.5'
                : compactForEnvelope
                  ? 'text-[5px] mb-1'
                  : 'text-[8.5px] sm:text-[9.5px] mb-2'
            }`}
          >
            WITH LOVE AND BEST WISHES
          </p>
          <DCMonogram
            variant="navy"
            size={exportCanvas ? 30 : compactForEnvelope ? 16 : 26}
          />
        </div>
      </div>
    </div>
  );
};
