import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle, X, Check, AlertCircle } from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import { DCMonogram } from './DCMonogram';
import { BotanicalCornerCluster } from './FloralOrnaments';
import { buildWhatsAppShareUrl } from '../utils/wishes';

interface CinematicThankYouSequenceProps {
  guestName: string;
  wishes: string;
}

export const CinematicThankYouSequence: React.FC<CinematicThankYouSequenceProps> = ({
  guestName,
  wishes,
}) => {
  const [stage, setStage] = useState<'ready'>('ready');
  const [showRecipientModal, setShowRecipientModal] = useState(false);
  const [selectedPhones, setSelectedPhones] = useState<string[]>(['919325263646', '8308775496']);
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [pendingSecondPhone, setPendingSecondPhone] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const recipients = [
    { name: 'Primary Contact (Dhanashree & Chetan)', phone: '+91 93252 63646', clean: '919325263646' },
    { name: 'Secondary Contact', phone: '+91 83087 75496', clean: '8308775496' },
  ];

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion || !cardRef.current) {
      setStage('ready');
      return;
    }

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 25, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' }
    );
  }, [prefersReducedMotion]);

  const toggleRecipient = (clean: string) => {
    setSelectionError(null);
    setSelectedPhones((prev) =>
      prev.includes(clean) ? prev.filter((p) => p !== clean) : [...prev, clean]
    );
  };

  const handleSendToSelected = () => {
    if (selectedPhones.length === 0) {
      setSelectionError('Please select at least one recipient.');
      return;
    }

    setSelectionError(null);
    const isMobile = typeof window !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const baseShareUrl = buildWhatsAppShareUrl(guestName, wishes, isMobile);

    if (selectedPhones.length === 1) {
      const clean = selectedPhones[0];
      const finalUrl = baseShareUrl.replace(/wa\.me\/\d+/, `wa.me/${clean}`);
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
      setShowRecipientModal(false);
    } else {
      const [first, second] = selectedPhones;
      const urlFirst = baseShareUrl.replace(/wa\.me\/\d+/, `wa.me/${first}`);
      const urlSecond = baseShareUrl.replace(/wa\.me\/\d+/, `wa.me/${second}`);

      window.open(urlFirst, '_blank', 'noopener,noreferrer');
      setPendingSecondPhone(second);
    }
  };

  const handleOpenPendingSecond = () => {
    if (!pendingSecondPhone) return;
    const isMobile = typeof window !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const baseShareUrl = buildWhatsAppShareUrl(guestName, wishes, isMobile);
    const finalUrl = baseShareUrl.replace(/wa\.me\/\d+/, `wa.me/${pendingSecondPhone}`);
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
    setPendingSecondPhone(null);
    setShowRecipientModal(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[720px] mx-auto flex flex-col items-center justify-center py-6 px-4"
    >
      {/* Thank You Card (White & Blue Stationery with SEND WISHES button INSIDE) */}
      <div
        ref={cardRef}
        className={`w-full max-w-[540px] ${DESIGN_TOKENS.radii.panel} stationery-paper bg-white text-[#102D55] border-[1.5px] border-[#102D55] p-8 sm:p-12 shadow-[0_32px_80px_-20px_rgba(11,33,66,0.25)] relative z-20 overflow-hidden`}
      >
        <BotanicalCornerCluster className="pointer-events-none absolute -top-2 -left-2 w-16 h-16 sm:w-20 sm:h-20 opacity-85" />
        <BotanicalCornerCluster
          flip
          className="pointer-events-none absolute -bottom-2 -right-2 w-16 h-16 sm:w-20 sm:h-20 opacity-85"
        />
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <DCMonogram variant="navy" size={54} className="mb-6" />

          <p className="font-ui-sans text-xs sm:text-sm font-semibold tracking-[0.34em] text-[#24528A] uppercase mb-4">
            THANK YOU
          </p>

          <h2 className="font-display-serif italic font-semibold text-[clamp(2.35rem,7.5vw,3.3rem)] text-[#102D55] tracking-[0.02em] mb-6 text-balance">
            DHANASHREE <span className="text-[#24528A]">&amp;</span> CHETAN
          </h2>

          <div className="flex items-center justify-center gap-4 w-40 mb-6" aria-hidden="true">
            <span className="flex-1 h-px bg-[#24528A]/40" />
            <span className="w-2 h-2 rounded-full bg-[#24528A]" />
            <span className="flex-1 h-px bg-[#24528A]/40" />
          </div>

          <p className="font-editorial-serif text-lg sm:text-2xl text-[#102D55] leading-relaxed mb-3">
            Your lovely wishes mean the world to us.
          </p>
          <p className="font-editorial-serif italic text-base sm:text-xl text-[#24528A] leading-relaxed mb-8">
            Thank you for being part of our happiness.
          </p>

          {/* SEND WISHES Button INSIDE the Card */}
          <button
            type="button"
            onClick={() => setShowRecipientModal(true)}
            className="min-h-[52px] px-8 sm:px-10 text-xs sm:text-sm tracking-[0.2em] font-semibold bg-[#25D366] hover:bg-[#128C7E] text-white shadow-[0_16px_40px_-12px_rgba(37,211,102,0.55)] border border-white/30 rounded-[12px] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 shrink-0 text-white fill-white" strokeWidth={1.75} aria-hidden="true" />
            <span>SEND WISHES</span>
          </button>
        </div>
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
            className={`w-full max-w-[460px] ${DESIGN_TOKENS.radii.panel} bg-white text-[#102D55] border border-[#102D55]/25 p-6 sm:p-8 shadow-[0_24px_64px_-16px_rgba(11,33,66,0.35)] relative`}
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
            <p className="font-editorial-serif italic text-sm text-[#416A9E] text-center mb-5">
              Both recipients are selected by default. You can send to one or both.
            </p>

            {pendingSecondPhone ? (
              <div className="bg-[#EAF0F8] border border-[#24528A]/30 p-4 rounded-[12px] mb-5 text-center">
                <p className="font-ui-sans text-xs sm:text-sm font-medium text-[#102D55] mb-3">
                  First WhatsApp chat opened! Tap below to open the second recipient chat.
                </p>
                <button
                  type="button"
                  onClick={handleOpenPendingSecond}
                  className="w-full min-h-[46px] bg-[#0B2142] text-white rounded-[10px] font-semibold text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>OPEN SECOND CHAT</span>
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-5">
                  {recipients.map((rec) => {
                    const isChecked = selectedPhones.includes(rec.clean);
                    return (
                      <button
                        key={rec.clean}
                        type="button"
                        onClick={() => toggleRecipient(rec.clean)}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-[14px] border ${
                          isChecked
                            ? 'border-[#102D55] bg-[#EAF0F8]/80 shadow-sm'
                            : 'border-[#102D55]/20 bg-white hover:border-[#102D55]/40'
                        } transition-all duration-200 flex items-center justify-between cursor-pointer`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-[6px] border flex items-center justify-center ${
                              isChecked
                                ? 'bg-[#102D55] border-[#102D55] text-white'
                                : 'border-[#102D55]/40 bg-white'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <p className="font-ui-sans font-semibold text-sm sm:text-base text-[#102D55]">
                              {rec.phone}
                            </p>
                            <p className="font-ui-sans text-xs text-[#416A9E] mt-0.5">
                              {rec.name}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectionError && (
                  <p role="alert" className="mb-4 text-xs font-medium text-red-600 flex items-center gap-1.5 bg-red-50 p-2.5 rounded-[8px]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{selectionError}</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSendToSelected}
                  className="w-full min-h-[48px] mb-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-ui-sans text-xs font-semibold tracking-[0.16em] uppercase rounded-[10px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 fill-white" />
                  <span>PROCEED TO WHATSAPP</span>
                </button>
              </>
            )}

            <p className="font-ui-sans text-[11px] text-[#416A9E] text-center leading-relaxed bg-[#EAF0F8] p-3 rounded-[10px]">
              Note: Your greeting card PNG has been prepared for download. You can attach it manually inside WhatsApp if desired.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
