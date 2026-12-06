import React from 'react';
import { INVITATION_CONTENT } from '../data/invitation';
import { GreetingFlowState } from '../utils/greetingState';
import { EnvelopeBotanicalSpray, WaxSealCrest } from './FloralOrnaments';

interface InteractiveEnvelopeProps {
  flowState: GreetingFlowState;
  onOpenEnvelope: () => void;
  pocketCardContent?: React.ReactNode;
  envelopeBoxRef: React.RefObject<HTMLDivElement | null>;
  topFlapRef: React.RefObject<HTMLDivElement | null>;
  waxSealRef: React.RefObject<HTMLDivElement | null>;
  emergingLetterRef: React.RefObject<HTMLDivElement | null>;
  pocketCardRef: React.RefObject<HTMLDivElement | null>;
}

export const InteractiveEnvelope: React.FC<InteractiveEnvelopeProps> = ({
  flowState,
  onOpenEnvelope,
  pocketCardContent,
  envelopeBoxRef,
  topFlapRef,
  waxSealRef,
  emergingLetterRef,
  pocketCardRef,
}) => {
  const isClosed = flowState === 'ENVELOPE_CLOSED';
  const showPocketLetter =
    flowState === 'ENVELOPE_OPENING' || flowState === 'LETTER_VISIBLE';
  const showPocketCard =
    flowState === 'CARD_RETURNING' || flowState === 'ENVELOPE_CLOSING';

  return (
    <div
      data-testid="original-envelope"
      data-envelope-state={flowState}
      className="relative flex flex-col items-center justify-center w-full"
    >
      <div
        ref={envelopeBoxRef}
        className={`relative w-full max-w-[460px] aspect-[1.615/1] perspective-envelope transition-transform duration-300 ${
          isClosed ? 'hover:-translate-y-1' : ''
        }`}
      >
        {/* Soft natural paper contact shadow */}
        <div
          className={`absolute inset-x-5 -bottom-3.5 h-6 rounded-full bg-[#0B2142]/18 blur-md pointer-events-none transition-all duration-300 ${
            isClosed ? 'opacity-90' : 'opacity-70'
          }`}
          aria-hidden="true"
        />

        {/* Layer 0: Envelope Back Body & Soft-Blue Cotton Interior Liner */}
        <div className="absolute inset-0 z-0 stationery-paper border-[1.25px] border-[#102D55] shadow-[0_18px_40px_-18px_rgba(11,33,66,0.3)] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #D9E5F3 0%, #EAF0F8 36%, #FFFFFF 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-2.5 border border-[#24528A]/25 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Layer 5 -> 30: Hinged Deep Navy Flap */}
        <div
          ref={topFlapRef}
          style={{ transformOrigin: 'top center', zIndex: isClosed ? 30 : 5 }}
          className="absolute inset-x-0 top-0 h-[59%] preserve-3d pointer-events-none"
        >
          {/* Outer Navy Flap Face */}
          <div className="absolute inset-0 backface-hidden">
            <svg
              viewBox="0 0 420 156"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_6px_12px_rgba(11,33,66,0.24)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="navyFlapOuter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#102D55" />
                  <stop offset="100%" stopColor="#0B2142" />
                </linearGradient>
              </defs>
              <path
                d="M 0,0 L 420,0 L 218,142 Q 210,148 202,142 Z"
                fill="url(#navyFlapOuter)"
                stroke="#0B2142"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M 16,7 L 404,7 L 214,134 Q 210,137 206,134 Z"
                fill="none"
                stroke="#EAF0F8"
                strokeWidth="0.75"
                strokeOpacity="0.45"
              />
            </svg>
          </div>

          {/* Inner Soft-Blue Flap Liner */}
          <div
            style={{ transform: 'rotateX(180deg)' }}
            className="absolute inset-0 backface-hidden"
          >
            <svg
              viewBox="0 0 420 156"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="softBlueFlapInner" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EAF0F8" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
              </defs>
              <path
                d="M 0,156 L 420,156 L 218,14 Q 210,8 202,14 Z"
                fill="url(#softBlueFlapInner)"
                stroke="#102D55"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M 18,149 L 402,149 L 214,22 Q 210,19 206,22 Z"
                fill="none"
                stroke="#24528A"
                strokeWidth="0.75"
                strokeOpacity="0.35"
              />
            </svg>
          </div>
        </div>

        {/* Layer 10: Clipped Interior Pocket Channel */}
        <div
          style={{ clipPath: 'inset(-1500px -600px 0px -600px)' }}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          {/* Emerging Correspondence Stationery Letter (Card 2) with Distinct Top-Right & Bottom-Left Floral Sprays */}
          <div
            ref={emergingLetterRef}
            style={{
              opacity: showPocketLetter ? 1 : 0,
              transformOrigin: 'bottom center',
            }}
            className="absolute left-1/2 bottom-[7%] -translate-x-1/2 w-[88%] h-[88%] bg-[#ECF3FB] border-[1.5px] border-[#102D55] p-2 sm:p-2.5 shadow-2xl flex flex-col items-center justify-between text-center preserve-3d overflow-hidden rounded-[12px]"
            aria-hidden="true"
          >
            <div className="relative z-10 w-full h-full bg-white stationery-paper rounded-[8px] border border-[#24528A]/45 px-2.5 py-2 flex flex-col items-center justify-between text-center overflow-hidden">
              {/* Subtle inner correspondence dashed rule */}
              <div className="pointer-events-none absolute inset-1.5 rounded-[5px] border border-dashed border-[#24528A]/25" />

              {/* Lush Envelope Botanical Sprays: Top-Right and Bottom-Left (Opposite Diagonal from Card 1) */}
              <EnvelopeBotanicalSpray className="pointer-events-none absolute -top-1.5 -right-1.5 w-18 h-18 sm:w-22 sm:h-22 opacity-95" />
              <EnvelopeBotanicalSpray
                flip
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-18 h-18 sm:w-22 sm:h-22 opacity-95"
              />

              {/* Original Ganpati Artwork at Top Centre */}
              <img
                src={INVITATION_CONTENT.ganpatiSrc}
                alt="Lord Ganesha blessing illustration"
                className="relative z-10 w-10 sm:w-12 h-auto object-contain mx-auto select-none"
              />

              {/* Sanskrit Blessing (+2pt) */}
              <p className="relative z-10 font-devanagari text-[calc(9px+2pt)] sm:text-[calc(11px+2pt)] leading-tight font-medium text-[#102D55]">
                {INVITATION_CONTENT.blessing}
              </p>

              {/* Couple Names (+2pt) */}
              <div className="relative z-10 flex flex-col items-center leading-tight">
                <span className="font-display-serif italic text-[calc(12px+2pt)] sm:text-[calc(14px+2pt)] font-semibold text-[#102D55] leading-tight">
                  {INVITATION_CONTENT.bride}
                </span>
                <span className="font-display-serif italic text-[calc(11px+2pt)] text-[#24528A] leading-none">&amp;</span>
                <span className="font-display-serif italic text-[calc(12px+2pt)] sm:text-[calc(14px+2pt)] font-semibold text-[#102D55] leading-tight">
                  {INVITATION_CONTENT.groom}
                </span>
              </div>

              {/* Occasion (+2pt) */}
              <p className="relative z-10 font-ui-sans font-bold text-[calc(7px+2pt)] tracking-[0.18em] text-[#24528A] uppercase leading-tight">
                {INVITATION_CONTENT.occasion}
              </p>

              {/* Date & Venue (+2pt) */}
              <div className="relative z-10 leading-tight">
                <p className="font-editorial-serif text-[calc(7.5px+2pt)] sm:text-[calc(9px+2pt)] tracking-[0.06em] text-[#102D55] uppercase">
                  {INVITATION_CONTENT.dateLabel}
                </p>
                <p className="font-editorial-serif text-[calc(7px+2pt)] sm:text-[calc(8.5px+2pt)] text-[#416A9E]">
                  {INVITATION_CONTENT.venueName}
                </p>
              </div>
            </div>
          </div>

          {/* Returning Personalised 4:5 Card */}
          <div
            ref={pocketCardRef}
            data-testid="returning-card-in-envelope"
            style={{
              opacity: showPocketCard ? 1 : 0,
              transformOrigin: 'center center',
            }}
            className="absolute left-1/2 bottom-[7%] -translate-x-1/2 w-[45%] aspect-[4/5]"
            aria-hidden="true"
          >
            {pocketCardContent}
          </div>
        </div>

        {/* Layer 20: Crisp White Front Envelope Pocket */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden border-[1.25px] border-[#102D55] bg-transparent">
          <svg
            viewBox="0 0 420 260"
            preserveAspectRatio="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="leftFoldShade" x1="0" y1="0" x2="1" y2="0.5">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F3F7FC" />
              </linearGradient>
              <linearGradient id="rightFoldShade" x1="1" y1="0" x2="0" y2="0.5">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F3F7FC" />
              </linearGradient>
              <linearGradient id="bottomFoldShade" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#EAF0F8" />
              </linearGradient>
            </defs>
            <polygon
              points="0,0 210,136 0,260"
              fill="url(#leftFoldShade)"
              stroke="#102D55"
              strokeWidth="0.95"
              strokeOpacity="0.82"
            />
            <polygon
              points="420,0 210,136 420,260"
              fill="url(#rightFoldShade)"
              stroke="#102D55"
              strokeWidth="0.95"
              strokeOpacity="0.82"
            />
            <path
              d="M 0,260 L 198,124 Q 210,116 222,124 L 420,260 Z"
              fill="url(#bottomFoldShade)"
              stroke="#102D55"
              strokeWidth="1.1"
            />
            <rect
              x="9"
              y="9"
              width="402"
              height="242"
              fill="none"
              stroke="#24528A"
              strokeWidth="0.65"
              strokeOpacity="0.32"
            />
          </svg>
        </div>

        {/* Layer 40: Small Refined Embossed Navy D&C Seal */}
        <div
          ref={waxSealRef}
          style={{ opacity: isClosed ? 1 : 0 }}
          className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
        >
          <WaxSealCrest className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_5px_12px_rgba(11,33,66,0.38)]" />
        </div>

        {/* Interactive Click/Tap Overlay */}
        {isClosed && (
          <button
            type="button"
            onClick={onOpenEnvelope}
            aria-label="Open wishes envelope"
            className="absolute inset-0 z-50 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D55]"
          >
            <span className="sr-only">Open wishes envelope</span>
          </button>
        )}
      </div>
    </div>
  );
};
