import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { EntranceEnvironment } from './EntranceEnvironment';

interface EntranceAnimationProps {
  onOpened: () => void;
}

/**
 * Orchestrates the single continuous dual-threshold opening choreography (~2.58s):
 * Stage 1: Closed exterior facade + outer glass doors (showing foyer & inner doors through glass)
 * Stage 2: Outer entrance doors swing smoothly open on outer hinges
 * Stage 3: Without pause, camera glides forward through the marble foyer while
 *          inner ballroom doors swing inward, unveiling the live invitation website
 * Stage 4–5: Seamless transition onto the fully interactive engagement website
 */
export const EntranceAnimation: React.FC<EntranceAnimationProps> = ({ onOpened }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const outerLeftDoorRef = useRef<HTMLDivElement>(null);
  const outerRightDoorRef = useRef<HTMLDivElement>(null);
  const innerLeftDoorRef = useRef<HTMLDivElement>(null);
  const innerRightDoorRef = useRef<HTMLDivElement>(null);
  const interiorRevealRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [isOpening, setIsOpening] = useState(false);
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false,
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleResize = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleOpenInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: onOpened,
      });
      return;
    }

    const zoomDoor1 = isPortrait ? 1.5 : 2.0;
    const zoomDoor2 = isPortrait ? 3.0 : 4.6;
    const zoomThrough = isPortrait ? 5.0 : 6.8;

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened();
      },
    });

    // Clear CTA & exterior fascia label smoothly as the entrance begins
    tl.to(
      ctaRef.current,
      {
        opacity: 0,
        y: 6,
        duration: 0.2,
        ease: 'power2.out',
      },
      0,
    );

    tl.to(
      headerRef.current,
      {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.out',
      },
      0.08,
    );

    // 1. Camera zooms towards the first door
    tl.to(
      stageRef.current,
      {
        scale: zoomDoor1,
        duration: 0.52,
        ease: 'power2.inOut',
      },
      0.04,
    );

    // 2. First door opens naturally and fully (remains open)
    tl.to(
      outerLeftDoorRef.current,
      {
        rotateY: 108,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.5,
    );
    tl.to(
      outerRightDoorRef.current,
      {
        rotateY: -108,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.5,
    );

    // 3. Camera moves smoothly through open first door towards the second door
    tl.to(
      stageRef.current,
      {
        scale: zoomDoor2,
        duration: 0.66,
        ease: 'power2.inOut',
      },
      1.06,
    );

    // 4. Second door starts opening promptly and smoothly (matching first door quality, both remain open)
    tl.to(
      innerLeftDoorRef.current,
      {
        rotateY: 106,
        duration: 0.56,
        ease: 'power2.inOut',
      },
      1.68,
    );
    tl.to(
      innerRightDoorRef.current,
      {
        rotateY: -106,
        duration: 0.56,
        ease: 'power2.inOut',
      },
      1.68,
    );

    // 5. Camera glides smoothly through the open second door into the bright interior
    tl.to(
      stageRef.current,
      {
        scale: zoomThrough,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      2.38,
    );

    // 6. Seamless reveal of the invitation website
    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
      },
      2.85,
    );
  };

  return (
    <div
      ref={containerRef}
      data-testid="entrance-doors"
      data-opening={isOpening ? 'true' : 'false'}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white select-none"
      role="region"
      aria-label="Banquet Hall Entrance"
    >
      <EntranceEnvironment
        isPortrait={isPortrait}
        isOpening={isOpening}
        onOpenInvitation={handleOpenInvitation}
        stageRef={stageRef}
        outerLeftDoorRef={outerLeftDoorRef}
        outerRightDoorRef={outerRightDoorRef}
        innerLeftDoorRef={innerLeftDoorRef}
        innerRightDoorRef={innerRightDoorRef}
        interiorRevealRef={interiorRevealRef}
        headerRef={headerRef}
        ctaRef={ctaRef}
      />
    </div>
  );
};
