
import React from 'react';
import { INVITATION_CONTENT } from '../../data/invitation';
import { DCMonogram } from '../DCMonogram';
import { InnerBallroomDoors } from './InnerBallroomDoors';
import { OuterEntranceDoors } from './OuterEntranceDoors';

const BASE_URL = import.meta.env.BASE_URL;

interface EntranceLayoutSpec {
  outerFacadeSrc: string;
  foyerSrc: string;
  doorLeftSrc: string;
  doorRightSrc: string;
  stageClassName: string;
  transformOrigin: string;
  outerApertureStyle: React.CSSProperties;
  innerFoyerPlacementStyle: React.CSSProperties;
  innerDoorwayStyle: React.CSSProperties;
  headerStyle: React.CSSProperties;
  outerPerspective: string;
  innerPerspective: string;
}

const DESKTOP_SPEC: EntranceLayoutSpec = {
  outerFacadeSrc: `${BASE_URL}assets/entrance/outer-desktop.png`,
  foyerSrc: `${BASE_URL}assets/entrance/foyer-desktop.png`,
  doorLeftSrc: `${BASE_URL}assets/entrance/door-left-desktop.png`,
  doorRightSrc: `${BASE_URL}assets/entrance/door-right-desktop.png`,
  stageClassName:
    'relative shrink-0 w-[max(100vw,calc(100dvh*16/9))] h-[max(100dvh,calc(100vw*9/16))]',
  transformOrigin: '50% 71%',
  // Exact transparent portal rectangle of 1376x768 outer-desktop.png: x=[626..751], y=[460..632]
  outerApertureStyle: {
    left: '45.4942%',
    top: '59.8958%',
    width: '9.0843%',
    height: '22.3958%',
  },
  // Positions 16:9 foyer-desktop.png behind outer glass doorway so fluted navy pilasters,
  // coffered lighting, marble floor inlay, and inner ballroom doors read clearly
  innerFoyerPlacementStyle: {
    left: '50%',
    top: '-16%',
    width: '320%',
    height: '132%',
    transform: 'translateX(-50%)',
  },
  // Exact inner doorway inside 1376x768 foyer-desktop.png: x=[630..754], y=[312..492]
  innerDoorwayStyle: {
    left: '45.7849%',
    top: '40.6250%',
    width: '9.0116%',
    height: '23.4375%',
  },
  // Seated squarely inside the grand carved white limestone portico frieze above the canopy
  headerStyle: {
    left: '26%',
    top: '16.9%',
    width: '48%',
    height: '7.0%',
  },
  outerPerspective: '620px',
  innerPerspective: '540px',
};

const MOBILE_SPEC: EntranceLayoutSpec = {
  outerFacadeSrc: `${BASE_URL}assets/entrance/outer-mobile.png`,
  foyerSrc: `${BASE_URL}assets/entrance/foyer-mobile.png`,
  doorLeftSrc: `${BASE_URL}assets/entrance/door-left-mobile.png`,
  doorRightSrc: `${BASE_URL}assets/entrance/door-right-mobile.png`,
  stageClassName:
    'relative shrink-0 w-[max(100vw,calc(100dvh*9/16))] h-[max(100dvh,calc(100vw*16/9))]',
  transformOrigin: '50% 70%',
  // Exact transparent portal rectangle of 768x1376 outer-mobile.png: x=[298..476], y=[824..1106]
  outerApertureStyle: {
    left: '38.8021%',
    top: '59.8837%',
    width: '23.1771%',
    height: '20.4942%',
  },
  // Aligns 9:16 foyer-mobile.png behind outer-mobile double doorway
  innerFoyerPlacementStyle: {
    left: '50%',
    top: '-22%',
    width: '165%',
    height: '146%',
    transform: 'translateX(-50%)',
  },
  // Exact inner doorway inside 768x1376 foyer-mobile.png: x=[307..467], y=[624..886]
  innerDoorwayStyle: {
    left: '39.9740%',
    top: '45.3488%',
    width: '20.8333%',
    height: '19.0407%',
  },
  // Seated squarely inside the carved white limestone architectural frieze panel on outer-mobile.png
  headerStyle: {
    left: '27.6%',
    top: '24.5%',
    width: '44.8%',
    height: '5.8%',
  },
  outerPerspective: '640px',
  innerPerspective: '560px',
};

interface EntranceEnvironmentProps {
  isPortrait: boolean;
  isOpening: boolean;
  onOpenInvitation: () => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
  outerLeftDoorRef: React.RefObject<HTMLDivElement | null>;
  outerRightDoorRef: React.RefObject<HTMLDivElement | null>;
  innerLeftDoorRef: React.RefObject<HTMLDivElement | null>;
  innerRightDoorRef: React.RefObject<HTMLDivElement | null>;
  interiorRevealRef: React.RefObject<HTMLDivElement | null>;
  headerRef: React.RefObject<HTMLDivElement | null>;
  ctaRef: React.RefObject<HTMLDivElement | null>;
}

export const EntranceEnvironment: React.FC<EntranceEnvironmentProps> = ({
  isPortrait,
  isOpening,
  onOpenInvitation,
  stageRef,
  outerLeftDoorRef,
  outerRightDoorRef,
  innerLeftDoorRef,
  innerRightDoorRef,
  interiorRevealRef,
  headerRef,
  ctaRef,
}) => {
  const spec = isPortrait ? MOBILE_SPEC : DESKTOP_SPEC;

  return (
    <>
      <div
        ref={stageRef}
        style={{ transformOrigin: spec.transformOrigin }}
        className={`${spec.stageClassName} will-change-transform`}
      >
        {/* PORTAL CLIP CONTAINER: Everything inside the exterior doorway opening */}
        <div
          style={spec.outerApertureStyle}
          className="absolute z-10 overflow-hidden bg-[#EAF0F8]"
        >
          {/* INNER ARCHITECTURAL FOYER (visible through the outer glass doors!) */}
          <div style={spec.innerFoyerPlacementStyle} className="relative">
            {/* LAYER 0: Live Rendered Invitation Card Preview Unveiled Through Inner Ballroom Doors */}
            <div
              ref={interiorRevealRef}
              style={spec.innerDoorwayStyle}
              className="absolute z-0 bg-[#0B2142] flex items-center justify-center p-1.5 overflow-hidden pointer-events-none"
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-[8px] bg-gradient-to-b from-[#0B2142] via-[#102D55] to-[#0B2142] flex items-center justify-center p-1">
                <div className="w-full max-w-[140px] rounded-[8px] bg-white border border-white/80 shadow-[0_10px_28px_rgba(7,23,49,0.55)] px-1.5 py-2 flex flex-col items-center text-center">
                  <img
                    src={INVITATION_CONTENT.ganpatiSrc}
                    alt=""
                    className="w-4 sm:w-5 h-auto object-contain mb-0.5"
                  />
                  <p className="font-devanagari text-[4.5px] text-[#102D55] mb-0.5">
                    {INVITATION_CONTENT.blessing}
                  </p>
                  <p className="font-display-serif italic font-semibold text-[7.5px] sm:text-[9px] leading-tight text-[#102D55]">
                    {INVITATION_CONTENT.bride} &amp; {INVITATION_CONTENT.groom}
                  </p>
                  <span className="w-4 h-px bg-[#102D55]/25 my-0.5" />
                  <p className="font-ui-sans font-bold text-[4px] tracking-[0.16em] text-[#24528A] uppercase">
                    {INVITATION_CONTENT.occasion}
                  </p>
                  <p className="font-editorial-serif text-[4.5px] text-[#102D55] mt-0.5">
                    {INVITATION_CONTENT.dateLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* LAYER 1: Inner Grand Ballroom Solid Navy Molded Double Doors */}
            <div
              style={{
                ...spec.innerDoorwayStyle,
                perspective: spec.innerPerspective,
              }}
              className="absolute z-10 overflow-visible"
            >
              <InnerBallroomDoors
                doorLeftSrc={spec.doorLeftSrc}
                doorRightSrc={spec.doorRightSrc}
                leftDoorRef={innerLeftDoorRef}
                rightDoorRef={innerRightDoorRef}
              />
            </div>

            {/* LAYER 2: Luminous White-and-Navy Marble Transitional Foyer */}
            <img
              src={spec.foyerSrc}
              alt=""
              aria-hidden="true"
              className="relative z-20 w-full h-full object-fill pointer-events-none select-none block"
            />
          </div>
        </div>

        {/* LAYER 3: Outer Entrance Glass & Deep-Navy Coffered Double Doors Seated at Exterior Jambs */}
        <div
          style={{
            ...spec.outerApertureStyle,
            perspective: spec.outerPerspective,
          }}
          className="absolute z-20 overflow-visible"
        >
          <OuterEntranceDoors
            leftDoorRef={outerLeftDoorRef}
            rightDoorRef={outerRightDoorRef}
          />
        </div>

        {/* LAYER 4: Traditional-Modern Carved Limestone & Navy Banquet Hall Exterior Facade */}
        <img
          src={spec.outerFacadeSrc}
          alt="Luxury carved limestone and navy wedding banquet hall entrance"
          className="relative z-30 w-full h-full object-fill pointer-events-none select-none block"
        />

        {/* LAYER 5A: Crisp High-Contrast Architectural Portico Frieze Typography */}
        <div
          ref={headerRef}
          style={spec.headerStyle}
          className="absolute z-40 flex flex-col items-center justify-center px-2 text-center pointer-events-none"
        >
          {isPortrait ? (
            <div className="flex flex-col items-center justify-center w-full px-1">
              <p className="font-ui-sans font-bold text-[clamp(7.5px,2.1vw,13px)] tracking-[0.28em] text-[#24528A] uppercase leading-none mb-1">
                ENGAGEMENT
              </p>
              <h1 className="font-display-serif font-semibold text-[clamp(11.5px,3.2vw,23px)] tracking-[0.06em] text-[#0B2142] leading-none whitespace-nowrap">
                DHANASHREE <span className="italic font-normal text-[#24528A]">&amp;</span> CHETAN
              </h1>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3.5 px-3">
              <DCMonogram variant="navy" size={28} className="hidden sm:block shrink-0" />
              <div className="flex flex-col items-center justify-center">
                <p className="font-ui-sans font-bold text-[clamp(8.5px,0.85vw,14px)] tracking-[0.34em] text-[#24528A] uppercase leading-none mb-1">
                  ENGAGEMENT
                </p>
                <h1 className="font-display-serif font-semibold text-[clamp(15px,1.72vw,31px)] tracking-[0.08em] text-[#0B2142] leading-none whitespace-nowrap">
                  DHANASHREE <span className="italic font-normal text-[#24528A]">&amp;</span> CHETAN
                </h1>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LAYER 5B: Viewport-Safe Primary Entry Action Guaranteed Visible Across All Viewports */}
      <div
        ref={ctaRef}
        className="fixed inset-x-0 bottom-[max(1.25rem,min(5dvh,3rem))] z-50 flex justify-center px-4 pointer-events-none"
      >
        <button
          type="button"
          onClick={onOpenInvitation}
          disabled={isOpening}
          className="pointer-events-auto inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-[12px] bg-[#0B2142] text-white border border-white/30 font-ui-sans text-xs font-semibold tracking-[0.22em] uppercase shadow-[0_14px_34px_-10px_rgba(11,33,66,0.6)] hover:bg-[#102D55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2142] transition-colors duration-200 cursor-pointer whitespace-nowrap disabled:opacity-75"
        >
          OPEN INVITATION
        </button>
      </div>
    </>
  );
};
