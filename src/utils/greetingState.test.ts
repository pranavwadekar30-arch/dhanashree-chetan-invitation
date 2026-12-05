import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isEditableFormState,
  isEnvelopeOpenState,
  transitionGreetingState,
} from './greetingState';

test('greeting state machine follows full envelope-open, form, card, share, return, close, and thank-you lifecycle', () => {
  let state = transitionGreetingState('ENVELOPE_CLOSED', 'OPEN_ENVELOPE');
  assert.equal(state, 'ENVELOPE_OPENING');
  assert.equal(isEnvelopeOpenState(state), false);

  // Prevent duplicate triggers or early thank-you jumps during opening
  assert.equal(transitionGreetingState(state, 'OPEN_ENVELOPE'), 'ENVELOPE_OPENING');
  assert.equal(transitionGreetingState(state, 'ENVELOPE_SENT'), 'ENVELOPE_OPENING');

  state = transitionGreetingState(state, 'LETTER_EMERGED');
  assert.equal(state, 'LETTER_VISIBLE');
  assert.equal(isEnvelopeOpenState(state), true);

  state = transitionGreetingState(state, 'LETTER_UNFOLDED');
  assert.equal(state, 'FORM_EDITING');
  assert.equal(isEditableFormState(state), true);

  state = transitionGreetingState(state, 'SUBMIT_VALID');
  assert.equal(state, 'GENERATING_CARD');
  assert.equal(transitionGreetingState(state, 'SUBMIT_VALID'), 'GENERATING_CARD');

  state = transitionGreetingState(state, 'CARD_GENERATED');
  assert.equal(state, 'CARD_PREVIEW');
  assert.equal(isEditableFormState(state), false);
  assert.equal(isEnvelopeOpenState(state), true);

  // Regenerating card stays inside generation flow and returns cleanly to CARD_PREVIEW
  state = transitionGreetingState(state, 'REGENERATE_CARD');
  assert.equal(state, 'GENERATING_CARD');
  state = transitionGreetingState(state, 'CARD_GENERATED');
  assert.equal(state, 'CARD_PREVIEW');

  // Native share cancelled keeps preview + envelope in SHARE_CANCELLED for retry or manual WhatsApp
  state = transitionGreetingState(state, 'START_NATIVE_SHARE');
  assert.equal(state, 'SHARING');
  state = transitionGreetingState(state, 'SHARE_CANCELLED');
  assert.equal(state, 'SHARE_CANCELLED');
  assert.equal(isEnvelopeOpenState(state), true);

  // Complete sharing -> card returns inside same envelope -> closes -> thank you
  state = transitionGreetingState(state, 'START_NATIVE_SHARE');
  state = transitionGreetingState(state, 'SHARE_COMPLETED');
  assert.equal(state, 'CARD_RETURNING');
  assert.equal(transitionGreetingState(state, 'EDIT_WISHES'), 'CARD_RETURNING');

  state = transitionGreetingState(state, 'CARD_INSIDE_ENVELOPE');
  assert.equal(state, 'ENVELOPE_CLOSING');

  state = transitionGreetingState(state, 'ENVELOPE_SENT');
  assert.equal(state, 'THANK_YOU');
});

test('greeting state machine tracks external WhatsApp initiation and Page Visibility return safely', () => {
  let state = transitionGreetingState('CARD_PREVIEW', 'NATIVE_SHARE_UNSUPPORTED');
  assert.equal(state, 'SHARING_FALLBACK');

  state = transitionGreetingState(state, 'OPEN_EXTERNAL_WHATSAPP');
  assert.equal(state, 'SHARE_INITIATED');
  assert.equal(isEnvelopeOpenState(state), true);

  // When guest returns to the invitation tab, visibility return starts card-return sequence
  state = transitionGreetingState(state, 'VISIBILITY_RETURNED');
  assert.equal(state, 'CARD_RETURNING');
  state = transitionGreetingState(state, 'CARD_INSIDE_ENVELOPE');
  assert.equal(state, 'ENVELOPE_CLOSING');
  state = transitionGreetingState(state, 'ENVELOPE_SENT');
  assert.equal(state, 'THANK_YOU');
});

test('greeting state machine supports reduced-motion instant open and editing from preview/fallback/cancelled', () => {
  assert.equal(transitionGreetingState('ENVELOPE_CLOSED', 'OPEN_ENVELOPE_INSTANT'), 'FORM_EDITING');
  assert.equal(transitionGreetingState('CARD_PREVIEW', 'EDIT_WISHES'), 'FORM_EDITING');
  assert.equal(transitionGreetingState('SHARING_FALLBACK', 'EDIT_WISHES'), 'FORM_EDITING');
  assert.equal(transitionGreetingState('SHARE_CANCELLED', 'EDIT_WISHES'), 'FORM_EDITING');
  assert.equal(transitionGreetingState('SHARE_INITIATED', 'START_RETURN_TO_ENVELOPE'), 'CARD_RETURNING');
});
