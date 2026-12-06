import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle, ExternalLink, X, Download, Check } from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import { DCMonogram } from './DCMonogram';
import { ActionButton } from './ui/Primitives';
import { buildWhatsAppShareUrl } from '../utils/wishes';

interface CinematicThankYouSequenceProps {
  guestName: string;
  wishes: string;
}

export const CinematicThankYouSequence: React.FC<CinematicThankYouSequenceProps> = ({
  guestName,
  wishes,
}) => {
  const [stage, setStage] = useState<'button_intro' | 'sliding' | 'card_entering' | 'ready'>('button_intro');
  const [showRecipientModal, setShowRecipientModal] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const recipients = [
    { name: 'Primary Contact (Dhanashree & Chetan)', phone: '+91 93252 63646', clean: '919325263646' },
    { name: 'Secondary Contact', phone: '+91 83087 75496', clean: '918308775496' },
  ];

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage('ready');
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setStage('ready'),
    });

    // 1. Button intro (alone, centered)
    tl.to(buttonRef.current, { opacity: 1, scale: 1, duration: 0.4 }, 0.1);
    // Hold for ~800ms
    tl.to({}, { duration: 0.8 });

    // 2. Button sliding down
    tl.call(() => setStage('sliding'));
    tl.to(buttonRef.current, { y: 110, duration: 0.6, ease: 'power2.inOut' });

    // 3. Card entering (fade and rise)
    tl.call(() => setStage('card_entering'));
    tl.fromTo(
      cardRef.current,
      { opacity: 0, y: 35, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power2.out' },
      '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, [prefersReducedMotion]);

  const handleOpenWhatsApp = (cleanPhone: string) => {
    setSelectedRecipient(cleanPhone);
    const isMobile = typeof window !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const url = buildWhatsAppShareUrl(guestName, wishes, isMobile);
    const finalUrl = url.replace(/wa\.me\/\d+/, `wa.me/${cleanPhone}`);
    
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
    setShowRecipientModal(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[720px] mx-auto min-h-[520px] sm:min-h-[600px] flex flex-col items-center justify-center py-6 px-4"
    >
      {/* Thank You Card (Appears above) */}
      <div
        ref={cardRef}
        style={{
          opacity: stage === 'button_intro' || stage === 'sliding' ? 0 : 1,
          transform: stage === 'button_intro' || stage === 'sliding' ? 'translateY(35px) scale(0.96)' : 'translateY(0) scale(1)',
        }}
        className={`w-full max-w-[560px] ${DESIGN_TOKENS.radii.panel} stationery-paper bg-[#0B2142] text-white border border-[#416A9E]/40 p-8 sm:p-12 shadow-[0_32px_80px_-20px_rgba(11,33,66,0.65)] relative z-20 transition-all duration-300`}
      >
        <div className="flex flex-col items-center text-center">
          <DCMonogram variant="white" size={54} className="mb-6" />

          <p className="font-ui-sans text-xs sm:text-sm font-semibold tracking-[0.34em] text-[#D5E1F0] uppercase mb-4">
            THANK YOU
          </p>

          <h2 className="font-display-serif italic font-semibold text-[clamp(2.35rem,7.5vw,3.5rem)] text-white tracking-[0.02em] mb-6 text-balance">
            DHANASHREE &amp; CHETAN
          </h2>

          <div className="flex items-center justify-center gap-4 w-40 mb-6" aria-hidden="true">
            <span className="flex-1 h-px bg-[#416A9E]" />
            <span className="w-2 h-2 rounded-full bg-[#D5E1F0]" />
            <span className="flex-1 h-px bg-[#416A9E]" />
          </div>

          <p className="font-editorial-serif text-lg sm:text-2xl text-white leading-relaxed mb-3">
            Your lovely wishes mean the world to us.
          </p>
          <p className="font-editorial-serif italic text-base sm:text-xl text-[#D5E1F0] leading-relaxed">
            Thank you for being part of our happiness.
          </p>
        </div>
      </div>

      {/* Send Wishes Action Button (Starts centered, slides down below card) */}
      <div
        ref={buttonRef}
        style={{
          transform:
            stage === 'button_intro'
              ? 'translateY(0px)'
              : 'translateY(110px)',
        }}
        className="absolute z-30 transition-transform duration-500 ease-out"
      >
        <ActionButton
          variant="navy"
          onClick={() => setShowRecipientModal(true)}
          className="min-h-[52px] px-8 sm:px-10 text-xs sm:text-sm tracking-[0.2em] font-semibold bg-[#102D55] hover:bg-[#0B2142] text-white shadow-[0_16px_40px_-12px_rgba(11,33,66,0.55)] border border-white/30"
        >
          <MessageCircle className="w-4 h-4 shrink-0 text-[#D5E1F0]" strokeWidth={1.75} aria-hidden="true" />
          <span>SEND WISHES</span>
        </ActionButton>
      </div>

      {/* Recipient Selection Modal */}
      {showRecipientModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 animate-in fade-in duration-200"
        >
          <div
            className={`w-full max-w-[440px] ${DESIGN_TOKENS.radii.panel} bg-white text-[#102D55] border border-[#102D55]/25 p-6 sm:p-8 shadow-[0_24px_64px_-16px_rgba(11,33,66,0.35)] relative`}
          >
            <button
              type="button"
              onClick={() => setShowRecipientModal(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#EAF0F8] text-[#102D55] flex items-center justify-center hover:bg-[#D5E1F0] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>

            <h3
              id="modal-title"
              className="font-display-serif text-xl sm:text-2xl font-semibold text-[#102D55] text-center mb-2"
            >
              Choose where to send your wishes
            </h3>
            <p className="font-editorial-serif italic text-sm text-[#416A9E] text-center mb-6">
              Select one of the numbers below to open WhatsApp with your prefilled greeting.
            </p>

            <div className="space-y-3 mb-6">
              {recipients.map((rec) => (
                <button
                  key={rec.clean}
                  type="button"
                  onClick={() => handleOpenWhatsApp(rec.clean)}
                  className={`w-full text-left p-4 rounded-[14px] border ${
                    selectedRecipient === rec.clean
                      ? 'border-[#102D55] bg-[#EAF0F8]'
                      : 'border-[#102D55]/20 bg-white hover:border-[#102D55]/50 hover:bg-[#FAFBFD]'
                  } transition-all duration-200 flex items-center justify-between cursor-pointer`}
                >
                  <div>
                    <p className="font-ui-sans font-semibold text-sm sm:text-base text-[#102D55]">
                      {rec.phone}
                    </p>
                    <p className="font-ui-sans text-xs text-[#416A9E] mt-0.5">
                      {rec.name}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#24528A] shrink-0" strokeWidth={1.75} />
                </button>
              ))}
            </div>

            <p className="font-ui-sans text-[11px] text-[#416A9E] text-center leading-relaxed bg-[#EAF0F8] p-3 rounded-[10px]">
              Note: Your greeting card PNG has been prepared for download. You can attach it manually inside WhatsApp if desired.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
