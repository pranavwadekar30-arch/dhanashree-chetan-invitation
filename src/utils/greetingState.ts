export type GreetingFlowState =
  | 'ENVELOPE_CLOSED'
  | 'ENVELOPE_OPENING'
  | 'LETTER_VISIBLE'
  | 'FORM_EDITING'
  | 'GENERATING_CARD'
  | 'CARD_PREVIEW'
  | 'SHARING'
  | 'SHARE_INITIATED'
  | 'SHARE_CANCELLED'
  | 'SHARING_FALLBACK'
  | 'CARD_RETURNING'
  | 'ENVELOPE_CLOSING'
  | 'THANK_YOU';

export type GreetingFlowEvent =
  | 'OPEN_ENVELOPE'
  | 'OPEN_ENVELOPE_INSTANT'
  | 'LETTER_EMERGED'
  | 'LETTER_UNFOLDED'
  | 'INPUT_CHANGED'
  | 'SUBMIT_VALID'
  | 'REGENERATE_CARD'
  | 'CARD_GENERATED'
  | 'CARD_FAILED'
  | 'EDIT_WISHES'
  | 'START_NATIVE_SHARE'
  | 'NATIVE_SHARE_UNSUPPORTED'
  | 'OPEN_EXTERNAL_WHATSAPP'
  | 'VISIBILITY_RETURNED'
  | 'SHARE_COMPLETED'
  | 'SHARE_CANCELLED'
  | 'START_RETURN_TO_ENVELOPE'
  | 'CARD_INSIDE_ENVELOPE'
  | 'ENVELOPE_SENT';

export function transitionGreetingState(
  state: GreetingFlowState,
  event: GreetingFlowEvent,
): GreetingFlowState {
  switch (state) {
    case 'ENVELOPE_CLOSED':
      if (event === 'OPEN_ENVELOPE') return 'ENVELOPE_OPENING';
      if (event === 'OPEN_ENVELOPE_INSTANT') return 'FORM_EDITING';
      return state;

    case 'ENVELOPE_OPENING':
      if (event === 'LETTER_EMERGED') return 'LETTER_VISIBLE';
      if (event === 'LETTER_UNFOLDED') return 'FORM_EDITING';
      return state;

    case 'LETTER_VISIBLE':
      if (event === 'LETTER_UNFOLDED') return 'FORM_EDITING';
      return state;

    case 'FORM_EDITING':
      if (event === 'INPUT_CHANGED') return 'FORM_EDITING';
      if (event === 'SUBMIT_VALID') return 'GENERATING_CARD';
      return state;

    case 'GENERATING_CARD':
      if (event === 'CARD_GENERATED') return 'CARD_PREVIEW';
      if (event === 'CARD_FAILED') return 'FORM_EDITING';
      return state;

    case 'CARD_PREVIEW':
      if (event === 'EDIT_WISHES') return 'FORM_EDITING';
      if (event === 'REGENERATE_CARD') return 'GENERATING_CARD';
      if (event === 'START_NATIVE_SHARE') return 'SHARING';
      if (event === 'NATIVE_SHARE_UNSUPPORTED') return 'SHARING_FALLBACK';
      if (event === 'OPEN_EXTERNAL_WHATSAPP') return 'SHARE_INITIATED';
      if (event === 'START_RETURN_TO_ENVELOPE') return 'CARD_RETURNING';
      return state;

    case 'SHARING':
      if (event === 'SHARE_COMPLETED') return 'CARD_RETURNING';
      if (event === 'SHARE_CANCELLED') return 'SHARE_CANCELLED';
      if (event === 'NATIVE_SHARE_UNSUPPORTED') return 'SHARING_FALLBACK';
      return state;

    case 'SHARE_INITIATED':
      if (event === 'VISIBILITY_RETURNED') return 'CARD_RETURNING';
      if (event === 'START_RETURN_TO_ENVELOPE') return 'CARD_RETURNING';
      if (event === 'EDIT_WISHES') return 'FORM_EDITING';
      if (event === 'REGENERATE_CARD') return 'GENERATING_CARD';
      return state;

    case 'SHARE_CANCELLED':
    case 'SHARING_FALLBACK':
      if (event === 'EDIT_WISHES') return 'FORM_EDITING';
      if (event === 'REGENERATE_CARD') return 'GENERATING_CARD';
      if (event === 'START_NATIVE_SHARE') return 'SHARING';
      if (event === 'OPEN_EXTERNAL_WHATSAPP') return 'SHARE_INITIATED';
      if (event === 'START_RETURN_TO_ENVELOPE') return 'CARD_RETURNING';
      return state;

    case 'CARD_RETURNING':
      if (event === 'CARD_INSIDE_ENVELOPE') return 'ENVELOPE_CLOSING';
      if (event === 'ENVELOPE_SENT') return 'THANK_YOU';
      return state;

    case 'ENVELOPE_CLOSING':
      if (event === 'ENVELOPE_SENT') return 'THANK_YOU';
      return state;

    case 'THANK_YOU':
      return state;

    default:
      return state;
  }
}

export function isEditableFormState(state: GreetingFlowState): boolean {
  return state === 'FORM_EDITING' || state === 'GENERATING_CARD';
}

export function isEnvelopeOpenState(state: GreetingFlowState): boolean {
  return (
    state === 'LETTER_VISIBLE' ||
    state === 'FORM_EDITING' ||
    state === 'GENERATING_CARD' ||
    state === 'CARD_PREVIEW' ||
    state === 'SHARING' ||
    state === 'SHARE_INITIATED' ||
    state === 'SHARE_CANCELLED' ||
    state === 'SHARING_FALLBACK' ||
    state === 'CARD_RETURNING'
  );
}
