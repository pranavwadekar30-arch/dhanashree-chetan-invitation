import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Check,
  Download,
  MailOpen,
  MessageCircle,
  PencilLine,
  RefreshCw,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import {
  GeneratedGreetingCardResult,
  generatePersonalGreetingCardPng,
} from '../utils/greetingCardCanvas';
import { isEditableFormState, transitionGreetingState } from '../utils/greetingState';
import {
  buildGreetingFilename,
  buildWhatsAppShareUrl,
  detectIsMobileDevice,
  formatGreetingShareText,
  validateWishInput,
  WishValidationErrors,
} from '../utils/wishes';
import { InteractiveEnvelope } from './InteractiveEnvelope';
import { PersonalGreetingCard } from './PersonalGreetingCard';
import { PersonalGreetingForm } from './PersonalGreetingForm';
import { ThankYouSection } from './ThankYouSection';
import { ActionButton, RoundedSection } from './ui/Primitives';

interface WishesSectionProps {
  onThankYouShown?: (shown: boolean) => void;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ onThankYouShown }) => {
  const [flowState, dispatchFlow] = useReducer(transitionGreetingState, 'ENVELOPE_CLOSED');
  const [guestName, setGuestName] = useState('');
  const [wishes, setWishes] = useState('');
  const [errors, setErrors] = useState<WishValidationErrors>({});
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generatedPngUrl, setGeneratedPngUrl] = useState<string | null>(null);
  const [shareStatusMessage, setShareStatusMessage] = useState<string | null>(null);
  const [canRetryNativeShare, setCanRetryNativeShare] = useState(false);

  const preparedCardRef = useRef<GeneratedGreetingCardResult | null>(null);
  const sawExternalDepartureRef = useRef(false);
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

  // Page Visibility + Window Focus return tracking when WhatsApp is opened externally
  useEffect(() => {
    if (flowState !== 'SHARE_INITIATED') {
      sawExternalDepartureRef.current = false;
      return;
    }

    const markDeparted = () => {
      sawExternalDepartureRef.current = true;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sawExternalDepartureRef.current = true;
      } else if (document.visibilityState === 'visible' && sawExternalDepartureRef.current) {
        sawExternalDepartureRef.current = false;
        setShareStatusMessage(null);
        dispatchFlow('VISIBILITY_RETURNED');
      }
    };

    const handleWindowFocus = () => {
      if (sawExternalDepartureRef.current) {
        sawExternalDepartureRef.current = false;
        setShareStatusMessage(null);
        dispatchFlow('VISIBILITY_RETURNED');
      }
    };

    window.addEventListener('blur', markDeparted);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('blur', markDeparted);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [flowState]);

  const isOpeningSequenceActive =
    flowState === 'ENVELOPE_OPENING' || flowState === 'LETTER_VISIBLE';
  const isReturningSequenceActive =
    flowState === 'CARD_RETURNING' || flowState === 'ENVELOPE_CLOSING';
  const isFallbackOrCancelled =
    flowState === 'SHARING_FALLBACK' ||
    flowState === 'SHARE_CANCELLED' ||
    flowState === 'SHARE_INITIATED';

  // Ensure open flap rests visually behind body whenever in open stationary states
  useEffect(() => {
    if (
      flowState === 'FORM_EDITING' ||
      flowState === 'GENERATING_CARD' ||
      flowState === 'CARD_PREVIEW' ||
      flowState === 'SHARING' ||
      flowState === 'SHARE_INITIATED' ||
      flowState === 'SHARE_CANCELLED' ||
      flowState === 'SHARING_FALLBACK'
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

  const triggerPngDownload = (card: GeneratedGreetingCardResult): boolean => {
    try {
      const link = document.createElement('a');
      link.href = card.previewUrl;
      link.download = card.filename || buildGreetingFilename(guestName);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return true;
    } catch {
      return false;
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
    setShareStatusMessage(null);
    setCanRetryNativeShare(false);
    dispatchFlow('SUBMIT_VALID');

    const result = await renderCanvasCard();
    if (!result) {
      setGenerationError('We could not prepare your greeting card PNG right now. Please try again.');
      dispatchFlow('CARD_FAILED');
      return;
    }

    dispatchFlow('CARD_GENERATED');
  };

  const handleRegenerateCard = async () => {
    if (
      flowState !== 'CARD_PREVIEW' &&
      flowState !== 'SHARING_FALLBACK' &&
      flowState !== 'SHARE_CANCELLED'
    ) {
      return;
    }
    setShareStatusMessage(null);
    setCanRetryNativeShare(false);
    dispatchFlow('REGENERATE_CARD');

    const result = await renderCanvasCard();
    if (!result) {
      setGenerationError('We could not regenerate your greeting card PNG. Please check your message and try again.');
      dispatchFlow('CARD_FAILED');
      return;
    }

    setShareStatusMessage('A fresh 1080 × 1350 PNG greeting card has been rendered.');
    dispatchFlow('CARD_GENERATED');
  };

  const handleEditWishes = () => {
    setShareStatusMessage(null);
    setCanRetryNativeShare(false);
    invalidatePreparedCard();
    dispatchFlow('EDIT_WISHES');
  };

  const handleDownloadCard = async () => {
    const card = preparedCardRef.current ?? (await renderCanvasCard());
    if (!card) {
      setShareStatusMessage('Could not prepare your greeting card PNG. Please tap Regenerate Card.');
      return;
    }

    const downloaded = triggerPngDownload(card);
    setShareStatusMessage(
      downloaded
        ? 'Your 1080 × 1350 greeting card PNG has been downloaded. Attach it inside WhatsApp to share.'
        : 'Download was blocked by browser settings. You can long-press or right-click the card image above to save it.',
    );
  };

  const handleSendGreeting = async () => {
    const card = preparedCardRef.current;
    const file = card?.file ?? null;

    const canUseNativeFileShare = Boolean(
      file &&
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] }),
    );

    if (!canUseNativeFileShare || !card || !file) {
      setCanRetryNativeShare(false);
      const autoSaved = card ? triggerPngDownload(card) : false;
      setShareStatusMessage(
        autoSaved
          ? 'Your greeting card PNG has been saved to your device. Tap Open WhatsApp below and attach the downloaded image manually, then return here to seal your envelope.'
          : 'Direct file sharing is not supported in this browser. Tap Download Card below, attach it inside WhatsApp, then return here to seal your envelope.',
      );
      dispatchFlow('NATIVE_SHARE_UNSUPPORTED');
      return;
    }

    // Invoke navigator.share synchronously inside the click gesture before awaiting
    setShareStatusMessage(null);
    setCanRetryNativeShare(true);

    let sharePromise: Promise<void>;
    try {
      sharePromise = navigator.share({
        title: 'My wishes for Dhanashree & Chetan',
        text: formatGreetingShareText(),
        files: [file],
      });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setShareStatusMessage(
          'Sharing was cancelled. Your greeting card remains ready below to retry, download, or send via WhatsApp.',
        );
        dispatchFlow('SHARE_CANCELLED');
      } else {
        const autoSaved = triggerPngDownload(card);
        setShareStatusMessage(
          autoSaved
            ? 'Your greeting card PNG has been downloaded. Open WhatsApp below and attach it manually.'
            : 'Could not open the share sheet. Download your greeting card below and attach it in WhatsApp.',
        );
        dispatchFlow('NATIVE_SHARE_UNSUPPORTED');
      }
      return;
    }

    dispatchFlow('START_NATIVE_SHARE');

    try {
      await sharePromise;
      setShareStatusMessage(null);
      dispatchFlow('SHARE_COMPLETED');
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setShareStatusMessage(
          'Sharing was cancelled. Your greeting card remains ready below to retry, download, or open in WhatsApp.',
        );
        dispatchFlow('SHARE_CANCELLED');
      } else {
        setShareStatusMessage(
          'Could not complete native sharing. Please download the greeting card below and attach it in WhatsApp.',
        );
        dispatchFlow('NATIVE_SHARE_UNSUPPORTED');
      }
    }
  };

  const handleOpenExternalWhatsApp = () => {
    sawExternalDepartureRef.current = false;
    setShareStatusMessage(
      'WhatsApp has been opened with your message. Please attach your greeting card PNG there — your envelope will seal automatically when you return, or tap Continue below.',
    );
    dispatchFlow('OPEN_EXTERNAL_WHATSAPP');
  };

  const handleContinueToSeal = () => {
    setShareStatusMessage(null);
    dispatchFlow('START_RETURN_TO_ENVELOPE');
  };

  const isMobileDevice = detectIsMobileDevice();
  const whatsAppUrl = buildWhatsAppShareUrl(guestName, wishes, isMobileDevice);
  const showForm = isEditableFormState(flowState);
  const showPreview =
    flowState === 'CARD_PREVIEW' ||
    flowState === 'SHARING' ||
    isFallbackOrCancelled ||
    isReturningSequenceActive;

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
        <ThankYouSection embedded />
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
              {(flowState === 'CARD_PREVIEW' || flowState === 'SHARING') &&
                'Inspect your personalised greeting card PNG before sharing or sealing.'}
              {flowState === 'SHARE_CANCELLED' &&
                'Sharing was cancelled — your card remains ready below.'}
              {(flowState === 'SHARING_FALLBACK' || flowState === 'SHARE_INITIATED') &&
                'Attach your greeting card PNG in WhatsApp, then return to seal the envelope.'}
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

          {/* Closed State Caption & Accessible Open CTA Directly Below Closed Envelope */}
          {flowState === 'ENVELOPE_CLOSED' && (
            <div className="mt-7 sm:mt-8 flex flex-col items-center text-center">
              <p className="font-editorial-serif italic text-base sm:text-lg text-[#102D55] mb-5">
                A little message can make a beautiful memory.
              </p>
              <ActionButton
                variant="navy"
                onClick={handleOpenEnvelope}
                className="min-h-[46px]"
              >
                <MailOpen className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>OPEN ENVELOPE</span>
              </ActionButton>
            </div>
          )}

          {/* Card Preview Controls: EDIT WISHES, REGENERATE CARD, DOWNLOAD CARD, SEND GREETING */}
          {(flowState === 'CARD_PREVIEW' || flowState === 'SHARING') && (
            <div className="w-full max-w-[480px] mt-6 sm:mt-7 flex flex-col items-center gap-3 relative z-30">
              <ActionButton
                variant="navy"
                onClick={handleSendGreeting}
                disabled={flowState === 'SHARING'}
                className="w-full min-h-[48px]"
              >
                <Share2 className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{flowState === 'SHARING' ? 'OPENING SHARE…' : 'SEND GREETING'}</span>
              </ActionButton>

              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <ActionButton
                  variant="outlineNavy"
                  onClick={handleEditWishes}
                  disabled={flowState === 'SHARING'}
                  className="w-full min-h-[44px] px-3 sm:whitespace-nowrap"
                >
                  <PencilLine className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>EDIT WISHES</span>
                </ActionButton>

                <ActionButton
                  variant="outlineNavy"
                  onClick={handleRegenerateCard}
                  disabled={flowState === 'SHARING'}
                  className="w-full min-h-[44px] px-3 sm:whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>REGENERATE CARD</span>
                </ActionButton>

                <ActionButton
                  variant="white"
                  onClick={handleDownloadCard}
                  disabled={flowState === 'SHARING'}
                  className="w-full min-h-[44px] px-3 border border-[#102D55]/25 sm:whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>DOWNLOAD CARD</span>
                </ActionButton>
              </div>

              {shareStatusMessage && (
                <p
                  role="status"
                  className={`mt-1 w-full flex items-center gap-2 font-ui-sans text-xs text-[#102D55] bg-white border border-[#102D55]/25 ${DESIGN_TOKENS.radii.control} px-4 py-2.5`}
                >
                  <Check className="w-3.5 h-3.5 text-[#24528A] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{shareStatusMessage}</span>
                </p>
              )}
            </div>
          )}

          {/* Device-Aware WhatsApp Fallback / Cancelled / Return-Listening Controls */}
          {isFallbackOrCancelled && (
            <div
              data-testid="sharing-fallback-panel"
              className={`w-full max-w-[490px] mt-6 sm:mt-7 ${DESIGN_TOKENS.radii.panel} bg-white border border-[#102D55]/25 p-5 sm:p-7 ${DESIGN_TOKENS.shadows.panel} relative z-30`}
            >
              {shareStatusMessage && (
                <p
                  role="status"
                  className={`mb-5 font-ui-sans text-xs sm:text-sm text-[#102D55] leading-relaxed bg-[#EAF0F8] border border-[#24528A]/20 ${DESIGN_TOKENS.radii.control} px-4 py-3`}
                >
                  {shareStatusMessage}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenExternalWhatsApp}
                  data-testid="open-whatsapp-link"
                  className={`sm:col-span-2 w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 ${DESIGN_TOKENS.radii.control} bg-[#0B2142] text-white font-ui-sans text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#102D55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D55] transition-colors text-center`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>OPEN WHATSAPP</span>
                </a>

                <ActionButton
                  variant="outlineNavy"
                  onClick={handleDownloadCard}
                  className="w-full min-h-[46px]"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>DOWNLOAD CARD</span>
                </ActionButton>

                {canRetryNativeShare ? (
                  <ActionButton
                    variant="outlineNavy"
                    onClick={handleSendGreeting}
                    className="w-full min-h-[46px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>RETRY SHARE</span>
                  </ActionButton>
                ) : (
                  <ActionButton
                    variant="outlineNavy"
                    onClick={handleRegenerateCard}
                    className="w-full min-h-[46px]"
                  >
                    <RefreshCw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>REGENERATE CARD</span>
                  </ActionButton>
                )}

                <ActionButton
                  variant="navy"
                  onClick={handleContinueToSeal}
                  data-testid="continue-seal-button"
                  className="sm:col-span-2 w-full min-h-[46px] bg-[#24528A] hover:bg-[#102D55]"
                >
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>CONTINUE</span>
                </ActionButton>
              </div>

              <p className="mt-4 font-ui-sans text-[11px] text-[#416A9E] text-center leading-relaxed">
                {isMobileDevice
                  ? 'WhatsApp mobile pre-fills your text; attach your downloaded 1080 × 1350 PNG greeting card in WhatsApp, then return here.'
                  : 'WhatsApp Web opens in a new tab with your message; attach your downloaded 1080 × 1350 PNG greeting card inside WhatsApp Web, then return here or tap Continue.'}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={handleEditWishes}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 font-ui-sans text-xs font-semibold tracking-[0.16em] text-[#24528A] hover:text-[#102D55] uppercase underline underline-offset-4 cursor-pointer rounded-[8px]"
                >
                  <PencilLine className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>EDIT WISHES</span>
                </button>

                {canRetryNativeShare && (
                  <button
                    type="button"
                    onClick={handleRegenerateCard}
                    className="inline-flex items-center gap-2 min-h-[44px] px-3 font-ui-sans text-xs font-semibold tracking-[0.16em] text-[#24528A] hover:text-[#102D55] uppercase underline underline-offset-4 cursor-pointer rounded-[8px]"
                  >
                    <RefreshCw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>REGENERATE CARD</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </RoundedSection>
  );
};
