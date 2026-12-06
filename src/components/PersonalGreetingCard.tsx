import React from 'react';
import { INVITATION_CONTENT } from '../data/invitation';
import { DCMonogram } from './DCMonogram';
import {
  HeartOrnamentDivider,
  KeepsakeAccentSprig,
  KeepsakeCornerFloral,
} from './FloralOrnaments';

interface PersonalGreetingCardProps {
  guestName: string;
  wishes: string;
  exportCanvas?: boolean;
  compactForEnvelope?: boolean;
}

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
      className={`relative bg-[#E6EFFA] text-[#102D55] border-[2px] border-[#0B2142] shadow-[0_22px_54px_-22px_rgba(11,33,66,0.28)] ${
        exportCanvas
          ? 'rounded-[18px] p-3.5'
          : compactForEnvelope
            ? 'w-full aspect-[4/5] rounded-[10px] p-1'
            : 'w-full aspect-[4/5] rounded-[16px] sm:rounded-[18px] p-2.5 sm:p-3'
      }`}
    >
      <div
        className={`relative w-full h-full bg-white stationery-paper border border-[#102D55] flex flex-col justify-between items-center text-center overflow-hidden ${
          exportCanvas
            ? 'rounded-[10px] px-10 py-8'
            : compactForEnvelope
              ? 'rounded-[6px] px-2.5 py-2'
              : 'rounded-[10px] px-5 py-6 sm:px-8 sm:py-7'
        }`}
      >
        {/* Double inner ceremonial keepsake hairline border */}
        <div
          className={`pointer-events-none absolute border border-[#102D55]/65 ${
            compactForEnvelope ? 'inset-1 rounded-[4px]' : 'inset-2.5 sm:inset-3 rounded-[6px]'
          }`}
          aria-hidden="true"
        />

        {/* Four-Corner Keepsake Botanical Arrangement matching Canvas PNG 1:1 */}
        <KeepsakeCornerFloral
          className={`pointer-events-none absolute opacity-95 ${
            compactForEnvelope
              ? '-top-1 -left-1 w-9 h-9'
              : '-top-1 -left-1 w-20 h-20 sm:w-26 sm:h-26'
          }`}
        />
        <KeepsakeCornerFloral
          flip
          className={`pointer-events-none absolute opacity-95 ${
            compactForEnvelope
              ? '-bottom-1 -right-1 w-9 h-9'
              : '-bottom-1 -right-1 w-20 h-20 sm:w-26 sm:h-26'
          }`}
        />
        <KeepsakeAccentSprig
          className={`pointer-events-none absolute opacity-90 ${
            compactForEnvelope
              ? '-top-0.5 -right-0.5 w-6 h-6'
              : 'top-0.5 right-0.5 w-14 h-14 sm:w-18 sm:h-18'
          }`}
        />
        <KeepsakeAccentSprig
          flip
          className={`pointer-events-none absolute opacity-90 ${
            compactForEnvelope
              ? '-bottom-0.5 -left-0.5 w-6 h-6'
              : 'bottom-0.5 left-0.5 w-14 h-14 sm:w-18 sm:h-18'
          }`}
        />

        {/* Top Header: Ceremonial Arch Halo + Ganpati + Sanskrit Blessing + Couple Identity */}
        <div className="relative z-10 flex flex-col items-center w-full shrink-0">
          <div
            className={`relative flex flex-col items-center justify-end rounded-t-full bg-gradient-to-b from-[#E6EFFA]/75 to-transparent border-t border-x border-[#24528A]/25 ${
              compactForEnvelope ? 'px-2 pt-1 mb-0.5' : 'px-5 pt-2.5 mb-1.5'
            }`}
          >
            <img
              src={INVITATION_CONTENT.ganpatiSrc}
              alt="Lord Ganesha blessing illustration"
              className={`h-auto object-contain select-none ${
                exportCanvas
                  ? 'w-[82px]'
                  : compactForEnvelope
                    ? 'w-6'
                    : 'w-14 sm:w-18'
              }`}
            />
          </div>

          <p
            className={`font-devanagari font-medium text-[#24528A] leading-tight ${
              exportCanvas
                ? 'text-[13px] mb-1'
                : compactForEnvelope
                  ? 'text-[5.5px] mb-0.5'
                  : 'text-[11px] sm:text-xs mb-1'
            }`}
          >
            {INVITATION_CONTENT.blessing}
          </p>

          <p
            className={`font-display-serif font-semibold tracking-[0.12em] text-[#102D55] uppercase leading-tight ${
              exportCanvas
                ? 'text-[22px] mb-0.5'
                : compactForEnvelope
                  ? 'text-[8.5px] mb-0.5'
                  : 'text-sm sm:text-lg mb-0.5'
            }`}
          >
            DHANASHREE &amp; CHETAN
          </p>

          <p
            className={`font-ui-sans font-semibold tracking-[0.22em] text-[#24528A] uppercase ${
              exportCanvas
                ? 'text-[10px]'
                : compactForEnvelope
                  ? 'text-[4.5px]'
                  : 'text-[8px] sm:text-[9.5px]'
            }`}
          >
            A LITTLE MESSAGE FOR YOU
          </p>
        </div>

        {/* Center Framed Guest Message Sanctuary */}
        <div
          className={`relative z-10 flex flex-col items-center justify-center w-full min-h-0 flex-1 ${
            exportCanvas ? 'px-1 my-2' : compactForEnvelope ? 'px-0.5 my-1' : 'px-1 sm:px-2 my-2'
          }`}
        >
          <HeartOrnamentDivider
            compact
            className={`h-auto mx-auto shrink-0 ${
              exportCanvas
                ? 'w-32 mb-2.5'
                : compactForEnvelope
                  ? 'w-12 mb-1'
                  : 'w-24 sm:w-28 mb-2.5'
            }`}
          />

          <div
            className={`w-full flex-1 flex flex-col items-center justify-center bg-[#F2F7FD]/75 border border-[#24528A]/25 ${
              exportCanvas
                ? 'rounded-[12px] px-5 py-4'
                : compactForEnvelope
                  ? 'rounded-[4px] px-1.5 py-1'
                  : 'rounded-[10px] px-3.5 py-3 sm:px-5 sm:py-4'
            }`}
          >
            <h4
              className={`font-display-serif italic font-semibold text-[#0B2142] leading-tight break-words max-w-full ${
                exportCanvas
                  ? 'text-[32px] mb-2.5'
                  : compactForEnvelope
                    ? 'text-[11px] mb-1'
                    : 'text-xl sm:text-[1.75rem] mb-2'
              }`}
            >
              {displayName || 'Your Name'}
            </h4>

            <div
              className={`h-px bg-[#24528A]/35 ${
                compactForEnvelope ? 'w-5 mb-1' : 'w-12 mb-2.5'
              }`}
              aria-hidden="true"
            />

            <p
              className={`font-editorial-serif text-[#102D55] whitespace-pre-wrap break-words max-w-full overflow-hidden ${
                exportCanvas
                  ? isLongWish
                    ? 'text-[16.5px] leading-[1.58]'
                    : 'text-[19px] leading-[1.62]'
                  : compactForEnvelope
                    ? 'text-[6.5px] leading-[1.3] line-clamp-4'
                    : isLongWish
                      ? 'text-xs sm:text-[13.5px] leading-[1.55]'
                      : 'text-[13px] sm:text-[15px] leading-[1.6]'
              }`}
            >
              {displayWishes
                ? `“${displayWishes}”`
                : 'Your personalised engagement wishes will appear here.'}
            </p>
          </div>
        </div>

        {/* Bottom Sign-off & Bespoke Monogram */}
        <div className="relative z-10 flex flex-col items-center w-full shrink-0 pt-1">
          <p
            className={`font-ui-sans font-semibold tracking-[0.22em] text-[#24528A] uppercase ${
              exportCanvas
                ? 'text-[10px] mb-2'
                : compactForEnvelope
                  ? 'text-[4.5px] mb-0.5'
                  : 'text-[8px] sm:text-[9px] mb-1.5'
            }`}
          >
            WITH LOVE AND BEST WISHES
          </p>
          <DCMonogram
            variant="navy"
            size={exportCanvas ? 30 : compactForEnvelope ? 15 : 26}
          />
        </div>
      </div>
    </div>
  );
};
