import test from 'node:test';
import assert from 'node:assert/strict';
import { findMissedDecisions } from '../src/lib/trade90-missed-decisions.js';

const calendar = [
  { currency: 'JPY', date: '2026-12-18' },
  { currency: 'EUR', date: '2026-12-17' },
  { currency: 'GBP', date: '2026-12-17' }
];
const bank = (code, decisionDate, rate) => ({ code, decisionDate, rate });
const jpy = bank('JPY', '2026-10-30', 1.25);
const eur = bank('EUR', '2026-10-29', 2.50);
const jpyApplied = bank('JPY', '2026-12-18', 1.50);
const eurApplied = bank('EUR', '2026-12-17', 2.75);
function missed(now, banks, schedule = calendar) {
  return findMissedDecisions({ snapshot: { banks }, calendar: schedule, now: Date.parse(now) })
    .map(m => m.code);
}

test('only a reviewed future change with its verified predecessor avoids a stale-rate alert', () => {
  const gbp = bank('GBP', '2026-11-01', 4);
  assert.deepEqual(missed('2026-12-20T05:40:00Z', [jpy, eur, gbp]), ['GBP']);
  assert.deepEqual(missed('2026-12-20T05:40:00Z', [{ ...jpy, rate: 1 }]), ['JPY']);
  assert.deepEqual(missed('2027-02-03T00:00:00Z', [jpyApplied], [
    { currency: 'JPY', date: '2027-02-01' }
  ]), ['JPY']);
});

test('both reviewed rates must apply on the publisher effective date, never before', () => {
  assert.deepEqual(missed('2026-12-21T00:00:00Z', [jpy, eur]), ['JPY']);
  assert.deepEqual(missed('2026-12-21T01:00:00Z', [jpyApplied, eur]), []);
  assert.deepEqual(missed('2026-12-23T00:00:00Z', [jpyApplied, eur]), ['EUR']);
  assert.deepEqual(missed('2026-12-23T00:00:00Z', [{ ...eurApplied, rate: 2.50 }]), ['EUR']);
  assert.deepEqual(missed('2026-12-23T00:00:00Z', [jpyApplied, eurApplied]), []);
});
