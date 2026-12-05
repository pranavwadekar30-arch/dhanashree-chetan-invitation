import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildGreetingFilename,
  buildWhatsAppShareUrl,
  dataUrlToPngFile,
  formatGreetingShareText,
  isMobileShareContext,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  validateWishInput,
} from './wishes';

test('validates empty, unicode/multiline, and overly long wish inputs', () => {
  const emptyResult = validateWishInput('   ', '');
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.message);

  const tooLongName = 'A'.repeat(MAX_NAME_LENGTH + 1);
  const tooLongMsg = 'B'.repeat(MAX_MESSAGE_LENGTH + 1);
  const longResult = validateWishInput(tooLongName, tooLongMsg);
  assert.equal(longResult.isValid, false);
  assert.ok(longResult.errors.name);
  assert.ok(longResult.errors.message);

  const validResult = validateWishInput(
    '  आकाश कुलकर्णी  ',
    '  Line one\nLine two with blessings ❤️  ',
  );
  assert.equal(validResult.isValid, true);
  assert.equal(validResult.trimmedName, 'आकाश कुलकर्णी');
  assert.equal(validResult.trimmedMessage, 'Line one\nLine two with blessings ❤️');
  assert.deepEqual(validResult.errors, {});
});

test('generates safe PNG filenames from guest name', () => {
  assert.equal(
    buildGreetingFilename('Manisha Pednekar'),
    'Dhanashree-Chetan-Greeting-manisha-pednekar.png',
  );
  assert.equal(buildGreetingFilename('  !!!  '), 'Dhanashree-Chetan-Greeting.png');
});

test('detects mobile vs desktop share environments using combined signals', () => {
  assert.equal(
    isMobileShareContext({
      userAgentDataMobile: false,
      coarsePointer: false,
      hasTouch: false,
      maxTouchPoints: 0,
      viewportWidth: 1440,
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0.0.0',
    }),
    false,
  );

  assert.equal(
    isMobileShareContext({
      userAgentDataMobile: true,
      coarsePointer: true,
      hasTouch: true,
      maxTouchPoints: 5,
      viewportWidth: 390,
      userAgent: 'Mozilla/5.0 (Linux; Android 14)',
    }),
    true,
  );

  assert.equal(
    isMobileShareContext({
      coarsePointer: true,
      hasTouch: true,
      maxTouchPoints: 5,
      viewportWidth: 390,
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
    }),
    true,
  );
});

test('builds device-aware WhatsApp share URLs (wa.me on mobile, web.whatsapp.com on desktop)', () => {
  const mobileUrl = buildWhatsAppShareUrl('Rohan', 'Congratulations to you both!', true);
  assert.ok(mobileUrl.startsWith('https://wa.me/?text='));
  const decodedMobile = decodeURIComponent(mobileUrl.replace('https://wa.me/?text=', ''));
  assert.match(decodedMobile, new RegExp(formatGreetingShareText()));
  assert.match(decodedMobile, /Congratulations to you both!/);
  assert.match(decodedMobile, /— Rohan/);

  const desktopUrl = buildWhatsAppShareUrl('Rohan', 'Congratulations to you both!', false);
  assert.ok(desktopUrl.startsWith('https://web.whatsapp.com/send?text='));
  const decodedDesktop = decodeURIComponent(
    desktopUrl.replace('https://web.whatsapp.com/send?text=', ''),
  );
  assert.equal(decodedDesktop, decodedMobile);
});

test('builds Google Maps directions URL for venue destination', () => {
  const url = buildGoogleMapsDirectionsUrl('Shahi Banquet Hall, Pune');
  assert.equal(
    url,
    'https://www.google.com/maps/dir/?api=1&destination=Shahi%20Banquet%20Hall%2C%20Pune',
  );
});

test('converts valid PNG data URL synchronously to File object', () => {
  const tinyPngDataUrl =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
  const file = dataUrlToPngFile(tinyPngDataUrl, 'test-card.png');
  assert.ok(file !== null);
  assert.equal(file.name, 'test-card.png');
  assert.equal(file.type, 'image/png');
  assert.ok(file.size > 0);
  assert.equal(dataUrlToPngFile('invalid', 'bad.png'), null);
});
