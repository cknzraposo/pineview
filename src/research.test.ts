import { test } from 'node:test';
import { strictEqual, throws } from 'node:assert';
import { averageDifference } from './research.ts';

test('calculates the average difference across observations', () => {
  strictEqual(averageDifference([
    { location: 'A', firstReading: 10, secondReading: 13 },
    { location: 'B', firstReading: 5, secondReading: 6 },
  ]), 2);
});

test('rejects an empty observation set instead of returning an invalid result', () => {
  throws(() => averageDifference([]), /At least one research observation is required/);
});
