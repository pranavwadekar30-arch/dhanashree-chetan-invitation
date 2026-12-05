import React, { useEffect, useState } from 'react';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { INVITATION_CONTENT } from '../data/invitation';
import { DESIGN_TOKENS } from '../theme/tokens';
import { getCountdownToEvent, padCountdownUnit } from '../utils/countdown';
import { buildGoogleMapsDirectionsUrl } from '../utils/wishes';
import { EditorialCard, RoundedSection } from './ui/Primitives';

export const EventDetails: React.FC = () => {
  const [countdown, setCountdown] = useState(() =>
    getCountdownToEvent(INVITATION_CONTENT.eventIsoDateTime),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownToEvent(INVITATION_CONTENT.eventIsoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mapsUrl = buildGoogleMapsDirectionsUrl(INVITATION_CONTENT.mapsQuery);

  return (
    <RoundedSection
      id="event-details"
      ariaLabelledBy="event-details-heading"
      surface="white"
      className="overflow-hidden p-3.5 sm:p-6 md:p-8 lg:p-10 min-[1600px]:p-12"
    >
      {/* Rounded Navy Editorial Header Band */}
      <div
        className={`${DESIGN_TOKENS.radii.panel} bg-[#102D55] text-white px-5 py-8 sm:px-10 sm:py-11 lg:py-12 text-center shadow-[0_18px_44px_-22px_rgba(11,33,66,0.5)]`}
      >
        <div className="mx-auto max-w-[680px]">
          <p className="font-ui-sans text-[11px] font-semibold tracking-[0.28em] text-[#D5E1F0] uppercase mb-2.5 sm:mb-3">
            EVENT DETAILS
          </p>
          <h2
            id="event-details-heading"
            className="font-display-serif text-[clamp(1.85rem,4.5vw,3rem)] font-medium tracking-[0.04em] text-white mb-2 text-balance"
          >
            THE CELEBRATION
          </h2>
          <p className="font-editorial-serif italic text-base sm:text-xl text-[#EAF0F8]">
            A special occasion. A beautiful beginning.
          </p>
        </div>
      </div>

      {/* Mobile: 1-col | Tablet (600-1023px): 2-col Date/Time + centered full-width Venue | Desktop (1024px+): 3-col */}
      <div className="mt-5 sm:mt-7 lg:mt-8 grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {/* Card 1: DATE (White) */}
        <EditorialCard
          variant="white"
          className="flex flex-col items-center text-center justify-center p-5 sm:p-7 lg:p-8"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#EAF0F8] border border-[#D5E1F0] text-[#102D55] mb-3.5 sm:mb-4">
            <Calendar className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="font-ui-sans text-[11px] font-semibold tracking-[0.24em] text-[#24528A] uppercase mb-1.5 sm:mb-2">
            DATE
          </p>
          <p className="font-editorial-serif text-lg sm:text-xl font-medium text-[#102D55] mb-1">
            12 December 2026
          </p>
          <p className="font-ui-sans text-xs text-[#416A9E] tracking-wide">
            Saturday
          </p>
        </EditorialCard>

        {/* Card 2: TIME (Deep Navy Anchor) */}
        <EditorialCard
          variant="navy"
          className="flex flex-col items-center text-center justify-center p-5 sm:p-7 lg:p-8"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#102D55] border border-[#416A9E]/45 text-[#EAF0F8] mb-3.5 sm:mb-4">
            <Clock className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="font-ui-sans text-[11px] font-semibold tracking-[0.24em] text-[#D5E1F0] uppercase mb-1.5 sm:mb-2">
            TIME
          </p>
          <p className="font-editorial-serif text-lg sm:text-xl font-medium text-white mb-1">
            6:30 PM onwards
          </p>
          <p className="font-ui-sans text-xs text-[#D5E1F0]/85 tracking-wide">
            Asia/Kolkata (IST)
          </p>
        </EditorialCard>

        {/* Card 3: VENUE (White; spans 2 columns on 600-1023px tablets for visual balance) */}
        <EditorialCard
          variant="white"
          className="min-[600px]:col-span-2 lg:col-span-1 flex flex-col items-center text-center justify-center p-5 sm:p-7 lg:p-8"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#EAF0F8] border border-[#D5E1F0] text-[#102D55] mb-3.5 sm:mb-4">
            <MapPin className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="font-ui-sans text-[11px] font-semibold tracking-[0.24em] text-[#24528A] uppercase mb-1.5 sm:mb-2">
            VENUE
          </p>
          <p className="font-editorial-serif text-lg font-medium text-[#102D55] leading-snug mb-1.5">
            Shahi Banquet Hall
          </p>
          <p className="font-ui-sans text-xs text-[#102D55]/80 leading-relaxed max-w-[290px]">
            427, C-25, Kushaba Zanjale Rd, Market Yard, Gultekadi, Pune, Maharashtra 41103711
          </p>
        </EditorialCard>
      </div>

      {/* Directions & Countdown Footer Strip */}
      <div className="mt-7 sm:mt-9 lg:mt-10 flex flex-col items-center text-center gap-6 sm:gap-8">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 ${DESIGN_TOKENS.radii.control} bg-[#102D55] text-white hover:bg-[#0B2142] shadow-[0_12px_28px_-14px_rgba(11,33,66,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D55] font-ui-sans text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-200 whitespace-nowrap`}
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>

        <div
          className={`w-full max-w-[560px] ${DESIGN_TOKENS.radii.card} bg-[#EAF0F8]/75 border border-[#D5E1F0] px-3 sm:px-6 py-4 sm:py-5 flex flex-col items-center`}
        >
          <p className="font-ui-sans text-[10px] font-semibold tracking-[0.24em] text-[#24528A] uppercase mb-2.5 sm:mb-3">
            {countdown.hasStarted ? 'THE CELEBRATION HAS BEGUN' : 'COUNTING DOWN TO THE EVENING'}
          </p>
          {!countdown.hasStarted && (
            <div
              className="inline-flex items-baseline gap-2.5 sm:gap-7 font-display-serif text-[#102D55] tabular-nums"
              aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds remaining`}
            >
              <div className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-medium">
                  {padCountdownUnit(countdown.days)}
                </span>
                <span className="font-ui-sans text-[9px] tracking-[0.18em] text-[#416A9E] uppercase mt-0.5">
                  Days
                </span>
              </div>
              <span className="text-lg sm:text-xl text-[#416A9E]/50" aria-hidden="true">
                ·
              </span>
              <div className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-medium">
                  {padCountdownUnit(countdown.hours)}
                </span>
                <span className="font-ui-sans text-[9px] tracking-[0.18em] text-[#416A9E] uppercase mt-0.5">
                  Hours
                </span>
              </div>
              <span className="text-lg sm:text-xl text-[#416A9E]/50" aria-hidden="true">
                ·
              </span>
              <div className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-medium">
                  {padCountdownUnit(countdown.minutes)}
                </span>
                <span className="font-ui-sans text-[9px] tracking-[0.18em] text-[#416A9E] uppercase mt-0.5">
                  Mins
                </span>
              </div>
              <span className="text-lg sm:text-xl text-[#416A9E]/50" aria-hidden="true">
                ·
              </span>
              <div className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-medium">
                  {padCountdownUnit(countdown.seconds)}
                </span>
                <span className="font-ui-sans text-[9px] tracking-[0.18em] text-[#416A9E] uppercase mt-0.5">
                  Secs
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </RoundedSection>
  );
};
