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
        duration: 0.25,
        ease: 'power2.out',
      },
      0,
    );

    tl.to(
      headerRef.current,
      {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      },
      0.15,
    );

    // Stage 2: Outer entrance glass doors swing open on outer hinges
    tl.to(
      outerLeftDoorRef.current,
      {
        rotateY: 88,
        duration: 1.0,
        ease: 'power2.inOut',
      },
      0.06,
    );

    tl.to(
      outerRightDoorRef.current,
      {
        rotateY: -88,
        duration: 1.0,
        ease: 'power2.inOut',
      },
      0.06,
    );

    // Continuous smooth forward camera glide across the outer threshold into the inner foyer
    tl.to(
      stageRef.current,
      {
        scale: 1.48,
        duration: 1.55,
        ease: 'power2.inOut',
      },
      0.42,
    );

    // Stage 3 (overlapping seamlessly, zero pause): Inner ballroom doors swing inward
    tl.to(
      innerLeftDoorRef.current,
      {
        rotateY: 85,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      0.72,
    );

    tl.to(
      innerRightDoorRef.current,
      {
        rotateY: -85,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      0.72,
    );

    // Luminous threshold illumination as inner ballroom opens
    tl.to(
      interiorRevealRef.current,
      {
        opacity: 1,
        duration: 0.65,
        ease: 'power2.out',
      },
      0.85,
    );

    // Stage 4–5: Glide smoothly through the open inner doors into the live website
    tl.to(
      stageRef.current,
      {
        scale: 2.05,
        duration: 0.65,
        ease: 'power2.out',
      },
      1.92,
    );

    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.52,
        ease: 'power2.out',
      },
      2.02,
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
