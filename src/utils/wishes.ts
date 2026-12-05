export interface WishValidationErrors {
  name?: string;
  message?: string;
}

export interface WishFormValidation {
  isValid: boolean;
  trimmedName: string;
  trimmedMessage: string;
  errors: WishValidationErrors;
}

export interface DeviceShareSignals {
  userAgentDataMobile?: boolean;
  coarsePointer?: boolean;
  hasTouch?: boolean;
  maxTouchPoints?: number;
  viewportWidth?: number;
  userAgent?: string;
}

export const MAX_NAME_LENGTH = 48;
export const MAX_MESSAGE_LENGTH = 260;

export function validateWishInput(name: string, message: string): WishFormValidation {
  const trimmedName = name.trim();
  const trimmedMessage = message.replace(/\r\n/g, '\n').trim();
  const errors: WishValidationErrors = {};

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }

  if (!trimmedMessage) {
    errors.message = 'Please write your engagement wishes for Dhanashree & Chetan.';
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    trimmedName,
    trimmedMessage,
    errors,
  };
}

export function buildGreetingFilename(guestName: string): string {
  const slug = guestName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  return slug
    ? `Dhanashree-Chetan-Greeting-${slug}.png`
    : 'Dhanashree-Chetan-Greeting.png';
}

export function formatGreetingShareText(): string {
  return 'My wishes for Dhanashree & Chetan.';
}

/**
 * Pure multi-signal device detection combining userAgentData, pointer/touch capabilities,
 * viewport width, and user-agent string (never relying on user-agent alone).
 */
export function isMobileShareContext(signals: DeviceShareSignals): boolean {
  if (typeof signals.userAgentDataMobile === 'boolean') {
    if (signals.userAgentDataMobile) return true;
    // Even if userAgentData.mobile is false, respect coarse touch mobile viewports or explicit mobile UAs
  }

  const ua = signals.userAgent ?? '';
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua)) {
    return true;
  }

  const narrowViewport =
    typeof signals.viewportWidth === 'number' && signals.viewportWidth > 0 && signals.viewportWidth <= 900;
  const touchCapable = Boolean(signals.hasTouch) || (signals.maxTouchPoints ?? 0) > 0;

  if (signals.coarsePointer && narrowViewport) {
    return true;
  }

  if (touchCapable && narrowViewport && signals.coarsePointer !== false) {
    return true;
  }

  return false;
}

export function detectIsMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
  const coarsePointer =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)').matches
      : undefined;

  return isMobileShareContext({
    userAgentDataMobile: nav.userAgentData?.mobile,
    coarsePointer,
    hasTouch: 'ontouchstart' in window,
    maxTouchPoints: navigator.maxTouchPoints ?? 0,
    viewportWidth: window.innerWidth,
    userAgent: navigator.userAgent,
  });
}

export function buildWhatsAppMessageText(guestName: string, message: string): string {
  const cleanName = guestName.trim();
  const cleanMessage = message.replace(/\r\n/g, '\n').trim();
  return [
    formatGreetingShareText(),
    '',
    `"${cleanMessage}"`,
    '',
    `— ${cleanName}`,
  ].join('\n');
}

export function buildWhatsAppShareUrl(
  guestName: string,
  message: string,
  isMobile: boolean = detectIsMobileDevice(),
): string {
  const text = buildWhatsAppMessageText(guestName, message);
  const encoded = encodeURIComponent(text);

  return isMobile
    ? `https://wa.me/?text=${encoded}`
    : `https://web.whatsapp.com/send?text=${encoded}`;
}

export function buildGoogleMapsDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/**
 * Converts a PNG data URL synchronously to a browser File object so navigator.share
 * can be called directly inside a user click gesture without async fetch gaps.
 */
export function dataUrlToPngFile(dataUrl: string, filename: string): File | null {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return null;

  const meta = dataUrl.slice(0, commaIdx);
  const base64 = dataUrl.slice(commaIdx + 1);
  if (!meta.includes('image/png') || !base64) return null;

  try {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i += 1) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return new File([bytes], filename, { type: 'image/png' });
  } catch {
    return null;
  }
}
