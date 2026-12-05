import test from 'node:test';
import assert from 'node:assert/strict';
import { getCountdownToEvent, padCountdownUnit } from './countdown';

const EVENT_ISO = '2026-12-12T18:30:00+05:30';

test('calculates exact remaining days, hours, minutes, and seconds before event', () => {
  const targetMs = new Date(EVENT_ISO).getTime();
  const offsetMs = ((3 * 24 + 5) * 3600 + 27 * 60 + 42) * 1000;
  const result = getCountdownToEvent(EVENT_ISO, targetMs - offsetMs);

  assert.equal(result.hasStarted, false);
  assert.equal(result.days, 3);
  assert.equal(result.hours, 5);
  assert.equal(result.minutes, 27);
  assert.equal(result.seconds, 42);
});

test('marks event as started at or after target timestamp', () => {
  const targetMs = new Date(EVENT_ISO).getTime();
  assert.deepEqual(getCountdownToEvent(EVENT_ISO, targetMs), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    hasStarted: true,
  });

  assert.deepEqual(getCountdownToEvent(EVENT_ISO, targetMs + 60_000), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    hasStarted: true,
  });
});

test('pads single digit countdown units with leading zero', () => {
  assert.equal(padCountdownUnit(4), '04');
  assert.equal(padCountdownUnit(12), '12');
  assert.equal(padCountdownUnit(-2), '00');
});
