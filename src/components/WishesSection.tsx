import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import gsap from 'gsap';
import { MailCheck, MailOpen } from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import {
  GeneratedGreetingCardResult,
  generatePersonalGreetingCardPng,
} from '../utils/greetingCardCanvas';
import { GreetingFlowState, isEditableFormState, transitionGreetingState } from '../utils/greetingState';
import { validateWishInput, WishValidationErrors } from '../utils/wishes';
import { InteractiveEnvelope } from './InteractiveEnvelope';
import { PersonalGreetingCard } from './PersonalGreetingCard';
import { PersonalGreetingForm } from './PersonalGreetingForm';
import { CinematicThankYouSequence } from './CinematicThankYouSequence';
import { ActionButton, RoundedSection } from './ui/Primitives';

function getInitialFlowState(): GreetingFlowState {
  if (typeof window === 'undefined') return 'ENVELOPE_CLOSED';
  const params = new URLSearchParams(window.location.search);
  if (params.get('test') === 'thankyou' || params.get('state') === 'thankyou') {
    return 'THANK_YOU';
  }
  return 'ENVELOPE_CLOSED';
}

interface WishesSectionProps {
  onThankYouShown?: (shown: boolean) => void;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ onThankYouShown }) => {
  const [flowState, dispatchFlow] = useReducer(transitionGreetingState, undefined, getInitialFlowState);
  const [guestName, setGuestName] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('test') === 'thankyou' || params.get('state') === 'thankyou') return 'Aanchal & Family';
    }
    return '';
  });
  const [wishes, setWishes] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('test') === 'thankyou' || params.get('state') === 'thankyou') {
        return 'Wishing Dhanashree and Chetan a wonderful lifetime of love and joy together!';
      }
    }
    return '';
  });
  const [errors, setErrors] = useState<WishValidationErrors>({});
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generatedPngUrl, setGeneratedPngUrl] = useState<string | null>(null);

  const preparedCardRef = useRef<GeneratedGreetingCardResult | null>(null);
  const envelopeBoxRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const waxSealRef = useRef<HTMLDivElement>(null);
  const emergingLetterRef = useRef<HTMLDivElement>(null);
  const formRevealRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const pocketCardRef = useRef<HTMLDivElement>(null);

  const onThankYouShownRef = useRef(onThankYouShown);
  onThankYouShownRef.current = onThankYouShown;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const invalidatePreparedCard = useCallback(() => {
    const prev = preparedCardRef.current;
    if (prev?.usedObjectUrl && prev.previewUrl) {
      URL.revokeObjectURL(prev.previewUrl);
    }
    preparedCardRef.current = null;
    setGeneratedPngUrl(null);
  }, []);

  useEffect(() => {
    return () => {
      const prev = preparedCardRef.current;
      if (prev?.usedObjectUrl && prev.previewUrl) {
        URL.revokeObjectURL(prev.previewUrl);
      }
    };
  }, []);

  useEffect(() => {
    onThankYouShownRef.current?.(flowState === 'THANK_YOU');
  }, [flowState]);

  const isOpeningSequenceActive =
    flowState === 'ENVELOPE_OPENING' || flowState === 'LETTER_VISIBLE';
  const isReturningSequenceActive =
    flowState === 'CARD_RETURNING' || flowState === 'ENVELOPE_CLOSING';

  // Ensure open flap rests visually behind body whenever in open stationary states
  useEffect(() => {
    if (
      flowState === 'FORM_EDITING' ||
      flowState === 'GENERATING_CARD' ||
      flowState === 'CARD_PREVIEW'
    ) {
      if (topFlapRef.current) {
        gsap.set(topFlapRef.current, { rotateX: 180, zIndex: 5 });
      }
      if (waxSealRef.current) {
        gsap.set(waxSealRef.current, { opacity: 0 });
      }
      if (emergingLetterRef.current) {
        gsap.set(emergingLetterRef.current, { opacity: 0 });
      }
      if (pocketCardRef.current) {
        gsap.set(pocketCardRef.current, { opacity: 0 });
      }
    }
  }, [flowState]);

  // Smooth unfold reveal when form appears after letter emergence
  useEffect(() => {
    if (flowState !== 'FORM_EDITING' || !formRevealRef.current || prefersReducedMotion()) {
      return;
    }

    gsap.fromTo(
      formRevealRef.current,
      { y: 18, scaleY: 0.9, opacity: 0.6, transformOrigin: 'bottom center' },
      { y: 0, scaleY: 1, opacity: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform' },
    );
  }, [flowState]);

  // Opening choreography: Seal releases -> Navy flap rotates from top hinge -> Paper emerges -> Unfolds into form
  useEffect(() => {
    if (!isOpeningSequenceActive) return;

    if (
      !envelopeBoxRef.current ||
      !topFlapRef.current ||
      !waxSealRef.current ||
      !emergingLetterRef.current
    ) {
      return;
    }

    gsap.set(topFlapRef.current, { rotateX: 0, zIndex: 30 });
    gsap.set(waxSealRef.current, { opacity: 1, scale: 1, y: 0 });
    gsap.set(emergingLetterRef.current, {
      yPercent: 18,
      scaleY: 0.46,
      rotateX: -14,
      opacity: 0,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        dispatchFlow('LETTER_UNFOLDED');
      },
    });

    tl.to(
      envelopeBoxRef.current,
      { y: -6, duration: 0.3, ease: 'power2.out' },
      0,
    );
    tl.to(
      waxSealRef.current,
      { y: -10, scale: 0.72, opacity: 0, duration: 0.32, ease: 'power2.in' },
      0.06,
    );

    tl.to(
      topFlapRef.current,
      { rotateX: 180, duration: 0.66, ease: 'power2.inOut' },
      0.28,
    );
    tl.set(topFlapRef.current, { zIndex: 5 }, 0.61);

    tl.to(
      emergingLetterRef.current,
      { opacity: 1, duration: 0.16, ease: 'none' },
      0.84,
    );

    tl.to(
      emergingLetterRef.current,
      { yPercent: -52, duration: 0.68, ease: 'power3.out' },
      0.92,
    );
    tl.call(() => dispatchFlow('LETTER_EMERGED'), undefined, 1.56);

    tl.to(
      emergingLetterRef.current,
      { scaleY: 1, rotateX: 0, duration: 0.56, ease: 'power2.out' },
      1.62,
    );
    tl.to(
      envelopeBoxRef.current,
      { y: 0, duration: 0.35, ease: 'power2.out' },
      1.65,
    );

    return () => {
      tl.kill();
    };
  }, [isOpeningSequenceActive]);

  // Returning & closing choreography: Same personalised card returns into same open envelope -> flap closes -> seal returns -> exits -> Thank You
  useEffect(() => {
    if (!isReturningSequenceActive) return;

    if (prefersReducedMotion()) {
      const timer = window.setTimeout(() => {
        dispatchFlow('ENVELOPE_SENT');
      }, 350);
      return () => window.clearTimeout(timer);
    }

    if (
      !envelopeBoxRef.current ||
      !topFlapRef.current ||
      !waxSealRef.current ||
      !pocketCardRef.current
    ) {
      return;
    }

    const targetRect = pocketCardRef.current.getBoundingClientRect();
    const previewRect = previewCardRef.current?.getBoundingClientRect();

    const dx =
      previewRect && targetRect.width > 0
        ? previewRect.left + previewRect.width / 2 - (targetRect.left + targetRect.width / 2)
        : 0;
    const dy =
      previewRect && targetRect.height > 0
        ? previewRect.top + previewRect.height / 2 - (targetRect.top + targetRect.height / 2)
        : -targetRect.height * 1.15;
    const scaleRatio =
      previewRect && targetRect.width > 0 ? previewRect.width / targetRect.width : 1.75;

    envelopeBoxRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });

    gsap.set(envelopeBoxRef.current, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0 });
    gsap.set(topFlapRef.current, { rotateX: 180, zIndex: 5 });
    gsap.set(waxSealRef.current, { opacity: 0, scale: 0.72, y: -10 });
    gsap.set(pocketCardRef.current, {
      x: dx,
      y: dy,
      scale: scaleRatio,
      opacity: 1,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        dispatchFlow('ENVELOPE_SENT');
      },
    });

    tl.to(
      pocketCardRef.current,
      {
        x: 0,
        y: -(targetRect.height * 0.94),
        scale: 1,
        duration: 0.68,
        ease: 'power2.inOut',
      },
      0.08,
    );

    tl.to(
      pocketCardRef.current,
      {
        y: 0,
        scale: 0.96,
        duration: 0.7,
        ease: 'power3.inOut',
      },
      0.82,
    );

    tl.to(
      pocketCardRef.current,
      {
        y: 22,
        opacity: 0,
        duration: 0.24,
        ease: 'power1.in',
      },
      1.54,
    );
    tl.call(() => dispatchFlow('CARD_INSIDE_ENVELOPE'), undefined, 1.58);

    tl.to(
      topFlapRef.current,
      {
        rotateX: 0,
        duration: 0.64,
        ease: 'power2.inOut',
      },
      1.62,
    );
    tl.set(topFlapRef.current, { zIndex: 30 }, 1.94);

    tl.to(
      waxSealRef.current,
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.34,
        ease: 'back.out(1.6)',
      },
      2.22,
    );

    tl.to(
      envelopeBoxRef.current,
      {
        x: 160,
        y: -32,
        rotation: -3,
        scale: 0.94,
        opacity: 0,
        duration: 0.66,
        ease: 'power2.in',
      },
      2.76,
    );

    return () => {
      tl.kill();
    };
  }, [isReturningSequenceActive]);

  const handleOpenEnvelope = () => {
    if (flowState !== 'ENVELOPE_CLOSED') return;

    if (prefersReducedMotion()) {
      dispatchFlow('OPEN_ENVELOPE_INSTANT');
      return;
    }

    dispatchFlow('OPEN_ENVELOPE');
  };

  const renderCanvasCard = async (): Promise<GeneratedGreetingCardResult | null> => {
    try {
      invalidatePreparedCard();
      const result = await generatePersonalGreetingCardPng({
        guestName,
        wishes,
      });
      preparedCardRef.current = result;
      setGeneratedPngUrl(result.previewUrl);
      return result;
    } catch (error) {
      if (import.meta.env.DEV) {
        console.debug('[WishesSection] Card PNG generation failed', error);
      }
      return null;
    }
  };

  const handleCreateGreetingCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (flowState !== 'FORM_EDITING') return;

    const validation = validateWishInput(guestName, wishes);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setGenerationError(null);
    dispatchFlow('SUBMIT_VALID');

    const result = await renderCanvasCard();
    if (!result) {
      setGenerationError('We could not prepare your greeting card PNG right now. Please try again.');
      dispatchFlow('CARD_FAILED');
      return;
    }

    dispatchFlow('CARD_GENERATED');
  };

  const handleCloseEnvelope = () => {
    dispatchFlow('START_RETURN_TO_ENVELOPE');
  };

  const showForm = isEditableFormState(flowState);
  const showPreview = flowState === 'CARD_PREVIEW' || isReturningSequenceActive;

  // Reveal final Thank-You message ONLY after the complete envelope sending animation finishes
  if (flowState === 'THANK_YOU') {
    return (
      <section
        id="send-wishes"
        aria-labelledby="wishes-heading"
        className={`pt-5 pb-12 sm:pt-7 sm:pb-16 ${DESIGN_TOKENS.containers.sectionPadX} scroll-mt-20`}
      >
        <h2 id="wishes-heading" className="sr-only">
          Thank you for your wishes
        </h2>
        <CinematicThankYouSequence guestName={guestName || 'Aanchal & Family'} wishes={wishes || 'Wishing Dhanashree and Chetan a wonderful lifetime of love and joy!'} />
      </section>
    );
  }

  return (
    <RoundedSection
      id="send-wishes"
      ariaLabelledBy="wishes-heading"
      surface="softBlue"
      className="overflow-hidden p-3.5 sm:p-8 lg:p-10"
    >
      {/* Rounded Navy Section Header Band */}
      <div
        className={`${DESIGN_TOKENS.radii.panel} bg-[#102D55] text-white px-5 py-7 sm:px-10 sm:py-10 text-center shadow-[0_18px_44px_-22px_rgba(11,33,66,0.45)]`}
      >
        <div className="mx-auto max-w-[600px]">
          <h2
            id="wishes-heading"
            className="font-display-serif text-[clamp(1.85rem,6.5vw,2.65rem)] font-medium tracking-[0.04em] text-white text-balance"
          >
            SEND YOUR WISHES
          </h2>
          {flowState !== 'ENVELOPE_CLOSED' && (
            <p className="mt-2 font-editorial-serif italic text-base sm:text-lg text-[#EAF0F8]">
              {isOpeningSequenceActive && 'Unsealing your stationery envelope…'}
              {showForm && 'Write your personal message on the correspondence sheet below.'}
              {flowState === 'CARD_PREVIEW' &&
                'Your personalised greeting card is ready — close the envelope to seal your wishes.'}
              {isReturningSequenceActive &&
                'Placing your personalised greeting card back into the envelope…'}
            </p>
          )}
        </div>
      </div>

      {/* Unified Physical Correspondence Stage (Single Continuous Envelope) */}
      <div
        data-testid="wishes-flow-stage"
        data-flow-state={flowState}
        className="pt-6 pb-4 sm:pt-10 sm:pb-6"
      >
        <div className="mx-auto max-w-[920px] flex flex-col items-center">
          {/* Emerged Letter Form OR Generated 4:5 Canvas PNG Preview Directly Above Open Envelope */}
          {showForm && (
            <div ref={formRevealRef} className="w-full mb-6 sm:mb-8 relative z-30">
              <PersonalGreetingForm
                guestName={guestName}
                wishes={wishes}
                errors={errors}
                isGenerating={flowState === 'GENERATING_CARD'}
                generationError={generationError}
                onNameChange={(val) => {
                  setGuestName(val);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                  if (generationError) setGenerationError(null);
                  invalidatePreparedCard();
                  dispatchFlow('INPUT_CHANGED');
                }}
                onWishesChange={(val) => {
                  setWishes(val);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                  if (generationError) setGenerationError(null);
                  invalidatePreparedCard();
                  dispatchFlow('INPUT_CHANGED');
                }}
                onSubmit={handleCreateGreetingCard}
              />
            </div>
          )}

          {showPreview && (
            <div
              ref={previewCardRef}
              data-testid="greeting-preview-stage"
              data-flow-state={flowState}
              className={`w-full max-w-[360px] sm:max-w-[400px] mb-5 sm:mb-6 relative z-30 transition-opacity duration-150 ${
                isReturningSequenceActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {generatedPngUrl ? (
                <div
                  className={`${DESIGN_TOKENS.radii.card} border-[1.25px] border-[#102D55] bg-white p-2 sm:p-2.5 ${DESIGN_TOKENS.shadows.panel}`}
                >
                  <img
                    data-testid="generated-card-image"
                    src={generatedPngUrl}
                    alt={`Personalised engagement greeting card from ${guestName.trim()}`}
                    className="w-full aspect-[4/5] object-contain block rounded-[12px] sm:rounded-[14px]"
                  />
                </div>
              ) : (
                <PersonalGreetingCard guestName={guestName} wishes={wishes} />
              )}
            </div>
          )}

          {/* The Single Original Physical Envelope */}
          <div
            className={`w-full flex flex-col items-center ${
              isOpeningSequenceActive ? 'pt-24 sm:pt-32' : ''
            }`}
          >
            <InteractiveEnvelope
              flowState={flowState}
              onOpenEnvelope={handleOpenEnvelope}
              pocketCardContent={
                generatedPngUrl ? (
                  <img
                    src={generatedPngUrl}
                    alt=""
                    className="w-full h-full object-contain rounded-[10px] border border-[#102D55] shadow-md bg-white"
                  />
                ) : (
                  <PersonalGreetingCard
                    guestName={guestName}
                    wishes={wishes}
                    compactForEnvelope
                  />
                )
              }
              envelopeBoxRef={envelopeBoxRef}
              topFlapRef={topFlapRef}
              waxSealRef={waxSealRef}
              emergingLetterRef={emergingLetterRef}
              pocketCardRef={pocketCardRef}
            />
          </div>

          {/* Single Horizontally Centred Entry CTA Directly Below Closed Envelope */}
          {flowState === 'ENVELOPE_CLOSED' && (
            <div className="mt-7 sm:mt-8 w-full flex justify-center">
              <button
                type="button"
                onClick={handleOpenEnvelope}
                data-testid="pack-your-wishes-button"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 sm:px-10 py-3 rounded-[12px] bg-white hover:bg-[#EAF0F8] text-[#102D55] border-[1.5px] border-[#102D55] shadow-[0_12px_28px_-14px_rgba(11,33,66,0.28)] hover:shadow-[0_16px_32px_-14px_rgba(11,33,66,0.36)] hover:-translate-y-0.5 font-ui-sans text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D55] whitespace-nowrap"
              >
                <MailOpen className="w-4 h-4 shrink-0 text-[#24528A]" strokeWidth={1.75} aria-hidden="true" />
                <span>Open Envelope</span>
              </button>
            </div>
          )}

          {/* Card Preview Primary Control: CLOSE ENVELOPE */}
          {flowState === 'CARD_PREVIEW' && (
            <div className="w-full max-w-[460px] mt-6 sm:mt-7 flex flex-col items-center relative z-30">
              <ActionButton
                variant="navy"
                onClick={handleCloseEnvelope}
                data-testid="close-envelope-button"
                className="w-full min-h-[48px]"
              >
                <MailCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>CLOSE ENVELOPE</span>
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </RoundedSection>
  );
};
