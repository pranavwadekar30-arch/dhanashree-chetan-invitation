import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fitGreetingTypography,
  GREETING_CARD_HEIGHT,
  GREETING_CARD_WIDTH,
  wrapCanvasText,
} from './greetingCardCanvas';

const monoMeasure = (seg: string, charWidth = 12) => Array.from(seg).length * charWidth;

test('exports canonical 1080x1350 card dimensions', () => {
  assert.equal(GREETING_CARD_WIDTH, 1080);
  assert.equal(GREETING_CARD_HEIGHT, 1350);
});

test('wraps lines cleanly while preserving explicit line breaks and breaking ultra-long unbroken words', () => {
  const lines = wrapCanvasText(
    'Line one with warm wishes\n\nLine two\nSupercalifragilisticexpialidocious',
    (seg) => monoMeasure(seg, 10),
    180, // max 18 chars per line
  );

  assert.deepEqual(lines, [
    'Line one with warm',
    'wishes',
    '',
    'Line two',
    'Supercalifragilist',
    'icexpialidocious',
  ]);
});

test('handles Devanagari and emoji graphemes safely without surrogate clipping', () => {
  const lines = wrapCanvasText(
    'धनश्री आणि चेतन यांना मनःपूर्वक शुभेच्छा ❤️✨',
    (seg) => monoMeasure(seg, 12),
    220,
  );
  assert.ok(lines.length >= 2);
  assert.ok(lines.join(' ').includes('❤️✨'));
});

test('adapts typography downward for max-length 260-char greetings without overflowing card body box', () => {
  const longWish =
    'Wishing Dhanashree and Chetan a lifetime of joy, harmony, laughter, and cherished memories together as you begin this wonderful chapter surrounded by family and love. '.repeat(
      2,
    ).slice(0, 260);

  const fit = fitGreetingTypography({
    name: 'Manisha Raghunathrao Pednekar',
    message: longWish,
    measureNameWidth: (seg, size) => Array.from(seg).length * size * 0.48,
    measureMessageWidth: (seg, size) => Array.from(seg).length * size * 0.48,
    maxNameWidth: 860,
    maxMessageWidth: 860,
    maxBodyHeight: 638,
  });

  assert.ok(fit.nameLines.length <= 2);
  assert.ok(fit.messageLines.length >= 4);
  const totalHeight =
    fit.nameLines.length * fit.nameLineHeight +
    38 +
    fit.messageLines.length * fit.messageLineHeight;
  assert.ok(totalHeight <= 638);
});
