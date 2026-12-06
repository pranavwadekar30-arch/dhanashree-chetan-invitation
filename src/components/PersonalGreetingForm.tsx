import React from 'react';
import { Sparkles } from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import { MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH, WishValidationErrors } from '../utils/wishes';
import { EnvelopeBotanicalSpray } from './FloralOrnaments';
import { ActionButton } from './ui/Primitives';

interface PersonalGreetingFormProps {
  guestName: string;
  wishes: string;
  errors: WishValidationErrors;
  isGenerating: boolean;
  generationError: string | null;
  onNameChange: (value: string) => void;
  onWishesChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const PersonalGreetingForm: React.FC<PersonalGreetingFormProps> = ({
  guestName,
  wishes,
  errors,
  isGenerating,
  generationError,
  onNameChange,
  onWishesChange,
  onSubmit,
}) => {
  return (
    <div
      data-testid="greeting-form-panel"
      className={`mx-auto w-full max-w-[520px] ${DESIGN_TOKENS.radii.card} bg-[#ECF3FB] border-[1.5px] border-[#102D55] p-2.5 sm:p-3 ${DESIGN_TOKENS.shadows.panel}`}
    >
      <div className="relative overflow-hidden rounded-[12px] sm:rounded-[14px] bg-white stationery-paper border border-[#24528A]/45 px-5 py-7 sm:px-9 sm:py-8">
        {/* Bespoke correspondence letter inner hairline rule */}
        <div
          className="pointer-events-none absolute inset-2.5 rounded-[8px] border border-dashed border-[#24528A]/25"
          aria-hidden="true"
        />

        {/* Exact same lush Top-Right & Bottom-Left floral sprays as the emerging envelope letter */}
        <EnvelopeBotanicalSpray className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 sm:w-28 sm:h-28 opacity-95" />
        <EnvelopeBotanicalSpray
          flip
          className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-28 sm:h-28 opacity-95"
        />

        <form onSubmit={onSubmit} noValidate className="relative z-10 flex flex-col min-w-0">
          <div className="text-center mb-6 px-6 sm:px-10">
            <p className="font-ui-sans text-[10px] font-bold tracking-[0.26em] text-[#24528A] uppercase mb-1.5">
              FROM THE ENVELOPE · PERSONAL NOTE
            </p>
            <h3 className="font-display-serif italic text-[clamp(1.35rem,3.8vw,1.7rem)] font-semibold tracking-[0.02em] text-[#102D55] leading-snug mb-2.5 text-balance">
              A Message for Dhanashree &amp; Chetan
            </h3>
            <div className="mx-auto flex items-center justify-center gap-2" aria-hidden="true">
              <span className="w-10 h-px bg-[#24528A]/40" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#24528A]" />
              <span className="w-10 h-px bg-[#24528A]/40" />
            </div>
          </div>

          {/* YOUR NAME */}
          <div className="mb-4">
            <label
              htmlFor="guest-name-input"
              className="block font-ui-sans text-[11px] font-semibold tracking-[0.2em] text-[#102D55] uppercase mb-1.5"
            >
              YOUR NAME
            </label>
            <input
              id="guest-name-input"
              type="text"
              value={guestName}
              maxLength={MAX_NAME_LENGTH}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'guest-name-error' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 bg-white ${DESIGN_TOKENS.radii.input} border border-[#102D55]/35 text-[#102D55] placeholder:text-[#416A9E]/60 font-ui-sans text-sm focus:outline-none focus:border-[#102D55] focus:ring-1 focus:ring-[#102D55]`}
            />
            {errors.name && (
              <p
                id="guest-name-error"
                role="alert"
                className="mt-1.5 font-ui-sans text-xs text-[#0B2142] font-medium"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* YOUR WISHES */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="guest-wishes-input"
                className="block font-ui-sans text-[11px] font-semibold tracking-[0.2em] text-[#102D55] uppercase"
              >
                YOUR WISHES
              </label>
              <span className="font-ui-sans text-[11px] text-[#416A9E] tabular-nums">
                {wishes.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="guest-wishes-input"
              rows={4}
              value={wishes}
              maxLength={MAX_MESSAGE_LENGTH}
              onChange={(e) => onWishesChange(e.target.value)}
              placeholder="Write your heartfelt wishes for the couple"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'guest-wishes-error' : undefined}
              className={`w-full px-3.5 py-2.5 bg-white ${DESIGN_TOKENS.radii.input} border border-[#102D55]/35 text-[#102D55] placeholder:text-[#416A9E]/60 font-ui-sans text-sm leading-relaxed focus:outline-none focus:border-[#102D55] focus:ring-1 focus:ring-[#102D55] resize-none`}
            />
            {errors.message && (
              <p
                id="guest-wishes-error"
                role="alert"
                className="mt-1.5 font-ui-sans text-xs text-[#0B2142] font-medium"
              >
                {errors.message}
              </p>
            )}
          </div>

          {generationError && (
            <p
              role="alert"
              className={`mb-4 font-ui-sans text-xs text-[#0B2142] bg-[#EAF0F8] border border-[#102D55]/25 ${DESIGN_TOKENS.radii.control} px-3.5 py-2.5`}
            >
              {generationError}
            </p>
          )}

          <div className="flex justify-center">
            <ActionButton
              type="submit"
              variant="navy"
              disabled={isGenerating}
              className="w-full sm:w-auto sm:min-w-[240px] min-h-[46px]"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{isGenerating ? 'PREPARING CARD…' : 'GENERATE GREETING'}</span>
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
};
